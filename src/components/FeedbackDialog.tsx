import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { CheckCircle2, Construction, Flag, MessageSquare, Send, X } from 'lucide-react';
import {
  fetchFeedbackAvailable,
  MESSAGE_MAX_LENGTH,
  sendFeedback,
  type FeedbackAvailability,
  type FeedbackContext,
  type FeedbackKind,
  type FeedbackResult,
} from '../utils/feedback';

const KIND_OPTIONS: { id: FeedbackKind; label: string; placeholder: string }[] = [
  {
    id: 'content',
    label: '記事の誤り',
    placeholder: '例：和訳が英文と合っていない／この数字は古い情報では？',
  },
  { id: 'bug', label: '不具合', placeholder: '例：音声が再生されない／ボタンが押せない' },
  { id: 'idea', label: 'ご意見・要望', placeholder: '例：こんなトピックを読みたい' },
];

const ERROR_MESSAGES: Record<Exclude<FeedbackResult, 'ok'>, string> = {
  unavailable: '現在送信できません。時間をおいてお試しください。',
  rate_limited: '短時間に送信が続いています。少し時間をおいてお試しください。',
  error: '送信できませんでした。通信状況を確認して、もう一度お試しください。',
};

type Status = 'idle' | 'sending' | 'sent' | Exclude<FeedbackResult, 'ok'>;

interface FeedbackDialogProps {
  open: boolean;
  onClose: () => void;
  context?: FeedbackContext;
  initialKind?: FeedbackKind;
}

export function FeedbackDialog({
  open,
  onClose,
  context,
  initialKind = context ? 'content' : 'idea',
}: FeedbackDialogProps) {
  const [kind, setKind] = useState<FeedbackKind>(initialKind);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    setKind(initialKind);
    setMessage('');
    setHoneypot('');
    setStatus('idle');
    textareaRef.current?.focus();
  }, [open, initialKind]);

  if (!open) return null;

  const trimmed = message.trim();
  const canSend = trimmed.length > 0 && message.length <= MESSAGE_MAX_LENGTH && status !== 'sending';
  const option = KIND_OPTIONS.find((o) => o.id === kind) ?? KIND_OPTIONS[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSend) return;
    setStatus('sending');
    const result = await sendFeedback(kind, trimmed, context, honeypot);
    setStatus(result === 'ok' ? 'sent' : result);
  };

  return (
    <ModalShell
      onClose={onClose}
      titleId={titleId}
      title={status === 'sent' ? '送信しました' : 'ご意見・誤りの報告'}
    >
      {status === 'sent' ? (
        <div className="mt-4 space-y-5">
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#E9F5DF] text-[#1D3B2A]">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed">
              ありがとうございます。いただいた内容は運営者が確認し、記事やアプリの改善に役立てます。
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-[#13284B] text-white text-sm font-semibold hover:bg-[#1E3A6A] cursor-pointer"
          >
            閉じる
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <fieldset>
            <legend className="sr-only">種類</legend>
            <div className="flex flex-wrap gap-2">
              {KIND_OPTIONS.map((item) => {
                const active = item.id === kind;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setKind(item.id)}
                    className={`min-h-[36px] px-3.5 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#13284B] border-[#13284B] text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {context && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-[#13284B]">
                {context.topicTitle}
                {context.sentenceOrder ? `（${context.sentenceOrder}文目）` : ''}
              </p>
              {context.sentenceText && (
                <p className="font-serif text-sm text-slate-700">{context.sentenceText}</p>
              )}
              <p className="text-slate-500">この記事・文の情報も一緒に送られます。</p>
            </div>
          )}

          <div>
            <label htmlFor={`${titleId}-message`} className="sr-only">
              内容
            </label>
            <textarea
              id={`${titleId}-message`}
              ref={textareaRef}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={option.placeholder}
              rows={5}
              maxLength={MESSAGE_MAX_LENGTH}
              className="w-full rounded-2xl border border-slate-200 p-3.5 text-sm text-[#13284B] placeholder:text-slate-400 focus:outline-2 focus:outline-[#13284B] resize-y"
            />
            <p className="mt-1 text-right text-xs text-slate-400 tabular-nums">
              {message.length} / {MESSAGE_MAX_LENGTH}
            </p>
          </div>

          {/* Honeypot: hidden from people, often filled in by bots. */}
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {status !== 'idle' && status !== 'sending' && (
            <p role="alert" className="text-sm text-rose-600">
              {ERROR_MESSAGES[status]}
            </p>
          )}

          <p className="text-xs text-slate-500 leading-relaxed">
            送信内容は運営者に届きます。返信はできないため、名前や連絡先などの個人情報は書かないでください。
          </p>

          <button
            type="submit"
            disabled={!canSend}
            className="w-full min-h-[44px] rounded-xl bg-[#13284B] text-white text-sm font-semibold hover:bg-[#1E3A6A] inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            {status === 'sending' ? '送信中…' : '送信する'}
          </button>
        </form>
      )}
    </ModalShell>
  );
}

interface ModalShellProps {
  onClose: () => void;
  titleId: string;
  title: ReactNode;
  children: ReactNode;
}

/** Bottom sheet on phones, centered card on larger screens. Esc and backdrop close it. */
function ModalShell({ onClose, titleId, title, children }: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-xl p-6 pb-8 sm:pb-6"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-bold text-[#13284B]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="min-h-[36px] min-w-[36px] -mr-2 -mt-1 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-[#13284B] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Shown instead of the form while sending is not switched on (no SLACK_WEBHOOK_URL). */
function UnderConstructionDialog({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  return (
    <ModalShell onClose={onClose} titleId={titleId} title="ただいま準備中です">
      <div className="mt-4 space-y-5">
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900">
          <Construction className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm leading-relaxed">
            ご意見・誤りの報告フォームは、現在準備を進めています。公開まで、もうしばらくお待ちください。
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] rounded-xl bg-[#13284B] text-white text-sm font-semibold hover:bg-[#1E3A6A] cursor-pointer"
        >
          閉じる
        </button>
      </div>
    </ModalShell>
  );
}

function useFeedbackAvailability(): FeedbackAvailability {
  const [availability, setAvailability] = useState<FeedbackAvailability>('checking');
  useEffect(() => {
    let active = true;
    fetchFeedbackAvailable().then((available) => {
      if (active) setAvailability(available ? 'available' : 'unavailable');
    });
    return () => {
      active = false;
    };
  }, []);
  return availability;
}

interface LauncherTriggerProps {
  availability: FeedbackAvailability;
  onClick: () => void;
}

/**
 * Wires a trigger to the right dialog: the form when sending is available,
 * the "準備中" notice otherwise. Triggers render themselves as disabled until
 * availability is confirmed.
 */
function FeedbackLauncher({
  context,
  renderTrigger,
}: {
  context?: FeedbackContext;
  renderTrigger: (props: LauncherTriggerProps) => ReactNode;
}) {
  const availability = useFeedbackAvailability();
  const [open, setOpen] = useState<'none' | 'form' | 'notice'>('none');
  const close = useCallback(() => setOpen('none'), []);

  const handleClick = () => {
    if (availability === 'checking') return;
    setOpen(availability === 'available' ? 'form' : 'notice');
  };

  return (
    <>
      {renderTrigger({ availability, onClick: handleClick })}
      <FeedbackDialog open={open === 'form'} onClose={close} context={context} />
      {open === 'notice' && <UnderConstructionDialog onClose={close} />}
    </>
  );
}

function ComingSoonBadge() {
  return (
    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold leading-none">
      準備中
    </span>
  );
}

/** Primary button for the Settings page. */
export function FeedbackButton() {
  return (
    <FeedbackLauncher
      renderTrigger={({ availability, onClick }) => {
        const ready = availability === 'available';
        return (
          <button
            type="button"
            onClick={onClick}
            aria-disabled={!ready}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
              ready
                ? 'bg-[#13284B] text-white hover:bg-[#1E3A6A] cursor-pointer'
                : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ご意見を送る</span>
            {availability === 'unavailable' && <ComingSoonBadge />}
          </button>
        );
      }}
    />
  );
}

/** Small text button under a sentence that attaches the current article. */
export function ReportErrorLink({ context }: { context: FeedbackContext }) {
  return (
    <FeedbackLauncher
      context={context}
      renderTrigger={({ availability, onClick }) => {
        const ready = availability === 'available';
        return (
          <button
            type="button"
            onClick={onClick}
            aria-disabled={!ready}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-1 text-xs font-medium ${
              ready
                ? 'text-slate-500 hover:text-[#13284B] underline-offset-2 hover:underline cursor-pointer'
                : 'text-slate-400 cursor-not-allowed'
            }`}
          >
            <Flag className="w-3.5 h-3.5" aria-hidden="true" />
            この文の誤りを報告
            {availability === 'unavailable' && <ComingSoonBadge />}
          </button>
        );
      }}
    />
  );
}
