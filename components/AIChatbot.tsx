"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

const SUGGESTED_CHIPS = [
  "What does Saad work on?",
  "Tell me about his projects",
  "What are his skills?",
  "Tell me about his AI experience",
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]/60"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chipsVisible, setChipsVisible] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (err) => {
      // Extract error message from response
      if (err.message) {
        setErrorMessage(err.message);
      }
    },
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  function submit(text: string) {
    if (!text.trim() || isLoading) return;
    setChipsVisible(false);
    setErrorMessage(null); // Clear previous errors
    sendMessage({ text: text.trim() });
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(input); }
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[var(--accent)] text-white shadow-lg flex items-center justify-center focus:outline-none"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={open ? {} : {
          boxShadow: [
            "0 0 0 0 rgba(var(--accent-rgb),0.4)",
            "0 0 0 10px rgba(var(--accent-rgb),0)",
            "0 0 0 0 rgba(var(--accent-rgb),0)",
          ],
        }}
        transition={open ? {} : { duration: 2, repeat: Infinity }}
        aria-label={open ? "Close AI chat" : "Open AI chat"}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 0.03, 0.26, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[min(380px,calc(100vw-1.5rem))] h-[min(520px,70vh)] flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)] bg-[var(--bg-subtle)] flex-shrink-0">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-[var(--accent)] flex items-center justify-center text-white text-xs font-bold">
                  SA
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[var(--bg-card)]" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--text-1)] leading-none mb-0.5">Ask Saad&apos;s AI</div>
                <div className="text-[10px] text-[var(--text-3)] leading-none">Powered by Groq · Portfolio Assistant</div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth">
              {messages.length === 0 && (
                <div className="text-center py-6">
                  <div className="w-10 h-10 rounded-full bg-[var(--accent-soft)] flex items-center justify-center mx-auto mb-3">
                    <MessageCircle size={20} className="text-[var(--accent)]" />
                  </div>
                  <p className="text-sm text-[var(--text-2)] leading-relaxed">
                    Hi! I know everything about Saad&apos;s work and background.<br />
                    What would you like to know?
                  </p>
                </div>
              )}

              {messages.map((message) => {
                const isUser = message.role === "user";
                const text = message.parts
                  .filter((p) => p.type === "text")
                  .map((p) => (p as { type: "text"; text: string }).text)
                  .join("");
                return (
                  <div key={message.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? "bg-[var(--accent)] text-white rounded-tr-sm"
                        : "bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-1)] rounded-tl-sm"
                    }`}>
                      {text}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[var(--bg-subtle)] border border-[var(--border)] rounded-2xl rounded-tl-sm">
                    <TypingDots />
                  </div>
                </div>
              )}

              {(error || errorMessage) && (
                <div className="flex justify-center px-4">
                  <div className="max-w-[90%] rounded-2xl px-4 py-3.5 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
                    <div className="flex items-start gap-2.5">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center mt-0.5">
                        <span className="text-amber-600 dark:text-amber-400 text-xs font-semibold">!</span>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">
                          Limit Reached
                        </div>
                        <div className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed mb-2.5">
                          You've reached the conversation limit. Refresh the page to start a new chat.
                        </div>
                        <button
                          onClick={() => window.location.reload()}
                          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-amber-600 dark:bg-amber-500 text-white hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors"
                        >
                          Refresh Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Suggested chips */}
            <AnimatePresence>
              {chipsVisible && messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-3 flex flex-wrap gap-2 flex-shrink-0"
                >
                  {SUGGESTED_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => submit(chip)}
                      className="text-[11px] px-3 py-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent-text)] hover:border-[var(--accent)]/60 transition-all duration-150 whitespace-nowrap"
                    >
                      {chip}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="flex items-center gap-2 px-3 py-3 border-t border-[var(--border)] bg-[var(--bg-subtle)] flex-shrink-0">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                placeholder="Ask anything about Saad…"
                className="flex-1 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-3.5 py-2.5 text-sm text-[var(--text-1)] placeholder-[var(--text-3)] focus:outline-none focus:border-[var(--accent)]/60 transition-all duration-150 disabled:opacity-50"
              />
              <button
                onClick={() => submit(input)}
                disabled={!input.trim() || isLoading}
                className="w-9 h-9 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center flex-shrink-0 disabled:opacity-40 hover:opacity-90 transition-opacity"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
