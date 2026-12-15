"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Bot,
  Loader2,
  MessageCircle,
  Minimize2,
  Sparkles,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

type ChatMessage = {
  role: "user" | "model";
  content: string;
};

type ChatResponse = {
  success?: boolean;
  reply?: string;
  message?: string;
};

const QUICK_QUESTIONS = [
  "Tell me about Sifat",
  "What projects has he built?",
  "What are his technical skills?",
  "How can I hire Sifat?",
];

const INITIAL_GREETING =
  "Hey there! 👋 I'm Sifat's AI, your personal guide to Sifat Bin Anwar's portfolio. Ask me about his projects, skills, experience, or professional background.";

export function SifatAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const sendMessage = async (text?: string) => {
    const message = (text ?? input).trim();

    if (!message || isLoading) return;

    if (message.length > 1500) {
      setError("Please keep your message under 1500 characters.");
      return;
    }

    const updatedMessages: ChatMessage[] = [
      ...messages,
      {
        role: "user",
        content: message,
      },
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages.slice(-12),
        }),
      });

      const data: ChatResponse = await response.json();

      if (!response.ok || !data.success || !data.reply) {
        throw new Error(
          data.message || "Unable to get a response. Please try again."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "model",
          content: data.reply!,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
      textareaRef.current?.focus();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  const handleNewChat = () => {
    if (isLoading) return;

    setMessages([]);
    setInput("");
    setError("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] font-body">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{
              duration: 0.22,
              ease: "easeOut",
            }}
            className="absolute bottom-[4.5rem] right-0 flex h-[min(590px,calc(100dvh-7rem))] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-accent/20 bg-[#080e0b]/95 shadow-[0_20px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:w-[390px]"
            role="dialog"
            aria-modal="false"
            aria-label="Chat with Sifat AI"
          >
            <div className="relative shrink-0 overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-accent/[0.10] via-transparent to-transparent px-4 py-4">
              <div className="absolute -right-12 -top-16 h-36 w-36 rounded-full bg-accent/10 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent shadow-glow">
                    <Bot className="h-6 w-6" />

                    <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#080e0b] bg-accent" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-bold text-foreground">
                        Sifat's AI
                      </h3>

                      <span className="rounded-full border border-accent/20 bg-accent/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-accent">
                        AI ASSISTANT
                      </span>
                    </div>

                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#3ee089]" />
                      Here to help you learn about Sifat
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleNewChat}
                    disabled={isLoading || messages.length === 0}
                    title="New chat"
                    aria-label="Start a new chat"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <Sparkles className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    title="Minimize chat"
                    aria-label="Minimize chat"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                  >
                    <Minimize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div
              className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
              aria-live="polite"
              aria-relevant="additions"
            >
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Bot className="h-4 w-4" />
                </div>

                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-white/[0.07] bg-white/[0.035] px-3.5 py-3 text-[13px] leading-relaxed text-foreground/90">
                  {INITIAL_GREETING}
                </div>
              </div>

              {messages.map((message, index) => (
                <motion.div
                  key={`${index}-${message.role}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-2.5 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.role === "model" && (
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed ${
                      message.role === "user"
                        ? "rounded-tr-sm bg-accent text-[#06110b]"
                        : "rounded-tl-sm border border-white/[0.07] bg-white/[0.035] text-foreground/90"
                    }`}
                  >
                    {message.content}
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Bot className="h-4 w-4" />
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-white/[0.07] bg-white/[0.035] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" />
                    <span className="ml-1 text-[11px] text-muted">
                      Thinking...
                    </span>
                  </div>
                </div>
              )}

              {messages.length === 0 && !isLoading && (
                <div className="pt-3">
                  <p className="mb-3 px-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    Suggested questions
                  </p>

                  <div className="flex flex-col gap-2">
                    {QUICK_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void sendMessage(question)}
                        className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 text-left text-[12px] text-foreground/80 transition-all hover:border-accent/30 hover:bg-accent/[0.06] hover:text-accent"
                      >
                        {question}
                        <ArrowUp className="h-3 w-3 -rotate-45 text-muted" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/20 bg-red-500/[0.07] px-3 py-2.5 text-xs leading-relaxed text-red-300"
                >
                  {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="shrink-0 border-t border-white/[0.07] bg-black/20 p-3">
              <form onSubmit={handleSubmit}>
                <div className="flex items-end gap-2 rounded-xl border border-white/10 bg-white/[0.035] p-2 transition-colors focus-within:border-accent/40">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me about Sifat..."
                    rows={1}
                    maxLength={1500}
                    disabled={isLoading}
                    aria-label="Your message"
                    className="max-h-24 min-h-[38px] flex-1 resize-none bg-transparent px-2 py-2 text-[13px] leading-relaxed text-foreground outline-none placeholder:text-muted/60 disabled:opacity-50"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    aria-label="Send message"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-[#06110b] shadow-glow transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowUp className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between px-1">
                  <span className="text-[10px] text-muted/70">
                    Sifat's AI · Powered by Gemini
                  </span>

                  <span className="text-[10px] text-muted/70">
                    Enter to send · Shift + Enter for new line
                  </span>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close Sifat AI" : "Chat with Sifat AI"}
        aria-expanded={isOpen}
        className="relative ml-auto flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-[#0b1710] text-accent shadow-[0_0_35px_rgba(62,224,137,0.25)] transition-shadow hover:shadow-[0_0_45px_rgba(62,224,137,0.4)]"
      >
        <span className="absolute inset-0 rounded-full border border-accent/30 animate-ping opacity-20" />

        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
            >
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute -top-2 -right-1 rounded-full border border-accent/30 bg-[#102018] px-2 py-0.5 text-[9px] font-bold text-accent">
            AI
          </span>
        )}
      </motion.button>
    </div>
  );
}
