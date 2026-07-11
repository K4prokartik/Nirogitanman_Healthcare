'use client';
import { HugeiconsIcon } from '@hugeicons/react';
import { AiBrain01Icon, UserIcon } from '@hugeicons/core-free-icons';

interface AIAvatarProps {
  role: 'user' | 'assistant';
}

export default function AIAvatar({ role }: AIAvatarProps) {
  const isAssistant = role === 'assistant';

  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
        isAssistant ? 'bg-gradient-to-br from-teal-600 to-indigo-500 text-white shadow-lg shadow-teal-500/20' : 'bg-slate-100 text-slate-600'
      }`}
    >
      {isAssistant ? (
        <HugeiconsIcon icon={AiBrain01Icon} size={20} color="white" strokeWidth={2} />
      ) : (
        <HugeiconsIcon icon={UserIcon} size={18} color="#334155" strokeWidth={2} />
      )}
    </div>
  );
}
