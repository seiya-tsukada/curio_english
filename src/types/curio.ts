import type { z } from 'zod';
import type {
  categoryIdSchema,
  difficultySchema,
  usefulPhraseSchema,
  vocabularySchema,
} from '../content/schema';

export type CategoryId = z.infer<typeof categoryIdSchema>;
export type DifficultyLevel = z.infer<typeof difficultySchema>;
export type VocabularyItem = z.infer<typeof vocabularySchema>;
export type UsefulPhrase = z.infer<typeof usefulPhraseSchema>;

export type MainTab = 'discover' | 'topics' | 'saved' | 'settings';

export interface SentenceItem {
  id: string;
  topicId: string;
  categoryId: CategoryId;
  orderInTopic: number;
  english: string;
  japanese: string;
  additionalInfoEn: string;
  additionalInfoJa: string;
  difficulty: DifficultyLevel;
  estimatedSeconds: number;
  vocabulary: VocabularyItem[];
  usefulPhrase: UsefulPhrase;
  explanationJa: string;
}

export interface Topic {
  id: string;
  categoryId: CategoryId;
  titleEn: string;
  titleJa: string;
  subtitleJa: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  publishedAt: string;
  /** Illustration chosen for this article; when absent one is picked from the category pool. */
  image?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  nameEn: string;
  nameJa: string;
  shortLabelJa: string;
  descriptionJa: string;
  /** Category cover image. */
  image: string;
  /** Extra illustrations; articles without their own image get one of image + variants. */
  variants: string[];
  tintBg: string;
  tintText: string;
}

export interface UserPreferences {
  /** Followed topics. Empty means all topics are followed. */
  interestedCategories: CategoryId[];
  level: DifficultyLevel;
}

export interface SavedVocabItem {
  word: string;
  meaningJa: string;
  pos: string;
  sentenceId: string;
  savedAt: string;
}

export interface LearningState {
  preferences: UserPreferences;
  savedSentenceIds: string[];
  savedVocab: SavedVocabItem[];
  readSentenceIds: string[];
  viewedTopicIds: string[];
  dailyReadCounts: Record<string, number>;
  readTimestamps: Record<string, string>;
}
