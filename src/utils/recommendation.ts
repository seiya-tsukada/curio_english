import type { SentenceItem } from '../types/curio';

export function getRelatedSentences(
  current: SentenceItem,
  allSentences: SentenceItem[],
  limit = 3
): SentenceItem[] {
  const sameTopic = allSentences.filter(
    (s) => s.topicId === current.topicId && s.id !== current.id
  );
  const sameCategory = allSentences.filter(
    (s) =>
      s.categoryId === current.categoryId &&
      s.topicId !== current.topicId &&
      s.orderInTopic === 1
  );

  return [...sameTopic, ...sameCategory].slice(0, limit);
}
