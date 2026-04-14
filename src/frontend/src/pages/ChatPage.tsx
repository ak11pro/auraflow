import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Mic,
  MicOff,
  RefreshCw,
  Send,
  ThumbsUp,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AuraMascot } from "../components/AuraMascot";
import { BottomNav } from "../components/BottomNav";
import { chatApi } from "../lib/api";
import type { ChatMessage } from "../types";

// ─── Constants ────────────────────────────────────────────────────────────────

const ROOM_ID = "global_aura_ai";
const FREE_DAILY_LIMIT = 3;

// ─── AI response pool (simulated, deterministic enough for MVP) ───────────────

const AI_RESPONSES: Record<string, string[]> = {
  stress: [
    "I hear you. Take 3 slow breaths right now. 🌊 Let the tension soften with each exhale. You've got this.",
    "That's a heavy feeling. Pause for 60 seconds, close your eyes, and breathe. You're stronger than you know. ✨",
  ],
  anxious: [
    "Anxiety is just your mind trying to protect you. Ground yourself: name 5 things you can see right now. You're safe. 🧘",
    "Try box breathing — 4 in, 4 hold, 4 out, 4 rest. Repeat 3× and feel the shift. You're going to be okay. 💫",
  ],
  sad: [
    "That's okay. Rest for a moment. \"I am healing and growing stronger every day.\" ✨ I'm here with you.",
    "Sadness is valid. Let it pass like a cloud. Even the darkest nights end. Tomorrow holds light. 🌅",
  ],
  happy: [
    "Love that energy 😊 Keep it flowing. You're building something beautiful — one day at a time.",
    "That's your power! Positive energy compounds. Ride this wave and set your best intention for today. 🔥",
  ],
  focus: [
    "Let's reset. Close your eyes for 1 minute. Try deep breathing for clarity. Focus flows when you stop chasing it. 🎯",
    "Drink water, stand up, stretch for 30 seconds. Then return. Your brain will thank you. 💧",
  ],
  tired: [
    "Your body is asking for rest — honor that. Even 20 minutes of rest recharges your system fully. 😴",
    "Fatigue is a signal, not weakness. 3 slow breaths, a sip of water, and one small step forward. That's enough. 💙",
  ],
  default: [
    "I hear you. Take 3 slow breaths. 🌊 You've got this.",
    "That's okay. Rest for a moment. You are healing and growing stronger. ✨",
    "Let's reset. Close your eyes for 1 minute. You're doing better than you think.",
    "Love that energy 😊 Keep it flowing. You're building something beautiful.",
    "Even 2 minutes today makes a difference. Keep your streak going 🔥",
    "You are capable of far more than your mind allows. One step at a time 💪",
    "Take 3 slow breaths. Feel the calm returning. You are exactly where you need to be 🧘",
    "Welcome back. Let's keep your streak going 🔥 Even showing up counts.",
  ],
};

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  let pool = AI_RESPONSES.default;
  if (/stress|overwhelm|too much/.test(lower)) pool = AI_RESPONSES.stress;
  else if (/anxious|anxiety|panic|worry/.test(lower))
    pool = AI_RESPONSES.anxious;
  else if (/sad|depress|cry|down|low/.test(lower)) pool = AI_RESPONSES.sad;
  else if (/happy|great|amazing|good|excit/.test(lower))
    pool = AI_RESPONSES.happy;
  else if (/focus|concentrat|distract/.test(lower)) pool = AI_RESPONSES.focus;
  else if (/tired|exhaust|sleep|energy/.test(lower)) pool = AI_RESPONSES.tired;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ─── Speech recognition typing ───────────────────────────────────────────────

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}
interface SpeechRecognitionResultList {
  [index: number]: SpeechRecognitionResult;
  length: number;
}
interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}
interface SpeechRecognitionAlternative {
  transcript: string;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function MessageBubble({
  msg,
  onHelpful,
  onRetry,
}: {
  msg: ChatMessage;
  onHelpful?: () => void;
  onRetry?: () => void;
}) {
  const time = new Date(msg.timestamp).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex gap-2 max-w-[85%]",
        msg.isAI ? "self-start" : "self-end flex-row-reverse",
      )}
    >
      {msg.isAI && (
        <div className="w-7 h-7 rounded-full flex-shrink-0 overflow-hidden mt-auto">
          <AuraMascot size={28} animate={false} />
        </div>
      )}
      <div className="flex flex-col gap-1">
        <div
          className="px-4 py-3 text-sm font-body"
          style={
            msg.isAI
              ? {
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(0,229,255,0.18)",
                  borderRadius: "20px 20px 20px 4px",
                  color: "rgba(255,255,255,0.92)",
                  boxShadow: "0 0 16px rgba(0,229,255,0.08)",
                }
              : {
                  background:
                    "linear-gradient(135deg, #7C4DFF, oklch(0.68 0.21 188))",
                  borderRadius: "20px 20px 4px 20px",
                  color: "white",
                  boxShadow: "0 0 16px rgba(124,77,255,0.3)",
                }
          }
        >
          {msg.text}
        </div>
        <p
          className={cn(
            "text-xs text-muted-foreground px-1",
            msg.isAI ? "text-left" : "text-right",
          )}
        >
          {time}
        </p>
        {/* AI action buttons */}
        {msg.isAI && onHelpful && onRetry && (
          <div className="flex gap-2 px-1">
            <button
              type="button"
              onClick={onHelpful}
              className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-body transition-smooth"
              style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.2)",
                color: "#4ade80",
              }}
              data-ocid="msg-helpful-btn"
            >
              <ThumbsUp className="w-3 h-3" /> Helpful
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-body transition-smooth"
              style={{
                background: "rgba(124,77,255,0.1)",
                border: "1px solid rgba(124,77,255,0.2)",
                color: "#a78bfa",
              }}
              data-ocid="msg-retry-btn"
            >
              <RefreshCw className="w-3 h-3" /> Another
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="self-start flex gap-2 items-center"
    >
      <div className="w-7 h-7 rounded-full flex-shrink-0 overflow-hidden">
        <AuraMascot size={28} animate={false} />
      </div>
      <div
        className="px-4 py-3 rounded-2xl flex gap-1.5 items-center"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(0,229,255,0.15)",
          borderRadius: "20px 20px 20px 4px",
        }}
      >
        {[0, 0.18, 0.36].map((delay) => (
          <motion.div
            key={`typing-dot-${delay}`}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "oklch(0.68 0.21 188)" }}
            animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 0.7,
              repeat: Number.POSITIVE_INFINITY,
              delay,
            }}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1 font-body">
          Aura AI is thinking…
        </span>
      </div>
    </motion.div>
  );
}

const WAVE_HEIGHTS = [0.3, 0.6, 1, 0.7, 0.4, 0.8, 0.5];

function VoiceWave({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-end gap-0.5 h-5">
      {WAVE_HEIGHTS.map((h) => (
        <motion.div
          key={`wave-bar-${h}`}
          className="w-0.5 rounded-full"
          style={{ background: "#7C4DFF" }}
          animate={{ height: [`${h * 100}%`, "20%", `${h * 100}%`] }}
          transition={{
            duration: 0.5 + h * 0.4,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      ))}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function ChatPage() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const stored = chatApi.getMessages(ROOM_ID);
    return stored.length > 0
      ? stored
      : [
          {
            id: "welcome",
            senderId: "aura_ai",
            senderName: "Aura AI",
            text: "Hi, I'm Aura 👋 I'll help you stay calm and focused. How are you feeling today?",
            timestamp: new Date().toISOString(),
            isAI: true,
          },
        ];
  });

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [lastUserText, setLastUserText] = useState("");
  const [helpfulMsgId, setHelpfulMsgId] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<EventTarget | null>(null);

  // Daily limit check
  const todayKey = `chat_daily_${new Date().toISOString().split("T")[0]}`;
  const [dailyCount, setDailyCount] = useState<number>(() => {
    return Number.parseInt(localStorage.getItem(todayKey) ?? "0", 10);
  });
  const isLimitReached = dailyCount >= FREE_DAILY_LIMIT;

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isTyping]);

  const speakResponse = useCallback(
    (text: string) => {
      if (!voiceEnabled || !("speechSynthesis" in window)) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      const voices = speechSynthesis.getVoices();
      const calm = voices.find(
        (v) =>
          v.name.toLowerCase().includes("female") ||
          v.name.toLowerCase().includes("samantha") ||
          v.lang === "en-US",
      );
      if (calm) utterance.voice = calm;
      speechSynthesis.speak(utterance);
    },
    [voiceEnabled],
  );

  const sendMessage = useCallback(
    (textOverride?: string) => {
      const text = (textOverride ?? input).trim();
      if (!text || isLimitReached) return;

      const userMsg: ChatMessage = {
        id: `msg_${Date.now()}`,
        senderId: "user",
        senderName: "You",
        text,
        timestamp: new Date().toISOString(),
        isAI: false,
      };
      setMessages((prev) => [...prev, userMsg]);
      chatApi.saveMessage(ROOM_ID, userMsg);
      setInput("");
      setLastUserText(text);
      setIsTyping(true);

      const newCount = dailyCount + 1;
      setDailyCount(newCount);
      localStorage.setItem(todayKey, String(newCount));

      setTimeout(
        () => {
          const aiText = getAIResponse(text);
          const aiMsg: ChatMessage = {
            id: `ai_${Date.now()}`,
            senderId: "aura_ai",
            senderName: "Aura AI",
            text: aiText,
            timestamp: new Date().toISOString(),
            isAI: true,
          };
          setMessages((prev) => [...prev, aiMsg]);
          chatApi.saveMessage(ROOM_ID, aiMsg);
          setIsTyping(false);
          speakResponse(aiText);
        },
        1200 + Math.random() * 800,
      );
    },
    [input, isLimitReached, dailyCount, todayKey, speakResponse],
  );

  const retryResponse = useCallback(() => {
    if (!lastUserText) return;
    setMessages((prev) =>
      prev.filter((m) => m.id !== prev[prev.length - 1]?.id || !m.isAI),
    );
    setIsTyping(true);
    setTimeout(
      () => {
        const aiText = getAIResponse(lastUserText);
        const aiMsg: ChatMessage = {
          id: `ai_retry_${Date.now()}`,
          senderId: "aura_ai",
          senderName: "Aura AI",
          text: aiText,
          timestamp: new Date().toISOString(),
          isAI: true,
        };
        setMessages((prev) => [...prev, aiMsg]);
        chatApi.saveMessage(ROOM_ID, aiMsg);
        setIsTyping(false);
        speakResponse(aiText);
      },
      800 + Math.random() * 400,
    );
  }, [lastUserText, speakResponse]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Voice input via Web Speech API
  const toggleListening = useCallback(() => {
    if (
      !("webkitSpeechRecognition" in window || "SpeechRecognition" in window)
    ) {
      return;
    }

    if (isListening) {
      (recognitionRef.current as { stop: () => void } | null)?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor =
      (
        window as unknown as {
          SpeechRecognition?: new () => EventTarget;
          webkitSpeechRecognition?: new () => EventTarget;
        }
      ).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => EventTarget })
        .webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognitionRef.current = recognition;

    const r = recognition as unknown as {
      lang: string;
      continuous: boolean;
      interimResults: boolean;
      onresult: ((e: SpeechRecognitionEvent) => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
    };

    r.lang = "en-US";
    r.continuous = false;
    r.interimResults = false;

    r.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
      setTimeout(() => sendMessage(transcript), 200);
    };

    r.onend = () => setIsListening(false);
    r.start();
    setIsListening(true);
  }, [isListening, sendMessage]);

  // Find the last AI message id
  const lastAiMsgId = [...messages].reverse().find((m) => m.isAI)?.id;

  return (
    <div
      className="flex flex-col h-dvh"
      style={{
        background: "linear-gradient(180deg, #0B0F1A 0%, #0D1128 100%)",
      }}
      data-ocid="chat-page"
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 pt-4 pb-4 flex-shrink-0"
        style={{
          borderBottom: "1px solid rgba(124,77,255,0.18)",
          background: "rgba(11,15,26,0.92)",
          backdropFilter: "blur(12px)",
        }}
      >
        <button
          type="button"
          onClick={() => navigate({ to: "/home" })}
          className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground flex-shrink-0"
          style={{ background: "rgba(255,255,255,0.06)" }}
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <AuraMascot size={36} animate className="flex-shrink-0" />

        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold font-display text-foreground">
            Aura AI
          </p>
          <div className="flex items-center gap-1.5">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-green-400"
              animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
            <p className="text-xs text-muted-foreground">Online • Calm Mode</p>
          </div>
        </div>

        {/* Voice toggle */}
        <button
          type="button"
          onClick={() => setVoiceEnabled((v) => !v)}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-smooth flex-shrink-0"
          style={
            voiceEnabled
              ? {
                  background: "rgba(0,229,255,0.15)",
                  border: "1px solid rgba(0,229,255,0.3)",
                }
              : { background: "rgba(255,255,255,0.06)" }
          }
          aria-label={voiceEnabled ? "Disable voice" : "Enable voice"}
          data-ocid="voice-toggle-btn"
        >
          {voiceEnabled ? (
            <Volume2 className="w-4 h-4 text-accent" />
          ) : (
            <VolumeX className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Daily limit banner */}
      {isLimitReached && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex items-center justify-between px-4 py-2.5 flex-shrink-0"
          style={{
            background: "rgba(124,77,255,0.12)",
            borderBottom: "1px solid rgba(124,77,255,0.2)",
          }}
        >
          <p className="text-xs text-primary font-body">
            Free tier: 3 messages/day used ✨
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/premium" })}
            className="text-xs font-semibold font-display px-3 py-1 rounded-full transition-smooth"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
              color: "white",
            }}
            data-ocid="upgrade-limit-btn"
          >
            Upgrade
          </button>
        </motion.div>
      )}

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 scrollbar-none"
        data-ocid="chat-messages"
      >
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            msg={msg}
            onHelpful={
              msg.isAI && msg.id === lastAiMsgId
                ? () => setHelpfulMsgId(msg.id)
                : undefined
            }
            onRetry={
              msg.isAI && msg.id === lastAiMsgId ? retryResponse : undefined
            }
          />
        ))}

        {helpfulMsgId && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="self-start ml-9"
          >
            <span
              className="text-xs px-3 py-1 rounded-full font-body"
              style={{
                background: "rgba(34,197,94,0.12)",
                color: "#4ade80",
                border: "1px solid rgba(34,197,94,0.2)",
              }}
            >
              ✓ Glad that helped!
            </span>
          </motion.div>
        )}

        <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div
        className="flex-shrink-0 flex items-center gap-2 px-4 py-3 pb-safe"
        style={{
          borderTop: "1px solid rgba(124,77,255,0.18)",
          background: "rgba(11,15,26,0.92)",
          backdropFilter: "blur(12px)",
        }}
        data-ocid="chat-input-area"
      >
        {/* Mic button */}
        <div className="relative flex-shrink-0">
          <button
            type="button"
            onClick={toggleListening}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-smooth",
              isListening && "animate-pulse-glow",
            )}
            style={
              isListening
                ? {
                    background: "rgba(124,77,255,0.3)",
                    border: "1px solid rgba(124,77,255,0.6)",
                  }
                : {
                    background: "rgba(124,77,255,0.15)",
                    border: "1px solid rgba(124,77,255,0.25)",
                  }
            }
            aria-label={isListening ? "Stop listening" : "Start voice input"}
            data-ocid="voice-input-btn"
          >
            {isListening ? (
              <MicOff className="w-4 h-4 text-primary" />
            ) : (
              <Mic className="w-4 h-4 text-primary" />
            )}
          </button>
          <VoiceWave active={isListening} />
        </div>

        {/* Text input */}
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            isLimitReached ? "Upgrade for unlimited chat..." : "Talk to Aura..."
          }
          disabled={isLimitReached}
          className="flex-1 px-4 py-2.5 rounded-2xl text-sm text-foreground font-body outline-none disabled:opacity-50"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(124,77,255,0.2)",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "rgba(124,77,255,0.5)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "rgba(124,77,255,0.2)";
          }}
          aria-label="Message Aura AI"
          data-ocid="chat-input"
        />

        {/* Send button */}
        <motion.button
          type="button"
          onClick={() => sendMessage()}
          disabled={!input.trim() || isLimitReached}
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))",
            boxShadow: input.trim()
              ? "0 0 16px oklch(0.62 0.22 270 / 0.4)"
              : "none",
          }}
          whileTap={{ scale: 0.9 }}
          aria-label="Send message"
          data-ocid="send-btn"
        >
          <Send className="w-4 h-4 text-white" />
        </motion.button>
      </div>

      <BottomNav />
    </div>
  );
}
