'use client';

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 rounded-3xl bg-slate-100 p-4 shadow-sm dark:bg-slate-900/80">
      <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-teal-500/20">
        <span>...</span>
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
        <span>AI is typing</span>
        <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-teal-500" />
      </div>
    </div>
  );
}
