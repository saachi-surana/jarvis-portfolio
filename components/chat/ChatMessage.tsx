"use client";

import { motion } from "framer-motion";
import { slideUp } from "@/lib/animations";

export interface Message {
  id: string;
  role: "jarvis" | "user";
  text: string;
  typed: string;
  done: boolean;
}

type Segment =
  | { kind: "text"; content: string }
  | { kind: "link"; url: string };

function parseSegments(text: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /\[LINK:\s*([^\]]+)\]/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      segments.push({ kind: "text", content: text.slice(last, match.index) });
    }
    segments.push({ kind: "link", url: match[1].trim() });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    segments.push({ kind: "text", content: text.slice(last) });
  }
  return segments;
}

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isJarvis = message.role === "jarvis";
  const displayText = isJarvis ? message.typed : message.text;
  const segments = parseSegments(displayText);

  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-[3px]"
    >
      <span
        className="font-mono text-[0.8rem] tracking-[0.25em] uppercase select-none"
        style={{ color: isJarvis ? "var(--accent-text, rgb(var(--c-purple-text)))" : "rgb(var(--c-second))", textShadow: isJarvis ? "0 0 10px var(--accent-lit, rgb(var(--c-purple-lit4) / calc(0.95 * var(--glow))))" : undefined }}
      >
        {isJarvis ? "J.A.R.V.I.S" : "YOU"}
      </span>

      <p
        className="font-ui font-normal text-[1.2rem] leading-[1.6] whitespace-pre-wrap"
        style={{ color: isJarvis ? "rgb(var(--c-body))" : "rgb(var(--c-white))" }}
      >
        {segments.map((seg, i) =>
          seg.kind === "link" ? (
            <a
              key={i}
              // "/arhan" style links stay on this site; the rest open a new tab.
              {...(seg.url.startsWith("/")
                ? { href: seg.url }
                : { href: seg.url.startsWith("http") ? seg.url : `https://${seg.url}`, target: "_blank", rel: "noopener noreferrer" })}
              className="transition-colors duration-150 hover:text-white"
              style={{
                color: "rgb(var(--c-red-text))",
                textDecoration: "underline",
                textDecorationColor: "rgb(var(--c-red) / calc(0.35 * var(--glow)))",
              }}
            >
              {seg.url}
            </a>
          ) : (
            <span key={i}>{seg.content}</span>
          )
        )}
        {isJarvis && !message.done && (
          <span
            className="animate-pulse inline-block ml-[1px]"
            style={{ color: "var(--accent-text, rgb(var(--c-purple-text)))" }}
            aria-hidden
          >
            &#x2588;
          </span>
        )}
      </p>
    </motion.div>
  );
}
