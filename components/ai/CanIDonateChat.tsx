"use client";
// "¿Puedo donar?" assistant. The conversation lives only in browser memory.
import { useState } from "react";
import { askCanIDonate, type ChatMessage } from "@/lib/ai/invoke";
import { t } from "@/lib/i18n";

const MAX_LENGTH = 500;

export function CanIDonateChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const question = input.trim();
    if (!question || loading) return;
    const history: ChatMessage[] = [...messages, { role: "user", content: question }];
    setMessages(history);
    setInput("");
    setLoading(true);
    const answer = await askCanIDonate(history);
    setMessages([...history, { role: "assistant", content: answer }]);
    setLoading(false);
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="rounded-full border border-red-200 px-5 py-3 font-medium text-red-700">
        {t.ai.chatOpen}
      </button>
    );
  }

  return (
    <section aria-label={t.ai.chatTitle} className="flex flex-col gap-3 rounded-3xl border border-stone-200 bg-white p-4">
      <h3 className="text-lg font-semibold">{t.ai.chatTitle}</h3>
      <div className="flex max-h-72 flex-col gap-2 overflow-y-auto" aria-live="polite">
        {messages.length === 0 && <p className="text-sm text-stone-500">{t.ai.chatEmpty}</p>}
        {messages.map((m, i) => (
          <p key={i} className={`whitespace-pre-line rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "self-end bg-red-50" : "self-start bg-stone-100"}`}>
            {m.content}
          </p>
        ))}
        {loading && <p className="text-sm text-stone-500">{t.ai.chatTyping}</p>}
      </div>
      <form onSubmit={send} className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={MAX_LENGTH} placeholder={t.ai.chatPlaceholder}
          className="flex-1 rounded-full border border-stone-200 px-4 py-2 focus:border-red-500 focus:outline-none" />
        <button disabled={loading} className="rounded-full bg-red-600 px-4 py-2 font-semibold text-white disabled:opacity-50">{t.ai.chatSend}</button>
      </form>
      <p className="text-xs text-stone-500">{t.common.medicalDisclaimer}</p>
    </section>
  );
}
