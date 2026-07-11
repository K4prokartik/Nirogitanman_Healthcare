'use client';
import { useEffect, useRef } from 'react';
import ChatBubble from './ChatBubble';
import TypingIndicator from './TypingIndicator';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatWindowProps {
  messages: ChatMessage[];
  loading: boolean;
}

export default function ChatWindow({ messages, loading }: ChatWindowProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="flex h-full flex-col rounded-[38px] border border-slate-200 bg-white p-6 shadow-[0_35px_80px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-6 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3 rounded-[28px] bg-slate-50 px-5 py-4 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-teal-600">AI Health Assistant</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Ask general wellness and care questions through the secure assistant backend.</p>
          </div>
          <div className="hidden items-center gap-2 rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-500 px-4 py-2 text-xs font-semibold text-white md:flex">
            Secure assistant
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2" style={{ minHeight: 0 }}>
        <div className="space-y-5 pb-6">
          {messages.map((message, index) => (
            <ChatBubble key={`${message.role}-${index}`} role={message.role} content={message.content} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={endRef} />
        </div>
      </div>
    </div>
  );
}
