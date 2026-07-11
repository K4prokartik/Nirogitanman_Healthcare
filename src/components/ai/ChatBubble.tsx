'use client';
import AIAvatar from './AIAvatar';
import MarkdownRenderer from './MarkdownRenderer';

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === 'user';

  return (
    <div className={`flex w-full gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && <AIAvatar role="assistant" />}
      <div
        className={`max-w-[90%] rounded-[32px] border p-5 shadow-sm ${
          isUser
            ? 'rounded-br-[8px] rounded-tl-[32px] rounded-tr-[32px] border-slate-200 bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
            : 'rounded-bl-[8px] rounded-tr-[32px] rounded-tl-[32px] border-teal-100 bg-teal-50 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
        }`}
      >
        <MarkdownRenderer content={content} />
      </div>
      {isUser && <AIAvatar role="user" />}
    </div>
  );
}
