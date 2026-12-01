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

/** How many of the newest articles are shown as image cards at the top of the feed. */
export const DAILY_PICK_COUNT = 3;

/** Splits a newest-first feed into the day's few picks and the older backlog. */
export function splitDailyPicks<T>(feed: T[], count = DAILY_PICK_COUNT): { picks: T[]; past: T[] } {
  return { picks: feed.slice(0, count), past: feed.slice(count) };
}
