"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import ChatMessage from "./ChatMessage";
import ChatSuggestions from "./ChatSuggestions";
import type { Message } from "./ChatMessage";
import { getResponse, GREETING, PROJECT_PING_MAP } from "./responses";
import { useJarvisStore } from "@/lib/store";
import { DUR_CHAT_CHAR } from "@/lib/constants";

let _id = 0;
const nextId = () => String(++_id);

interface JarvisChatProps {
  booted?: boolean;
}

export default function JarvisChat({ booted }: JarvisChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input,    setInput]    = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const listRef                 = useRef<HTMLDivElement>(null);
  const timerRef                = useRef<ReturnType<typeof setTimeout> | null>(null);
  const greetedRef              = useRef(false);

  const { setReactorMode, pingProject, pendingMessage, clearMessage, setShowAbout } = useJarvisStore();

  const typeMessage = useCallback((text: string) => {
    const id = nextId();
    setIsTyping(true);
    setMessages((prev) => [
      ...prev,
      { id, role: "jarvis", text, typed: "", done: false },
    ]);

    let i = 0;
    const tick = () => {
      i += 1;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === id
            ? { ...m, typed: text.slice(0, i), done: i >= text.length }
            : m
        )
      );
      if (i < text.length) {
        timerRef.current = setTimeout(tick, DUR_CHAT_CHAR);
      } else {
        setIsTyping(false);
      }
    };
    timerRef.current = setTimeout(tick, DUR_CHAT_CHAR);
  }, []);

  // Auto-greeting on boot
  useEffect(() => {
    if (!booted || greetedRef.current) return;
    greetedRef.current = true;
    const tid = setTimeout(() => typeMessage(GREETING), 350);
    return () => clearTimeout(tid);
  }, [booted, typeMessage]);

  // Consume pending messages queued by ring clicks
  useEffect(() => {
    if (!pendingMessage || isTyping) return;
    clearMessage();
    typeMessage(pendingMessage);
  }, [pendingMessage, isTyping, clearMessage, typeMessage]);

  // Scroll the chat list to the bottom on new messages — scroll the container
  // itself (NOT scrollIntoView, which would also scroll the window/page and
  // jump past the splash section into the HUD on load).
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Typed input and suggestion chips both go through here.
  const submit = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: "user", text: trimmed, typed: trimmed, done: true },
    ]);
    setInput("");

    const { response, mode, showAbout } = getResponse(trimmed);

    if (mode) setReactorMode(mode);
    if (showAbout) setShowAbout(true);

    // Ping the matching project row if this response mentions a project
    const upper = response.toUpperCase();
    const pingEntry = Object.entries(PROJECT_PING_MAP).find(([name]) => upper.includes(name));
    if (pingEntry) pingProject(pingEntry[1]);

    const responseDelay = setTimeout(() => typeMessage(response), 280);
    timerRef.current = responseDelay;
  }, [isTyping, typeMessage, setReactorMode, pingProject, setShowAbout]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit(input);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#000" }}>
      <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-4 min-h-0">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
      </div>

      <ChatSuggestions onSelect={submit} disabled={isTyping} />

      <div
        className="flex items-center gap-2 px-4 py-3 shrink-0"
        style={{ borderTop: "1px solid rgba(0,229,255,0.12)" }}
      >
        <span
          className="font-mono text-[0.85rem] shrink-0 select-none"
          style={{ color: "#00e5ff" }}
          aria-hidden
        >
          &gt;
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={isTyping}
          placeholder={isTyping ? "" : "ENTER COMMAND_"}
          autoComplete="off"
          spellCheck={false}
          className="flex-1 bg-transparent outline-none border-none font-mono text-[0.82rem] text-white placeholder:text-[#2d3748] tracking-[0.04em]"
          style={{ caretColor: "#00e5ff" }}
        />
      </div>
    </div>
  );
}
