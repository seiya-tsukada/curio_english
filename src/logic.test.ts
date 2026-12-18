import { test } from 'vitest';
import assert from 'node:assert/strict';
import { ALL_SENTENCES, CATEGORIES, SENTENCE_MAP, TOPICS } from './data';
import { getRelatedSentences } from './utils/recommendation';
import { arrangeFeed, buildFeed, groupFeedByDate, selectNewArrivals } from './utils/feed';
import { tokenizeSentenceWithVocab } from './utils/textTokens';
import { getTopicImage } from './utils/topicImage';
import { existsSync } from 'node:fs';
import {
  createInitialLearningState,
  getTodayReadCount,
  recordSentenceRead,
  toggleSavedSentence,
  toggleSavedVocab,
} from './utils/storage';

test('content dataset meets minimum 10 categories, 30 topics, and 150 sentences', () => {
  assert.equal(CATEGORIES.length, 10);
  assert.ok(TOPICS.length >= 30, `Expected >=30 topics, got ${TOPICS.length}`);
  assert.ok(
    ALL_SENTENCES.length >= 150,
    `Expected >=150 sentences, got ${ALL_SENTENCES.length}`
  );

  // Every topic has 5 sentences and valid category
  const categoryIds = new Set(CATEGORIES.map((c) => c.id));
  for (const topic of TOPICS) {
    assert.ok(categoryIds.has(topic.categoryId));
    const count = ALL_SENTENCES.filter((s) => s.topicId === topic.id).length;
    assert.equal(count, 5, `Topic ${topic.id} should have 5 sentences`);
  }
});

test('feed shows followed topics at a suitable difficulty, newest first', () => {
  const preferences = { interestedCategories: ['history' as const], level: 'beginner' as const };
  const feed = buildFeed(TOPICS, preferences);
  assert.ok(feed.length > 0);
  assert.ok(feed.every((t) => t.categoryId === 'history'));
  assert.ok(feed.every((t) => t.difficulty !== 'intermediate'));
  for (let i = 1; i < feed.length; i++) {
    assert.ok(feed[i - 1].publishedAt >= feed[i].publishedAt);
  }
});

test('following no topics means every topic reaches the feed', () => {
  const feed = buildFeed(TOPICS, { interestedCategories: [], level: 'elementary' });
  assert.equal(feed.length, TOPICS.length);
  assert.deepEqual(createInitialLearningState().preferences.interestedCategories, []);
});

test('feed groups articles by date', () => {
  const topic = (id: string, publishedAt: string) => ({ ...TOPICS[0], id, publishedAt });
  const feed = [
    topic('a', '2026-12-01'),
    topic('b', '2026-11-30'),
    topic('c', '2026-11-27'),
    topic('d', '2026-11-20'),
    topic('e', '2026-10-01'),
  ];
  const groups = groupFeedByDate(feed, '2026-12-01');
  assert.deepEqual(
    groups.map((g) => [g.label, g.topics.map((t) => t.id)]),
    [['今日', ['a']], ['昨日', ['b']], ['今週', ['c']], ['今月', ['d']], ['それ以前', ['e']]]
  );
});

test('new arrivals cover the last three days whatever the settings', () => {
  const topic = (id: string, publishedAt: string, difficulty: 'beginner' | 'intermediate') => ({
    ...TOPICS[0],
    id,
    publishedAt,
    difficulty,
    categoryId: 'technology' as const,
  });
  const topics = [
    topic('today-hard', '2026-12-18', 'intermediate'),
    topic('two-days-ago', '2026-12-16', 'beginner'),
    topic('three-days-ago', '2026-12-15', 'beginner'),
  ];
  assert.deepEqual(
    selectNewArrivals(topics, '2026-12-18').map((t) => t.id),
    ['today-hard', 'two-days-ago']
  );

  // Following history at beginner level hides today-hard from the personalised
  // feed, but it still reaches the reader as a new arrival.
  const { newArrivals, picks, past } = arrangeFeed(
    topics,
    { interestedCategories: ['history'], level: 'beginner' },
    new Set(),
    '2026-12-18'
  );
  assert.deepEqual(newArrivals.map((t) => t.id), ['today-hard', 'two-days-ago']);
  assert.deepEqual([...picks, ...past], []);
});

test('daily picks put unread articles first and skip new arrivals', () => {
  const topic = (id: string, publishedAt: string) => ({
    ...TOPICS[0],
    id,
    publishedAt,
    difficulty: 'beginner' as const,
  });
  const topics = [
    topic('new', '2026-12-18'),
    topic('a', '2026-12-10'),
    topic('b', '2026-12-09'),
    topic('c', '2026-12-08'),
    topic('d', '2026-12-07'),
    topic('e', '2026-12-06'),
  ];
  const { newArrivals, picks, past } = arrangeFeed(
    topics,
    { interestedCategories: [], level: 'elementary' },
    new Set(['a', 'c']),
    '2026-12-18'
  );
  assert.deepEqual(newArrivals.map((t) => t.id), ['new']);
  assert.deepEqual(picks.map((t) => t.id), ['b', 'd', 'e']);
  assert.deepEqual(past.map((t) => t.id), ['a', 'c']);
});

test('new readers start at the elementary level, which shows every difficulty', () => {
  const preferences = createInitialLearningState().preferences;
  assert.equal(preferences.level, 'elementary');
  assert.equal(buildFeed(TOPICS, preferences).length, TOPICS.length);
});

test('related sentences exclude the current one', () => {
  const current = ALL_SENTENCES[0];
  const related = getRelatedSentences(current, ALL_SENTENCES, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((r) => r.id !== current.id));
});

test('tokenizer matches underlined vocabulary words while preserving punctuation', () => {
  const sample = SENTENCE_MAP['sent-octopus-1']; // "Octopuses have three hearts inside their soft bodies."
  const tokens = tokenizeSentenceWithVocab(sample.english, sample.vocabulary);
  const vocabTokens = tokens.filter((t) => Boolean(t.vocab));
  assert.equal(vocabTokens.length, sample.vocabulary.length);
  assert.equal(vocabTokens[0].text, 'Octopuses');
  assert.equal(vocabTokens[1].text, 'hearts');
});

test('state tracking updates read count and saved items', () => {
  const fixedDate = new Date('2026-11-26T10:00:00Z');
  let state = createInitialLearningState();

  state = recordSentenceRead(state, 'sent-octopus-1', 'topic-octopus-hearts', fixedDate);
  // Reading the same sentence again should not double-increment daily count
  state = recordSentenceRead(state, 'sent-octopus-1', 'topic-octopus-hearts', fixedDate);
  assert.equal(getTodayReadCount(state, fixedDate), 1);

  state = recordSentenceRead(state, 'sent-octopus-2', 'topic-octopus-hearts', fixedDate);
  assert.equal(getTodayReadCount(state, fixedDate), 2);

  state = toggleSavedSentence(state, 'sent-octopus-1');
  assert.deepEqual(state.savedSentenceIds, ['sent-octopus-1']);
  state = toggleSavedSentence(state, 'sent-octopus-1');
  assert.deepEqual(state.savedSentenceIds, []);

  state = toggleSavedVocab(
    state,
    { word: 'hearts', pos: '名詞', meaningJa: '心臓' },
    'sent-octopus-1',
    fixedDate
  );
  assert.equal(state.savedVocab.length, 1);
});

test('each topic gets a stable illustration from its category pool, spread across the pool', () => {
  for (const category of CATEGORIES) {
    const pool = [category.image, ...category.variants];
    for (const src of pool) {
      assert.ok(existsSync(`public${src}`), `Missing image file: public${src}`);
    }
    const topics = TOPICS.filter((t) => t.categoryId === category.id);
    const used = new Set<string>();
    for (const topic of topics) {
      const src = getTopicImage(category, { id: topic.id });
      assert.ok(pool.includes(src));
      assert.equal(getTopicImage(category, { id: topic.id }), src);
      used.add(src);
    }
    if (topics.length >= pool.length * 2) {
      assert.equal(used.size, pool.length, `${category.id} should use every illustration`);
    }
    assert.equal(getTopicImage(category), category.image);
    for (const topic of topics.filter((t) => t.image)) {
      assert.equal(getTopicImage(category, topic), topic.image);
    }
  }
});
