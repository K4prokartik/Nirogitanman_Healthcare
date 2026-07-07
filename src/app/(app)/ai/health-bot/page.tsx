'use client';
import { useState, useRef, useEffect } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { SentIcon, AiBrain01Icon } from '@hugeicons/core-free-icons';

export default function HealthBotPage() {
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([
    { role: 'bot', text: "Hello! I'm your AI health assistant. How are you feeling today? (Note: I provide general guidance, not medical diagnosis)" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const msg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg })
      });
      const data = await res.json();
      if (data.reply) {
        setMessages(prev => [...prev, { role: 'bot', text: data.reply }]);
      }
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I encountered an error. Please try again later.' }]);
    }
    setLoading(false);
  }

  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem' }}>Health Bot</h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>24/7 AI-powered health guidance.</p>
      </div>

      <div style={{ flex: 1, background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: m.role === 'user' ? '#E2E8F0' : 'linear-gradient(135deg, #0D9488, #6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {m.role === 'bot' ? <HugeiconsIcon icon={AiBrain01Icon} size={20} color="white" /> : <div style={{ fontWeight: 700, color: '#475569' }}>U</div>}
              </div>
              <div style={{ maxWidth: '75%', padding: '1rem 1.25rem', borderRadius: '16px', background: m.role === 'user' ? '#F1F5F9' : '#EEF2FF', color: '#0F172A', fontSize: '0.95rem', lineHeight: 1.6, borderBottomRightRadius: m.role === 'user' ? '4px' : '16px', borderBottomLeftRadius: m.role === 'bot' ? '4px' : '16px' }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #0D9488, #6366F1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <HugeiconsIcon icon={AiBrain01Icon} size={20} color="white" />
              </div>
              <div style={{ padding: '1rem 1.25rem', borderRadius: '16px', background: '#EEF2FF', color: '#6366F1', fontSize: '0.9rem', fontStyle: 'italic', borderBottomLeftRadius: '4px' }}>Typing...</div>
            </div>
          )}
          <div ref={endRef} />
        </div>
        
        <div style={{ padding: '1.25rem', borderTop: '1px solid #E2E8F0', background: '#F8FAFC' }}>
          <form onSubmit={sendMessage} style={{ display: 'flex', gap: '1rem' }}>
            <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Type your health question here..." style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '99px', border: '1px solid #E2E8F0', outline: 'none', fontSize: '0.95rem', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }} />
            <button type="submit" disabled={!input.trim() || loading} style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() && !loading ? 'pointer' : 'not-allowed', opacity: input.trim() && !loading ? 1 : 0.6 }}>
              <HugeiconsIcon icon={SentIcon} size={22} color="white" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}