import { useEffect, useRef, useState } from 'react';
import { FREE_LIMIT, waUrl } from '../constants';
import { QUICK_QUESTIONS, getAssistantReply } from '../utils/assistant';
import { WhatsAppIcon } from './Icons';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'bot',
  text: "Hi, I'm Aria, Zorvexa's AI trade assistant. Chat with me about trade scoring, risk sizing, pricing, or Pro access — I reply instantly.",
};

export default function TradeAssistant({ pro, used }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);

  const listRef = useRef(null);
  const inputRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, typing, open]);

  function sendMessage(rawText) {
    const clean = rawText.trim();
    if (!clean || typing) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const reply = getAssistantReply(clean, { pro, used });

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    replyTimerRef.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: reply.text,
          action: reply.action,
        },
      ]);
      setTyping(false);
    }, 520);
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.text;
  const whatsappHref = waUrl(
    lastUserMessage
      ? `Hi Zorvexa! I was chatting with Aria and wanted to ask: ${lastUserMessage}`
      : 'Hi Zorvexa! I have a question about Apexx TradeAnalyser.'
  );

  const left = Math.max(0, FREE_LIMIT - used);

  return (
    <div className="aria-root">
      {open && (
        <div className="aria-panel" role="dialog" aria-label="Aria AI trade assistant">
          {/* Portrait Header (matches Ask Swifty layout, chat-only — no voice/speak) */}
          <div className="aria-portrait">
            <img
              src="/images/aria-assistant.jpg"
              alt="Aria, Zorvexa AI trade assistant"
              className="aria-portrait-img"
            />
            <div className="aria-portrait-scrim" aria-hidden="true" />

            <div className="aria-top-bar">
              <div>
                <div className="aria-name">Aria</div>
                <div className="aria-sub">
                  Zorvexa trade assistant · {pro ? 'PRO active' : `${left} free left`}
                </div>
              </div>
              <button
                type="button"
                className="aria-close"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="aria-stage-footer">
              <span className="aria-online-pill">
                <i className="aria-live-dot" aria-hidden="true" />
                AI trade assistant · replies instantly
              </span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="aria-wa-pill"
              >
                <WhatsAppIcon size={15} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Conversation transcript */}
          <div className="aria-messages" ref={listRef}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`aria-msg ${msg.role === 'user' ? 'is-user' : 'is-bot'}`}
              >
                <p>{msg.text}</p>
                {msg.action && (
                  <a
                    href={msg.action.href}
                    target={msg.action.external ? '_blank' : undefined}
                    rel={msg.action.external ? 'noopener noreferrer' : undefined}
                    className={`aria-msg-action${msg.action.whatsapp ? ' is-wa' : ''}`}
                    onClick={() => {
                      if (!msg.action.external) setOpen(false);
                    }}
                  >
                    {msg.action.whatsapp && <WhatsAppIcon size={14} />}
                    <span>{msg.action.label}</span>
                  </a>
                )}
              </div>
            ))}

            {typing && (
              <div className="aria-msg is-bot is-typing" aria-label="Aria is typing">
                <span />
                <span />
                <span />
              </div>
            )}

            {messages.length === 1 && !typing && (
              <div className="aria-chips">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    type="button"
                    key={q}
                    className="aria-chip"
                    onClick={() => sendMessage(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input composer */}
          <form className="aria-composer" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Type your question"
              autoComplete="off"
            />
            <button
              type="submit"
              className="aria-send"
              disabled={!input.trim() || typing}
              aria-label="Send message"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Ask Aria floating pill launcher (same row as WhatsApp circle) */}
      <button
        type="button"
        className="aria-fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Ask Aria, AI trade assistant"
      >
        <span className="aria-fab-orb">
          <img
            src="/images/aria-assistant.jpg"
            alt=""
            className="aria-fab-photo"
          />
          <span className="aria-fab-dot" aria-hidden="true" />
        </span>
        <span className="aria-fab-text">
          <span className="aria-fab-label">Ask Aria</span>
          <span className="aria-fab-sub">AI trade assistant</span>
        </span>
      </button>
    </div>
  );
}
