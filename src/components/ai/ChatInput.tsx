'use client';
import { HugeiconsIcon } from '@hugeicons/react';
import { SentIcon, PlusSignIcon } from '@hugeicons/core-free-icons';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  onNewChat: () => void;
}

export default function ChatInput({ value, onChange, onSubmit, disabled, onNewChat }: ChatInputProps) {
  return (
    <div className="rounded-[32px] border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-slate-700 dark:bg-slate-950">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onNewChat}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <HugeiconsIcon icon={PlusSignIcon} size={16} color="#0D9488" strokeWidth={2} />
          New Chat
        </button>

        <div className="relative flex-1">
          <textarea
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Ask your AI health assistant anything..."
            className="min-h-[54px] w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-24 text-sm text-slate-900 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-teal-500 dark:focus:bg-slate-900"
          />
          <button
            type="button"
            onClick={onSubmit}
            disabled={disabled || !value.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-indigo-500 text-white shadow-lg shadow-teal-500/20 transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            <HugeiconsIcon icon={SentIcon} size={18} color="white" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
