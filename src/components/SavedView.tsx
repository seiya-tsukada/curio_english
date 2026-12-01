import { useState } from 'react';
import { Bookmark, BookOpen, Trash2 } from 'lucide-react';
import { LearningState, SentenceItem, VocabularyItem } from '../types/curio';
import { SENTENCE_MAP, TOPIC_MAP } from '../data';

interface SavedViewProps {
  state: LearningState;
  onOpenSentence: (sentence: SentenceItem) => void;
  onToggleSaveSentence: (sentenceId: string) => void;
  onToggleSaveWord: (vocab: VocabularyItem, sentenceId: string) => void;
  onGoToFeed: () => void;
}

type SavedSection = 'sentences' | 'vocab';

export function SavedView({
  state,
  onOpenSentence,
  onToggleSaveSentence,
  onToggleSaveWord,
  onGoToFeed,
}: SavedViewProps) {
  const [section, setSection] = useState<SavedSection>('sentences');

  const savedSentences = state.savedSentenceIds
    .map((id) => SENTENCE_MAP[id])
    .filter((s): s is SentenceItem => Boolean(s));

  const sectionTabs: { id: SavedSection; label: string }[] = [
    { id: 'sentences', label: `記事 (${savedSentences.length})` },
    { id: 'vocab', label: `単語 (${state.savedVocab.length})` },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#13284B]">
          Saved · 保存
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          あとで読みたい記事と、気になった単語をまとめています。
        </p>
      </div>

      <div>
        <div
          className="inline-flex items-center p-1 bg-slate-100 rounded-xl"
          role="tablist"
          aria-label="保存した記事と単語の切り替え"
        >
          {sectionTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={section === tab.id}
              onClick={() => setSection(tab.id)}
              className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                section === tab.id
                  ? 'bg-white text-[#13284B] shadow-xs'
                  : 'text-slate-600 hover:text-[#13284B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {section === 'sentences' && (
          <div className="mt-4 space-y-3">
            {savedSentences.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-8 text-center">
                <Bookmark className="w-7 h-7 text-slate-300 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm font-medium text-[#13284B]">
                  まだ保存した記事がありません
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  気になった記事のブックマークを押すと、ここにまとまります。
                </p>
                <button
                  type="button"
                  onClick={onGoToFeed}
                  className="mt-4 min-h-[40px] px-5 py-2 rounded-xl bg-[#13284B] text-white text-xs font-semibold cursor-pointer"
                >
                  フィードを見る
                </button>
              </div>
            ) : (
              savedSentences.map((sentence) => {
                const topic = TOPIC_MAP[sentence.topicId];
                return (
                  <div
                    key={sentence.id}
                    className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">{topic?.titleJa}</p>
                      <p className="font-serif text-base font-medium text-[#13284B] mt-1">
                        {sentence.english}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">{sentence.japanese}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenSentence(sentence)}
                        className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#EEF4FF] text-[#13284B] text-xs font-semibold hover:bg-[#DCE7FE] cursor-pointer"
                      >
                        開く
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSaveSentence(sentence.id)}
                        aria-label={`「${sentence.english.slice(0, 20)}」の保存を解除`}
                        className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {section === 'vocab' && (
          <div className="mt-4">
            {state.savedVocab.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-8 text-center">
                <BookOpen className="w-7 h-7 text-slate-300 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm font-medium text-[#13284B]">
                  まだ保存した単語がありません
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  英文の下線が引かれた単語をタップして「単語を保存」を押すと、ここに記録されます。
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {state.savedVocab.map((item) => (
                  <div
                    key={item.word}
                    className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-bold text-base text-[#13284B]">
                          {item.word}
                        </span>
                        <span className="text-xs text-slate-500">{item.pos}</span>
                      </div>
                      <p className="text-sm text-slate-700 mt-1">{item.meaningJa}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleSaveWord(
                          { word: item.word, pos: item.pos, meaningJa: item.meaningJa },
                          item.sentenceId
                        )
                      }
                      aria-label={`単語「${item.word}」を削除`}
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
