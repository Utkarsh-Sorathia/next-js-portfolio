'use client';

// The chat window itself. Loaded on demand by ChatWidget (next/dynamic) the first
// time the chat is opened, so the AI SDK and markdown renderer stay out of the
// initial page bundle.
import { useState, useEffect, useRef } from 'react';
import { useChat } from '@ai-sdk/react';
import { motion } from 'framer-motion';
import { X, Send, AlertCircle } from 'lucide-react';
import { useGoogleReCaptcha } from '@/hooks/useGoogleReCaptcha';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Image from 'next/image';

// The model often uses <br> for line breaks inside table cells, where markdown
// can't express them. Raw HTML isn't rendered, so turn just that tag into breaks.
const withBreaks = (children: React.ReactNode): React.ReactNode =>
  (Array.isArray(children) ? children : [children]).flatMap((c, i) =>
    typeof c === 'string'
      ? c.split(/<br\s*\/?>/i).flatMap((part, j) => (j ? [<br key={`${i}-${j}`} />, part] : [part]))
      : [c]
  );

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatPanel({ isOpen, onClose }: ChatPanelProps) {
  const { executeRecaptcha, preloadRecaptcha } = useGoogleReCaptcha();
  const [error, setError] = useState<string | null>(null);
  const { messages, sendMessage, status } = useChat({
    // Surface server-side rejections (rate limit, blocked prompt, etc.) in the
    // UI — otherwise a non-2xx response is silently swallowed and the user just
    // sees nothing happen.
    onError: (err) => {
      const msg = err?.message || '';
      if (msg.includes('Too many requests')) {
        setError("You're sending messages too quickly. Please wait a moment and try again.");
      } else if (
        msg.includes("can't help with that") ||
        msg.includes('too long') ||
        msg.includes('Security check')
      ) {
        setError(msg);
      } else {
        // Generic stream/model failure (e.g. a flaky tool call). The raw detail
        // is obscured by the SDK, so show a calm, on-brand fallback. Because the
        // error propagates normally, useChat's status becomes 'error' and the
        // input re-enables — no more frozen chat.
        setError("Sorry, I couldn't pull that up just now — mind rephrasing, or take a look at the Projects section on the page?");
      }
    },
  });
  const isLoading = status === 'submitted' || status === 'streaming';
  const [input, setInput] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  // Every request carries a fresh reCAPTCHA token — the API rejects requests without one.
  const sendWithToken = async (text: string) => {
    try {
      setError(null);
      const token = await executeRecaptcha('chat_message');
      if (!token) {
        setError('Security service not ready. Please try again.');
        return false;
      }
      await sendMessage({ text }, {
        headers: { 'x-recaptcha-token': token },
        body: { metadata: { gRecaptchaToken: token } }
      });
      return true;
    } catch (err) {
      setError('Security verification failed. Please try again.');
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    if (await sendWithToken(input)) setInput('');
  };

  // The panel mounts on first open, so fetch reCAPTCHA now rather than on send
  useEffect(() => {
    preloadRecaptcha().catch(() => {});
  }, [preloadRecaptcha]);

  // Auto-scroll to bottom. Scroll the log itself: scrollIntoView would also
  // scroll the overflow-hidden panel and push the header out of view.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  // Stays mounted after the first open (so the conversation survives closing);
  // open/close is animated here and the panel is display:none while closed.
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={
        isOpen
          ? { opacity: 1, scale: 1, y: 0, display: 'flex' }
          : { opacity: 0, scale: 0.9, y: 20, transitionEnd: { display: 'none' } }
      }
      aria-hidden={!isOpen}
      className="glass flex h-[600px] max-h-[80vh] w-[90vw] flex-col overflow-hidden rounded-3xl bg-canvas/95 sm:w-[420px]"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between bg-ink px-5 py-4 text-canvas">
        <div className="flex items-center gap-3">
          <Image src="/android-chrome-192x192.png" alt="" width={32} height={32} className="rounded-full bg-white" aria-hidden="true" />
          <div className="flex flex-col">
            <h3 id="chat-window-title" className="flex items-center gap-2 font-display text-sm font-bold uppercase leading-none tracking-wide">
              Ask Utkarsh&apos;s AI
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#7CD69B]" title="Online"></span>
            </h3>
            <div className="flex items-center gap-1 mt-1">
              <p className="font-mono text-[10px] uppercase tracking-widest opacity-70">Powered by Groq</p>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-full p-1.5 transition-colors hover:bg-canvas/15 focus-visible:outline-2 focus-visible:outline-canvas"
          aria-label="Close Chat"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-labelledby="chat-window-title"
        className="thin-scroll flex-1 space-y-4 overflow-y-auto overscroll-contain p-4"
      >
        {messages.length === 0 && (
          <div className="mt-10 px-4 text-center text-sm text-muted">
            <p className="mb-2 font-display text-lg font-bold uppercase text-ink">Hi there</p>
            <p>I&apos;m Utkarsh&apos;s virtual assistant. Ask me about his projects, skills or experience.</p>
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => sendWithToken("What are Utkarsh's top skills?")}
                aria-label="Ask about skills"
                className="rounded-full border border-glass-line bg-glass px-3 py-1.5 text-xs text-ink transition-colors hover:border-highlight hover:text-highlight"
              >
                Skills?
              </button>
              <button
                onClick={() => sendWithToken("Show me his latest projects")}
                aria-label="Ask about projects"
                className="rounded-full border border-glass-line bg-glass px-3 py-1.5 text-xs text-ink transition-colors hover:border-highlight hover:text-highlight"
              >
                Projects?
              </button>
              <button
                onClick={() => sendWithToken("How can I contact him?")}
                aria-label="Ask about contact information"
                className="rounded-full border border-glass-line bg-glass px-3 py-1.5 text-xs text-ink transition-colors hover:border-highlight hover:text-highlight"
              >
                Contact?
              </button>
            </div>
          </div>
        )}

        {messages.map((m: any) => {
          // ... (unchanged logic)
          const rawContent = m.parts
            ? m.parts.map((part: any) => part.type === 'text' ? part.text : '').join('')
            : m.content || '';
          const textContent = rawContent.replace(/<think>[\s\S]*?(?:<\/think>|$)/g, '').trim();

          return (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} mb-2`}
            >
              <div
                className={`min-w-0 max-w-[90%] overflow-hidden wrap-break-word rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === 'user'
                  ? 'rounded-tr-sm bg-ink text-canvas'
                  : 'rounded-tl-sm border border-glass-line bg-white/60 text-ink'
                  }`}
              >
                <div className="sr-only">{m.role === 'user' ? 'You said:' : 'AI said:'}</div>
                <div className="wrap-break-word [&_li]:my-1 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p:last-child]:mb-0 [&_p]:mb-3 [&_strong]:font-semibold [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      a: (props: any) => <a {...props} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-2 underline-offset-2" />,
                      // Wide tables scroll sideways inside the bubble instead of being clipped
                      table: ({ node, ...props }: any) => (
                        <div className="thin-scroll -mx-1 my-3 overflow-x-auto rounded-xl border border-line">
                          <table {...props} className="w-max min-w-full border-collapse text-left text-xs" />
                        </div>
                      ),
                      th: ({ node, ...props }: any) => <th {...props} className="border-b border-line bg-ink/5 px-3 py-2 font-semibold" />,
                      td: ({ node, children, ...props }: any) => <td {...props} className="max-w-[14rem] border-b border-line px-3 py-2 align-top">{withBreaks(children)}</td>,
                    }}
                  >
                    {textContent}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start" aria-label="AI is thinking">
            <div className="rounded-2xl rounded-tl-sm border border-glass-line bg-white/60 px-4 py-3">
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="border-t border-line p-3">
        {error && (
          <div role="alert" className="mb-2 flex items-center gap-2 rounded-xl border border-red-700/20 bg-red-700/10 px-3 py-2 text-xs text-red-800">
            <AlertCircle className="w-3 h-3" aria-hidden="true" />
            {error}
          </div>
        )}
        <div className="flex gap-2">
          <input
            ref={inputRef}
            className="flex-1 rounded-full border border-glass-line bg-white/60 px-4 py-2.5 text-sm text-ink transition-colors placeholder:text-muted focus:border-highlight focus:outline-none"
            value={input}
            onChange={handleInputChange}
            placeholder="Ask something..."
            disabled={isLoading}
            aria-label="Ask AI Assistant something"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="grid h-10 w-10 place-items-center rounded-full bg-accent text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </motion.div>
  );
}
