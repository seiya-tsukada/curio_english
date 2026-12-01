import type { CategoryInfo, Topic } from '../types/curio';

/** FNV-1a: a small, stable string hash so a topic always gets the same image. */
function hashString(value: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Returns the illustration for a topic: its own `image` when the article names
 * one, otherwise a stable pick from the category's pool (cover + variants).
 * Without a topic, the category cover is returned.
 */
export function getTopicImage(
  category: CategoryInfo,
  topic?: Pick<Topic, 'id' | 'image'>
): string {
  if (!topic) return category.image;
  if (topic.image) return topic.image;
  const pool = [category.image, ...category.variants];
  return pool[hashString(topic.id) % pool.length];
}
