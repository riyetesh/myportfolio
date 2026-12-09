"use client";

import React, { useEffect, useRef, useState } from "react";
import { playTapSfx } from "./arcade-sound";
import { answer as askBot, FOLLOWUPS, type BotReply } from "./bot";
import { RitbotFace, type RitbotMood } from "./ritbot";
import { useRitbotBrain } from "./use-ritbot-brain";

const GREETINGS = [
  "Hey, I'm Ritbot. Ask me for a 30-second hire summary, Ritesh's best AI project, or his move to Finland.",
  "Welcome to World 1-1! I'm Ritbot, Ritesh's interactive guide. What do you want to inspect first?",
];

type ChatMessage = {
  from: "bot" | "user";
  text: string;
  links?: BotReply["links"];
};

export function RitbotCompanion({
  onNavigateLink,
  onFoundEgg,
  speechBubble,
}: {
  onNavigateLink: (href: string) => void;
  onFoundEgg: () => void;
  speechBubble: { line: string; mood: RitbotMood } | null;
}) {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatTyping, setChatTyping] = useState(false);
  const [chatMood, setChatMood] = useState<RitbotMood>("idle");
  const [fabHovering, setFabHovering] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { from: "bot", text: GREETINGS[0] },
  ]);

  const chatLogRef = useRef<HTMLDivElement>(null);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef(0);

  const brain = useRitbotBrain({
    chatOpen,
    chatTyping,
    baseMood: chatMood,
    fabHovering,
  });

  useEffect(() => {
    chatLogRef.current?.scrollTo({ top: chatLogRef.current.scrollHeight });
  }, [messages, chatTyping]);

  const submitQuestion = (question: string) => {
    const clean = question.trim();
    if (!clean || chatTyping) return;
    playTapSfx();
    setMessages((prev) => [...prev, { from: "user", text: clean }]);
    setChatTyping(true);
    setChatMood("thinking");

    window.setTimeout(() => {
      const reply = askBot(clean);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: reply.text, links: reply.links },
      ]);
      setChatTyping(false);
      setChatMood(reply.tone === "confused" ? "confused" : "success");
      window.setTimeout(() => setChatMood("idle"), 1400);
    }, 450);
  };

  const handleFaceClick = (openOnClick: boolean) => {
    clickCountRef.current += 1;
    window.clearTimeout(clickTimerRef.current);
    clickTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
    }, 2200);

    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      onFoundEgg();
      setChatMood("surprised");
      setChatOpen(false);
      window.setTimeout(() => setChatMood("idle"), 2000);
      return;
    }
    if (openOnClick) {
      playTapSfx();
      setFabHovering(false);
      setChatOpen(true);
      setChatMood("excited");
      window.setTimeout(() => setChatMood("idle"), 900);
    }
  };

  return (
    <>
      {speechBubble && !chatOpen && (
        <div className="ritbot-bubble" role="status">
          {speechBubble.line}
        </div>
      )}

      {chatOpen && (
        <section className="chatbot" role="dialog" aria-label="Chat with Ritbot">
          <header className="chatbot-head">
            <span className="chatbot-id">
              <button
                type="button"
                className="chatbot-face"
                onClick={() => handleFaceClick(false)}
                aria-label="Poke Ritbot"
              >
                <RitbotFace
                  mood={chatTyping ? "typing" : chatMood}
                  size={34}
                />
              </button>
              <b>
                Ritbot
                <small>Portfolio Guide</small>
              </b>
            </span>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close Ritbot"
            >
              ×
            </button>
          </header>

          <div className="chatbot-log" ref={chatLogRef}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-msg ${msg.from}`}>
                <p>{msg.text.replace(/\*\*/g, "")}</p>
                {msg.from === "bot" && msg.links && msg.links.length > 0 && (
                  <div className="chat-action-links">
                    {msg.links.map((lnk) => (
                      <button
                        key={lnk.href}
                        type="button"
                        className="chat-link-btn"
                        onClick={() => {
                          setChatOpen(false);
                          onNavigateLink(lnk.href);
                        }}
                      >
                        {lnk.label}
                      </button>
                    ))}
                  </div>
                )}
                {msg.from === "bot" && idx === messages.length - 1 && (
                  <div className="chat-chips">
                    {FOLLOWUPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => submitQuestion(chip)}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {chatTyping && (
              <div className="chat-msg bot typing" aria-label="Ritbot is typing">
                <p>
                  <i />
                  <i />
                  <i />
                </p>
              </div>
            )}
          </div>

          <form
            className="chatbot-input"
            onSubmit={(e) => {
              e.preventDefault();
              submitQuestion(input);
              setInput("");
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, Finland, CV..."
              aria-label="Ask Ritbot"
            />
            <button type="submit" aria-label="Send message">
              Send
            </button>
          </form>
        </section>
      )}

      {!chatOpen && (
        <button
          type="button"
          className="chatbot-fab"
          onClick={() => handleFaceClick(true)}
          onMouseEnter={() => setFabHovering(true)}
          onMouseLeave={() => setFabHovering(false)}
          aria-label="Ask Ritbot"
        >
          <RitbotFace mood={brain.mood} size={36} />
          <span className="chatbot-fab-label">Ask Ritbot</span>
        </button>
      )}
    </>
  );
}
