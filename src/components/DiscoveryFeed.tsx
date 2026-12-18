import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp, Settings } from 'lucide-react';
import type { LearningState, SentenceItem, Topic, VocabularyItem } from '../types/curio';
import { CATEGORY_MAP, TOPICS, getSentencesByTopic } from '../data';
import { NEW_ARRIVAL_DAYS, arrangeFeed, groupFeedByDate } from '../utils/feed';
import { getDifficultyLabel, getTodayKey } from '../utils/storage';
import { CategoryImage } from './CategoryImage';
import { KnowledgeCard } from './KnowledgeCard';

interface DiscoveryFeedProps {
  state: LearningState;
  onToggleSaveSentence: (sentenceId: string) => void;
  onToggleSaveWord: (vocab: VocabularyItem, sentenceId: string) => void;
  onOpenSentence: (sentence: SentenceItem) => void;
  onOpenTopic: (topicId: string, startOrder?: number) => void;
  onMarkRead: (sentenceId: string, topicId: string) => void;
  onGoToTopics: () => void;
  onGoToSettings: () => void;
}

const PAST_PAGE_SIZE = 20;

export function DiscoveryFeed({
  state,
  onToggleSaveSentence,
  onToggleSaveWord,
  onOpenSentence,
  onOpenTopic,
  onMarkRead,
  onGoToTopics,
  onGoToSettings,
}: DiscoveryFeedProps) {
  const [showPast, setShowPast] = useState(false);
  const [pastCount, setPastCount] = useState(PAST_PAGE_SIZE);
  const pickRefs = useRef<(HTMLDivElement | null)[]>([]);
  const todayKey = getTodayKey();

  const readSet = useMemo(() => new Set(state.viewedTopicIds), [state.viewedTopicIds]);
  const { newArrivals, picks, past } = useMemo(
    () => arrangeFeed(TOPICS, state.preferences, readSet, todayKey),
    [state.preferences, readSet, todayKey]
  );
  const savedSet = new Set(state.savedSentenceIds);
  const savedWords = state.savedVocab.map((v) => v.word);
  const unreadCount = [...newArrivals, ...picks].filter((t) => !readSet.has(t.id)).length;
  const pastGroups = groupFeedByDate(past.slice(0, pastCount), todayKey);
  const followed = state.preferences.interestedCategories
    .map((id) => CATEGORY_MAP[id])
    .filter(Boolean);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-[#13284B]">
            Feed
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5 sm:mt-1">
            フォロー中のトピックから、毎日少しずつ英語の読み物が届きます。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* New arrivals: every recent article, whatever the follow and difficulty settings */}
          {newArrivals.length > 0 && (
            <section aria-labelledby="new-arrivals-heading" className="space-y-2">
              <div>
                <h2 id="new-arrivals-heading" className="text-sm font-bold text-[#13284B]">
                  新着
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  直近{NEW_ARRIVAL_DAYS}日に届いた記事です。フォローや難しさの設定に関係なく表示します。
                </p>
              </div>
              <ul className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden">
                {newArrivals.map((topic) => (
                  <TopicRow
                    key={topic.id}
                    topic={topic}
                    isRead={readSet.has(topic.id)}
                    showNewBadge
                    showLevel
                    onOpenTopic={onOpenTopic}
                  />
                ))}
              </ul>
            </section>
          )}

          {picks.length === 0 && past.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 text-center">
              <p className="text-sm font-medium text-[#13284B]">
                フォロー中のトピックに、今の難しさで読める記事がありません
              </p>
              <button
                type="button"
                onClick={onGoToSettings}
                className="mt-4 min-h-[40px] px-5 py-2 rounded-xl bg-[#13284B] text-white text-xs font-semibold cursor-pointer"
              >
                フォローを変更する
              </button>
            </div>
          ) : (
            <>
              {/* Today's picks from the personalised feed, unread first */}
              <h2 className="text-sm font-bold text-[#13284B]">
                今日の{picks.length}本
              </h2>
              {picks.map((topic, idx) => {
                const lead = getSentencesByTopic(topic.id)[0];
                if (!lead) return null;
                return (
                  <div
                    key={topic.id}
                    ref={(el) => {
                      pickRefs.current[idx] = el;
                    }}
                  >
                    <KnowledgeCard
                      sentence={lead}
                      topic={topic}
                      isSaved={savedSet.has(lead.id)}
                      isRead={readSet.has(topic.id)}
                      savedWords={savedWords}
                      onToggleSaveSentence={onToggleSaveSentence}
                      onToggleSaveWord={onToggleSaveWord}
                      onOpenSentence={onOpenSentence}
                      onOpenTopic={onOpenTopic}
                      onMarkRead={onMarkRead}
                      onNextCard={
                        idx < picks.length - 1
                          ? () =>
                              pickRefs.current[idx + 1]?.scrollIntoView({
                                behavior: 'smooth',
                                block: 'center',
                              })
                          : undefined
                      }
                    />
                  </div>
                );
              })}

              {/* A clear stopping point once today's picks are read */}
              {unreadCount === 0 && (
                <div className="rounded-3xl bg-[#E9F5DF] px-5 py-4 flex items-center gap-3 text-[#1D3B2A]">
                  <span className="w-9 h-9 rounded-full bg-white/70 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">今日の分は読み終わりました</p>
                    <p className="text-xs mt-0.5">また明日、新しい読み物が届きます。</p>
                  </div>
                </div>
              )}

              {/* Older articles, folded away so the feed never feels like a backlog */}
              {past.length > 0 && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowPast((v) => !v)}
                    aria-expanded={showPast}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#13284B] hover:bg-slate-50 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {showPast ? 'これまでの記事を閉じる' : `これまでの記事を見る（${past.length}件）`}
                    </span>
                    {showPast ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  {showPast && (
                    <div className="mt-4 bg-white rounded-3xl border border-slate-200/80 overflow-hidden">
                      {pastGroups.map((group) => (
                        <section key={group.label} aria-label={group.label}>
                          <h3 className="px-5 pt-4 pb-2 text-xs font-semibold text-slate-500 bg-slate-50/70 border-t border-slate-100 first:border-t-0">
                            {group.label}
                          </h3>
                          <ul>
                            {group.topics.map((topic) => (
                              <TopicRow
                                key={topic.id}
                                topic={topic}
                                isRead={readSet.has(topic.id)}
                                onOpenTopic={onOpenTopic}
                              />
                            ))}
                          </ul>
                        </section>
                      ))}
                      {pastCount < past.length && (
                        <div className="p-4 border-t border-slate-100 flex justify-center">
                          <button
                            type="button"
                            onClick={() => setPastCount((n) => n + PAST_PAGE_SIZE)}
                            className="min-h-[40px] px-5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#13284B] hover:bg-slate-50 cursor-pointer"
                          >
                            さらに表示（残り {past.length - pastCount} 件）
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Followed topics */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#13284B]">フォロー中のトピック</h2>
              <button
                type="button"
                onClick={onGoToSettings}
                className="text-xs font-semibold text-[#3B66D4] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                <span>変更</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {followed.length === 0 ? (
                <div className="space-y-1">
                  <p className="text-sm font-medium text-[#13284B]">なし</p>
                  <p className="text-xs text-slate-500">
                    今はすべてのトピックの記事を表示しています。「変更」からフォローすると、そのトピックの記事だけが届きます。
                  </p>
                </div>
              ) : (
                followed.map((cat) => (
                  <span
                    key={cat.id}
                    className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-medium text-[#13284B]"
                  >
                    {cat.nameJa}
                  </span>
                ))
              )}
            </div>
            <button
              type="button"
              onClick={onGoToTopics}
              className="mt-4 text-xs font-semibold text-[#3B66D4] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>すべてのトピックを見る</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

interface TopicRowProps {
  topic: Topic;
  isRead: boolean;
  /** Marks unread rows as 新着. */
  showNewBadge?: boolean;
  /** Shows the article's difficulty, for lists not filtered by the setting. */
  showLevel?: boolean;
  onOpenTopic: (topicId: string, startOrder?: number) => void;
}

function TopicRow({ topic, isRead, showNewBadge = false, showLevel = false, onOpenTopic }: TopicRowProps) {
  const category = CATEGORY_MAP[topic.categoryId];
  return (
    <li className="border-t border-slate-100 first:border-t-0">
      <button
        type="button"
        onClick={() => onOpenTopic(topic.id, 1)}
        className="w-full px-4 sm:px-5 py-3 text-left flex items-center gap-3 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#13284B]"
      >
        <CategoryImage
          categoryId={topic.categoryId}
          topicId={topic.id}
          alt=""
          className={`w-14 h-14 rounded-xl shrink-0 ${isRead ? 'opacity-50' : ''}`}
        />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
            {isRead ? (
              <span className="rounded-full bg-[#E9F5DF] px-2 py-0.5 font-semibold text-emerald-800">
                既読
              </span>
            ) : showNewBadge ? (
              <span className="rounded-full bg-[#EEF4FF] px-2 py-0.5 font-semibold text-[#3B66D4]">
                新着
              </span>
            ) : null}
            <span>
              {category?.nameJa}
              {showLevel && ` · ${getDifficultyLabel(topic.difficulty).ja}`} · {topic.estimatedMinutes}分
            </span>
          </span>
          <span
            className={`block text-sm font-semibold mt-0.5 leading-snug truncate ${
              isRead ? 'text-slate-400' : 'text-[#13284B]'
            }`}
          >
            {topic.titleEn}
          </span>
          <span
            className={`block text-xs mt-0.5 truncate ${isRead ? 'text-slate-400' : 'text-slate-600'}`}
          >
            {topic.titleJa}
          </span>
        </span>
      </button>
    </li>
  );
}
