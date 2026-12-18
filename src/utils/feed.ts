import type { DifficultyLevel, Topic, UserPreferences } from '../types/curio';

/** Difficulties shown for each "英文の難しさ" setting: the chosen one plus its neighbour. */
const VISIBLE_DIFFICULTIES: Record<DifficultyLevel, DifficultyLevel[]> = {
  beginner: ['beginner', 'elementary'],
  elementary: ['beginner', 'elementary', 'intermediate'],
  intermediate: ['elementary', 'intermediate'],
};

/**
 * Articles from followed topics at a suitable difficulty, newest first.
 * Following nothing is treated as following every topic.
 */
export function buildFeed(topics: Topic[], preferences: UserPreferences): Topic[] {
  const followed = new Set(preferences.interestedCategories);
  const followsAll = followed.size === 0;
  const difficulties = new Set(VISIBLE_DIFFICULTIES[preferences.level]);
  return topics
    .filter(
      (t) => (followsAll || followed.has(t.categoryId)) && difficulties.has(t.difficulty)
    )
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
}

export type FeedGroupLabel = '今日' | '昨日' | '今週' | '今月' | 'それ以前';

export interface FeedGroup {
  label: FeedGroupLabel;
  topics: Topic[];
}

/** Days between two YYYY-MM-DD keys (later minus earlier). */
function daysBetween(earlierKey: string, laterKey: string): number {
  const toUtc = (key: string) => {
    const [y, m, d] = key.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(laterKey) - toUtc(earlierKey)) / 86_400_000);
}

function groupLabel(publishedAt: string, todayKey: string): FeedGroupLabel {
  const age = daysBetween(publishedAt, todayKey);
  if (age <= 0) return '今日';
  if (age === 1) return '昨日';
  if (age < 7) return '今週';
  if (age < 30) return '今月';
  return 'それ以前';
}

/** Splits a newest-first feed into date groups, dropping empty ones. */
export function groupFeedByDate(feed: Topic[], todayKey: string): FeedGroup[] {
  const groups: FeedGroup[] = [];
  for (const topic of feed) {
    const label = groupLabel(topic.publishedAt, todayKey);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.topics.push(topic);
    else groups.push({ label, topics: [topic] });
  }
  return groups;
}

/** How many articles are shown as image cards under 今日の読み物. */
export const DAILY_PICK_COUNT = 3;

/** Articles published within this many days (today included) count as 新着. */
export const NEW_ARRIVAL_DAYS = 3;

/**
 * Every article published in the last `days` days, newest first, whatever the
 * followed topics and difficulty setting: freshly generated articles always
 * reach the reader, even when they fall outside the personalised feed.
 */
export function selectNewArrivals(
  topics: Topic[],
  todayKey: string,
  days = NEW_ARRIVAL_DAYS
): Topic[] {
  return topics
    .filter((t) => daysBetween(t.publishedAt, todayKey) < days)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id));
}

export interface FeedSections {
  /** Recent articles from every topic and difficulty. */
  newArrivals: Topic[];
  /** A few articles from the personalised feed, unread ones first. */
  picks: Topic[];
  /** The rest of the personalised feed, newest first. */
  past: Topic[];
}

/**
 * Lays out the feed page: 新着 on top, then the day's picks from the
 * personalised feed (unread before read, newest first within each), then the
 * backlog. An article shown under 新着 is not repeated further down.
 */
export function arrangeFeed(
  topics: Topic[],
  preferences: UserPreferences,
  readTopicIds: ReadonlySet<string>,
  todayKey: string,
  pickCount = DAILY_PICK_COUNT
): FeedSections {
  const newArrivals = selectNewArrivals(topics, todayKey);
  const shown = new Set(newArrivals.map((t) => t.id));
  const rest = buildFeed(topics, preferences).filter((t) => !shown.has(t.id));
  // Stable sort keeps newest-first order within the unread and read halves.
  const picks = [...rest]
    .sort((a, b) => Number(readTopicIds.has(a.id)) - Number(readTopicIds.has(b.id)))
    .slice(0, pickCount);
  const picked = new Set(picks.map((t) => t.id));
  return { newArrivals, picks, past: rest.filter((t) => !picked.has(t.id)) };
}
