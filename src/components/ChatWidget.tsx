import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, Loader2, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useParams } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

type Msg = { role: "user" | "assistant"; content: string };

const QUICK = [
  "Plan my 5-day Tokyo itinerary",
  "What should I pack for Bali in July?",
  "Estimate budget for a Paris trip",
  "Suggest hidden gems in Rome",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Try to grab tripId from URL params (only present on trip routes)
  const params = useParams({ strict: false }) as { tripId?: string };
  const tripId = params?.tripId;

  const { data: tripContext } = useQuery({
    enabled: !!tripId,
    queryKey: ["trip-context", tripId],
    queryFn: async () => {
      const { data: trip } = await supabase.from("trips").select("*").eq("id", tripId!).maybeSingle();
      const { data: sections } = await supabase.from("trip_sections").select("city_name").eq("trip_id", tripId!);
      return trip ? { ...trip, sections: sections ?? [] } : null;
    },
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, streaming]);

  const send = async (text: string) => {
    if (!text.trim() || streaming) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setStreaming(true);
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    const ctrl = new AbortController();
    abortRef.current = ctrl;

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({ messages: next, tripContext: tripContext ?? null }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({ error: "Failed" }));
        throw new Error(err.error || "Chat error");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") continue;
          try {
            const obj = JSON.parse(payload);
            const delta = obj.choices?.[0]?.delta?.content;
            if (delta) {
              acc += delta;
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: "assistant", content: acc };
                return copy;
              });
            }
          } catch {}
        }
      }
    } catch (e: any) {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "assistant", content: `⚠️ ${e.message}` };
        return copy;
      });
    } finally {
      setStreaming(false);
      abortRef.current = null;
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-gradient-primary shadow-glow"
        aria-label="Open AI assistant"
      >
        {open ? <X className="size-6 text-white" /> : <MessageCircle className="size-6 text-white" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", damping: 22, stiffness: 240 }}
            className="fixed bottom-24 right-6 z-50 flex h-[600px] max-h-[80vh] w-[400px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl glass-strong"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="grid size-8 place-items-center rounded-lg bg-gradient-primary"><Sparkles className="size-4 text-white" /></div>
                <div>
                  <p className="text-sm font-semibold">Traveloop AI</p>
                  <p className="text-[11px] text-muted-foreground">{tripContext ? `Context: ${(tripContext as any).title}` : "General travel help"}</p>
                </div>
              </div>
              {messages.length > 0 && (
                <button onClick={() => setMessages([])} className="text-muted-foreground hover:text-foreground" aria-label="Clear">
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.length === 0 ? (
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Try one of these:</p>
                  <div className="space-y-2">
                    {QUICK.map((q) => (
                      <button key={q} onClick={() => send(q)}
                        className="w-full text-left rounded-lg glass px-3 py-2 text-sm hover:bg-white/5 transition">
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                    m.role === "user" ? "bg-gradient-primary text-primary-foreground" : "glass"
                  }`}>
                    {m.role === "assistant" && !m.content && streaming ? (
                      <TypingDots />
                    ) : (
                      <div className="prose prose-sm prose-invert max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="border-t border-border p-3 flex gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your trip..." disabled={streaming}
                className="flex-1 rounded-lg bg-input/60 px-3 py-2 text-sm outline-none border border-border focus:border-primary disabled:opacity-50" />
              <button type="submit" disabled={streaming || !input.trim()}
                className="grid size-9 place-items-center rounded-lg bg-gradient-primary text-primary-foreground disabled:opacity-50">
                {streaming ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function TypingDots() {
  return (
    <div className="flex gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="size-1.5 rounded-full bg-muted-foreground"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </div>
  );
}
