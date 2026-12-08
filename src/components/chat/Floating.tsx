"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";

const ChatBubble = dynamic(() => import("./ChatBubble"), { ssr: false });

/** WhatsApp and chat, stacked bottom right. Steps aside rather than cover a control. */
export default function Floating() {
  const [open, setOpen] = useState(false);
  const [covering, setCovering] = useState(false);
  const stack = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const node = stack.current;
      if (!node) return;
      // Layout position, ignoring the offset of the hide animation.
      const style = getComputedStyle(node);
      const right = window.innerWidth - parseFloat(style.right);
      const bottom = window.innerHeight - parseFloat(style.bottom);
      const left = right - node.offsetWidth;
      const top = bottom - node.offsetHeight;
      setCovering(
        Array.from(document.querySelectorAll("[data-avoid-float]")).some((el) => {
          const r = el.getBoundingClientRect();
          return (
            r.width > 0 && r.right > left && r.left < right && r.bottom > top && r.top < bottom
          );
        }),
      );
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [pathname]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => toggle.current?.focus());
  };

  return (
    <>
      <div ref={stack} className="float" data-hidden={covering || open}>
        <button
          ref={toggle}
          type="button"
          className="float-button glass chat-toggle"
          aria-label="Open chat"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z" strokeLinejoin="round" />
          </svg>
        </button>
        <a
          className="float-button whatsapp"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message us on WhatsApp"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M3.5 20.5 5 16.2a8.5 8.5 0 1 1 3 3z" strokeLinejoin="round" />
            <path
              d="M9 8c.5-.5 1.1-.4 1.3.1l.8 1.9-.7 1c.7 1.4 1.8 2.4 3.2 3.1l.9-.9 1.9.9c.2.8-.4 1.7-1.3 1.9-1 .3-2.9-.2-4.7-1.9S7.8 10.6 8.1 9.500c.1-.6.5-1.1.9-1.5z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </a>
      </div>
      {open && <ChatBubble onClose={close} />}
    </>
  );
}
