'use client';
import { type ReactNode } from 'react';

interface MarkdownRendererProps {
  content: string;
}

function renderInline(text: string): ReactNode[] {
  const segments: ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^\)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      segments.push(<strong key={segments.length}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      segments.push(<em key={segments.length}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      segments.push(
        <code key={segments.length} className="rounded-md bg-slate-100 px-1 py-0.5 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('[') && token.includes('](')) {
      const label = token.slice(1, token.indexOf(']('));
      const url = token.slice(token.indexOf('](') + 2, -1);
      const safeUrl = getSafeUrl(url);
      segments.push(
        <a key={segments.length} href={safeUrl} target="_blank" rel="noreferrer" className="text-teal-600 underline transition hover:text-teal-500 dark:text-teal-300">
          {label}
        </a>,
      );
    } else {
      segments.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    segments.push(text.slice(lastIndex));
  }

  return segments;
}

function getSafeUrl(value: string) {
  try {
    const parsed = new URL(value);
    return ['http:', 'https:', 'mailto:'].includes(parsed.protocol) ? parsed.toString() : '#';
  } catch {
    return value.startsWith('/') ? value : '#';
  }
}

function parseMarkdown(content: string): ReactNode[] {
  const blocks = content.split(/\n{2,}/g);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('```') && trimmed.endsWith('```')) {
      const code = trimmed.slice(3, -3).trim();
      return (
        <pre
          key={index}
          className="rounded-3xl bg-slate-950 p-4 text-sm text-slate-100 shadow-inner"
          style={{ overflowX: 'auto' }}
        >
          <code>{code}</code>
        </pre>
      );
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={index} className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {renderInline(trimmed.slice(4))}
        </h3>
      );
    }

    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={index} className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {renderInline(trimmed.slice(3))}
        </h2>
      );
    }

    if (trimmed.startsWith('# ')) {
      return (
        <h1 key={index} className="text-xl font-bold text-slate-900 dark:text-slate-100">
          {renderInline(trimmed.slice(2))}
        </h1>
      );
    }

    const lines = trimmed.split('\n');
    const listItems = lines.every((line) => line.trim().startsWith('- '));
    if (listItems) {
      return (
        <ul key={index} className="ml-4 list-disc space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {lines.map((line, itemIndex) => (
            <li key={itemIndex}>{renderInline(line.replace(/^-\s+/, ''))}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="text-sm leading-7 text-slate-700 dark:text-slate-300">
        {renderInline(trimmed)}
      </p>
    );
  });
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return <div className="space-y-4">{parseMarkdown(content)}</div>;
}
