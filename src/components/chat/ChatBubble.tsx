"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { answer } from "@/lib/assistant";
import { whatsappLink } from "@/lib/whatsapp";

interface Message {
  from: "me" | "resort";
  text: string;
  handover?: string;
}

const START_CHIPS = ["Packages", "Stays", "Activities", "Location", "How do I book?"];

let asked: number[] = [];
/** At most 12 questions a minute. */
function tooFast(): boolean {
  const now = Date.now();
  asked = asked.filter((t) => now - t < 60_000);
  if (asked.length >= 12) return true;
  asked.push(now);
  return false;
}

export default function ChatBubble({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { from: "resort", text: "Hello. Ask me about packages, stays, activities, location or booking." },
  ]);
  const [chips, setChips] = useState<readonly string[]>(START_CHIPS);
  const [draft, setDraft] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  const ask = (question: string) => {
    const text = question.trim().slice(0, 300);
    if (!text) return;
    if (tooFast()) return;
    const reply = answer(text);
    setMessages((list) => [
      ...list,
      { from: "me", text },
      {
        from: "resort",
        text: reply.text,
        handover: reply.handover ? `Hello, I asked on your website: "${text}"` : undefined,
      },
    ]);
    setChips(reply.chips ?? START_CHIPS);
    setDraft("");
  };

  return (
    <div
      className="chat"
      role="dialog"
      aria-label="Resort assistant"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      data-lenis-prevent
    >
      <div className="chat-head">
        <h2>Ask the resort</h2>
        <button type="button" className="chat-close" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="chat-log" role="log" aria-live="polite">
        {messages.map((message, i) => (
          <div key={i} className={message.from === "me" ? "bubble me" : "bubble"}>
            {message.text}
            {message.handover && (
              <a
                className="bubble-link"
                href={whatsappLink(message.handover)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue on WhatsApp
              </a>
            )}
          </div>
        ))}
        <div ref={end} />
      </div>
      <div className="chips">
        {chips.map((chip) => (
          <button key={chip} type="button" onClick={() => ask(chip)}>
            {chip}
          </button>
        ))}
      </div>
      <form
        className="chat-form"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        <input
          ref={input}
          aria-label="Your question"
          placeholder="Type a question"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" className="btn btn-solid">
          Send
        </button>
      </form>
    </div>
  );
}
