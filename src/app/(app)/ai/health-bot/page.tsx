'use client';
import { useMemo, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { SparklesIcon, ChartBubbleIcon, MoonIcon, SunIcon } from '@hugeicons/core-free-icons';
import ChatInput from '@/components/ai/ChatInput';
import ChatWindow from '@/components/ai/ChatWindow';
import ChatSidebar from '@/components/ai/ChatSidebar';
import SuggestedPrompts from '@/components/ai/SuggestedPrompts';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
}

function createNewConversation(): Conversation {
  return {
    id: crypto?.randomUUID?.() ?? `chat-${Date.now()}`,
    title: 'New health conversation',
    messages: [
      {
        role: 'assistant',
        content:
          'Hello! Share a health question, symptom, medicine concern, or wellness goal and I will help you prepare clear next steps.',
      },
    ],
  };
}

export default function HealthBotPage() {
  const initialConversation = useMemo(() => createNewConversation(), []);
  const [conversations, setConversations] = useState<Conversation[]>([initialConversation]);
  const [activeChatId, setActiveChatId] = useState(initialConversation.id);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const activeConversation = useMemo(
    () => conversations.find((chat) => chat.id === activeChatId) ?? conversations[0],
    [activeChatId, conversations],
  );

  const chatHistory = useMemo(
    () =>
      conversations.map((chat) => {
        const lastUserMessage = [...chat.messages].reverse().find((message) => message.role === 'user');
        return {
          id: chat.id,
          title: chat.title,
          excerpt: lastUserMessage?.content.slice(0, 75) ?? 'Start a new health conversation',
        };
      }),
    [conversations],
  );

  async function handleSend() {
    if (!input.trim() || loading || !activeConversation) return;

    const messageText = input.trim();
    setInput('');
    setError('');

    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === activeConversation.id
          ? {
              ...conversation,
              messages: [...conversation.messages, { role: 'user', content: messageText }],
            }
          : conversation,
      ),
    );

    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText }),
      });

      const data = await response.json();

      const reply = data?.data?.reply;

      if (!response.ok || !reply) {
        throw new Error(data?.error || 'Unable to fetch response');
      }

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === activeConversation.id
            ? {
                ...conversation,
                messages: [...conversation.messages, { role: 'assistant', content: reply }],
              }
            : conversation,
        ),
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Sorry, something went wrong. Please try again later.';
      setError(errorMessage);
      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === activeConversation.id
            ? {
                ...conversation,
                messages: [...conversation.messages, { role: 'assistant', content: 'Unable to generate a response right now. Please try again later.' }],
              }
            : conversation,
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  function handleNewChat() {
    const fresh = createNewConversation();
    setConversations((prev) => [fresh, ...prev]);
    setActiveChatId(fresh.id);
    setInput('');
    setError('');
    setSidebarOpen(false);
  }

  function handleSelectChat(id: string) {
    setActiveChatId(id);
    setSidebarOpen(false);
    setError('');
  }

  function handlePromptSelect(prompt: string) {
    setInput(prompt);
    setSidebarOpen(false);
    setError('');
  }

  return (
    <div className={darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}>
      <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6">
          <header className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">AI Health Assistant</p>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Your digital health chat companion</h1>
                <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Ask about diet, symptoms, fitness, or general care. Your messages are processed through the secure healthcare assistant backend.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDarkMode((prev) => !prev)}
                  className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <HugeiconsIcon icon={darkMode ? SunIcon : MoonIcon} size={18} color={darkMode ? '#FACC15' : '#0F172A'} strokeWidth={2} />
                  {darkMode ? 'Light mode' : 'Dark mode'}
                </button>
                <button
                  type="button"
                  onClick={handleNewChat}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-teal-600 to-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:shadow-xl"
                >
                  <HugeiconsIcon icon={SparklesIcon} size={18} color="white" strokeWidth={2} />
                  New Chat
                </button>
              </div>
            </div>
          </header>

          <div className="grid gap-6 xl:grid-cols-[320px_minmax(560px,1fr)]">
            <div className="flex flex-col gap-6">
              <ChatSidebar
                chatHistory={chatHistory}
                activeChatId={activeChatId}
                onSelectChat={handleSelectChat}
                onNewChat={handleNewChat}
                className="hidden xl:flex"
              />

              <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 xl:hidden">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400 dark:text-slate-400">Your conversations</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Swipe through your recent chats</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <HugeiconsIcon icon={ChartBubbleIcon} size={18} color="#0D9488" strokeWidth={2} />
                    {sidebarOpen ? 'Hide chats' : 'Show chats'}
                  </button>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                <SuggestedPrompts prompts={['What should I eat to improve my energy?', 'How can I improve my sleep quality?', 'What exercises help reduce back pain?', 'What should I discuss with my doctor?', 'How can I reduce stress today?']} onSelect={handlePromptSelect} />
              </div>
            </div>

            <section className="flex flex-col gap-6">
              <div className="rounded-[38px] border border-slate-200 bg-white p-6 shadow-[0_35px_80px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-600">Active chat</p>
                    <h2 className="text-2xl font-semibold text-slate-950 dark:text-slate-100">{activeConversation?.title}</h2>
                  </div>
                  <div className="hidden items-center gap-2 rounded-2xl bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:flex">
                    Secure assistant
                  </div>
                </div>
                <ChatWindow messages={activeConversation?.messages ?? []} loading={loading} />
              </div>

              <ChatInput value={input} onChange={setInput} onSubmit={handleSend} disabled={loading} onNewChat={handleNewChat} />

              {error ? (
                <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700 shadow-sm">
                  <p className="font-semibold">Unable to send message</p>
                  <p>{error}</p>
                </div>
              ) : null}
            </section>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleNewChat}
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-teal-600 to-indigo-500 px-5 py-4 text-sm font-semibold text-white shadow-2xl shadow-teal-500/30 transition hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-teal-300"
      >
        <HugeiconsIcon icon={SparklesIcon} size={18} color="white" strokeWidth={2} />
        New AI Chat
      </button>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-40 bg-slate-950/70 p-6 backdrop-blur-sm xl:hidden">
          <div className="h-full overflow-y-auto rounded-[32px] border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400 dark:text-slate-400">Chat history</p>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-slate-100">Recent conversations</h3>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Close
              </button>
            </div>
            <ChatSidebar
              chatHistory={chatHistory}
              activeChatId={activeChatId}
              onSelectChat={handleSelectChat}
              onNewChat={handleNewChat}
              className="flex w-full"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
