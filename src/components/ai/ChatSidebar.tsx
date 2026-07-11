'use client';
import { useMemo } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { SparklesIcon, ArchiveIcon } from '@hugeicons/core-free-icons';

interface ChatSidebarProps {
  chatHistory: { id: string; title: string; excerpt: string }[];
  activeChatId: string;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  className?: string;
}

export default function ChatSidebar({ chatHistory, activeChatId, onSelectChat, onNewChat, className = '' }: ChatSidebarProps) {
  const historyItems = useMemo(
    () => chatHistory.slice(0, 5),
    [chatHistory],
  );

  return (
    <aside className={`flex md:w-[320px] flex-col gap-5 rounded-[36px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Chat history</p>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">All conversations</h2>
        </div>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <HugeiconsIcon icon={SparklesIcon} size={20} color="#0D9488" strokeWidth={2} />
        </div>
      </div>

      <button
        type="button"
        onClick={onNewChat}
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:shadow-xl"
      >
        <HugeiconsIcon icon={ArchiveIcon} size={18} color="white" strokeWidth={2} />
        New chat
      </button>

      <div className="space-y-3 overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
        {historyItems.map((chat) => (
          <button
            key={chat.id}
            type="button"
            onClick={() => onSelectChat(chat.id)}
            className={`w-full rounded-3xl px-4 py-3 text-left text-sm transition ${
              chat.id === activeChatId
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/15'
                : 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <p className="font-semibold truncate">{chat.title}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{chat.excerpt}</p>
          </button>
        ))}
      </div>
    </aside>
  );
}
