import { useCallback, useState } from 'react';
import { Check, MessageSquare, Plus, RotateCcw } from 'lucide-react';
import {
  CategoryId,
  DifficultyLevel,
  UserPreferences,
} from '../types/curio';
import { CATEGORIES } from '../data';
import { FeedbackDialog } from './FeedbackDialog';

interface SettingsViewProps {
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onResetAllData: () => void;
}

const LEVEL_OPTIONS: { id: DifficultyLevel; label: string; hint: string }[] = [
  { id: 'beginner', label: 'やさしい', hint: '短くシンプルな英文' },
  { id: 'elementary', label: 'ふつう', hint: 'いろいろな英文をまんべんなく' },
  { id: 'intermediate', label: '少し難しい', hint: '読み応えのある英文' },
];

export function SettingsView({
  preferences,
  onUpdatePreferences,
  onResetAllData,
}: SettingsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const toggleCategory = (catId: CategoryId) => {
    const exists = preferences.interestedCategories.includes(catId);
    const nextCats = exists
      ? preferences.interestedCategories.filter((c) => c !== catId)
      : [...preferences.interestedCategories, catId];
    onUpdatePreferences({ ...preferences, interestedCategories: nextCats });
  };

  const closeFeedback = useCallback(() => setFeedbackOpen(false), []);

  const setLevel = (level: DifficultyLevel) => {
    onUpdatePreferences({ ...preferences, level });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#13284B]">
          Settings · 設定
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          フォローするトピックと英文の難しさを選べます。フィードにすぐ反映されます。
        </p>
      </div>

      {/* Followed topics */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
        <h2 className="text-base font-bold text-[#13284B]">フォロー中のトピック</h2>
        <p className="text-xs text-slate-500">
          フォローしたトピックの記事がフィードに届きます。何も選ばないと、すべてのトピックの記事が届きます。
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {CATEGORIES.map((cat) => {
            const active = preferences.interestedCategories.includes(cat.id);
            const Icon = active ? Check : Plus;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.id)}
                aria-pressed={active}
                className={`min-h-[40px] px-3.5 py-2 rounded-full border text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EEF4FF] border-[#3B66D4]/40 text-[#13284B]'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{cat.nameJa}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Difficulty */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
        <h2 className="text-base font-bold text-[#13284B]">英文の難しさ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {LEVEL_OPTIONS.map((item) => {
            const active = preferences.level === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLevel(item.id)}
                aria-pressed={active}
                className={`min-h-[56px] p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#13284B] border-[#13284B] text-white'
                    : 'bg-white border-slate-200 text-[#13284B] hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-semibold">{item.label}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    active ? 'text-slate-200' : 'text-slate-500'
                  }`}
                >
                  {item.hint}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Feedback */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#13284B]">ご意見・誤りの報告</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              記事の誤りや使いにくい点、読みたいトピックなどを教えてください。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#13284B] text-white text-xs font-semibold hover:bg-[#1E3A6A] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ご意見を送る</span>
          </button>
        </div>
      </section>
      <FeedbackDialog open={feedbackOpen} onClose={closeFeedback} />

      {/* Reset */}
      <section className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-[#13284B]">データのリセット</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              保存した記事・単語や既読の記録、設定を初期状態に戻します。
            </p>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:border-rose-200 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>データをリセット</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetAllData();
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
              >
                本当にリセットする
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
