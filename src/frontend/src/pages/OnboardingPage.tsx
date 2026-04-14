import { useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useCreateProfile } from "../hooks/useProfile";

// ─── Animated SVG Illustrations ───────────────────────────────────────────────

function DashboardIllustration() {
  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      style={{ animation: "float 3s ease-in-out infinite" }}
    >
      {/* Glow base */}
      <ellipse cx="90" cy="145" rx="60" ry="12" fill="rgba(124,77,255,0.15)" />

      {/* Main glass card */}
      <rect
        x="20"
        y="30"
        width="140"
        height="100"
        rx="16"
        fill="rgba(255,255,255,0.05)"
        stroke="rgba(124,77,255,0.3)"
        strokeWidth="1"
      />

      {/* Header bar */}
      <rect
        x="20"
        y="30"
        width="140"
        height="28"
        rx="16"
        fill="rgba(124,77,255,0.15)"
      />
      <rect x="20" y="44" width="140" height="14" fill="rgba(124,77,255,0.1)" />

      {/* Greeting text lines */}
      <rect
        x="34"
        y="38"
        width="50"
        height="6"
        rx="3"
        fill="rgba(255,255,255,0.7)"
      />
      <rect
        x="34"
        y="48"
        width="30"
        height="4"
        rx="2"
        fill="rgba(124,77,255,0.6)"
      />

      {/* Streak badge */}
      <rect
        x="128"
        y="35"
        width="24"
        height="16"
        rx="8"
        fill="rgba(255,165,0,0.3)"
        stroke="rgba(255,165,0,0.5)"
        strokeWidth="1"
      />
      <text x="134" y="46" fontSize="8" fill="rgba(255,165,0,0.9)">
        🔥
      </text>

      {/* Stat cards row */}
      <rect
        x="28"
        y="68"
        width="35"
        height="30"
        rx="8"
        fill="rgba(0,229,255,0.08)"
        stroke="rgba(0,229,255,0.2)"
        strokeWidth="1"
      />
      <rect
        x="70"
        y="68"
        width="35"
        height="30"
        rx="8"
        fill="rgba(124,77,255,0.08)"
        stroke="rgba(124,77,255,0.2)"
        strokeWidth="1"
      />
      <rect
        x="112"
        y="68"
        width="35"
        height="30"
        rx="8"
        fill="rgba(0,255,178,0.08)"
        stroke="rgba(0,255,178,0.2)"
        strokeWidth="1"
      />

      {/* Stat icons */}
      <text x="38" y="82" fontSize="10">
        💧
      </text>
      <text x="80" y="82" fontSize="10">
        🏋️
      </text>
      <text x="122" y="82" fontSize="10">
        😴
      </text>

      {/* Animated progress bar */}
      <rect
        x="28"
        y="107"
        width="124"
        height="6"
        rx="3"
        fill="rgba(255,255,255,0.06)"
      />
      <rect
        x="28"
        y="107"
        width="80"
        height="6"
        rx="3"
        fill="url(#dashGrad)"
        style={{ animation: "xp-fill 2s ease-out forwards" }}
      />
      <defs>
        <linearGradient id="dashGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="oklch(0.62 0.22 270)" />
          <stop offset="100%" stopColor="oklch(0.68 0.21 188)" />
        </linearGradient>
      </defs>

      {/* Floating XP badge */}
      <g style={{ animation: "float 2.5s ease-in-out 0.5s infinite" }}>
        <rect
          x="68"
          y="15"
          width="44"
          height="18"
          rx="9"
          fill="rgba(124,77,255,0.3)"
          stroke="rgba(124,77,255,0.6)"
          strokeWidth="1"
        />
        <text x="76" y="27" fontSize="8" fill="white" fontWeight="600">
          +5 XP ✨
        </text>
      </g>
    </svg>
  );
}

function AIBrainIllustration() {
  const nodePositions = [
    { cx: 90, cy: 55 },
    { cx: 55, cy: 85 },
    { cx: 125, cy: 85 },
    { cx: 40, cy: 115 },
    { cx: 75, cy: 120 },
    { cx: 110, cy: 118 },
    { cx: 140, cy: 110 },
  ];

  const connections = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
    [1, 2],
    [4, 5],
  ];

  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      style={{ animation: "breathing 3s ease-in-out infinite" }}
    >
      {/* Outer glow ring */}
      <circle
        cx="90"
        cy="90"
        r="72"
        fill="none"
        stroke="rgba(124,77,255,0.12)"
        strokeWidth="1"
        style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
      />
      <circle
        cx="90"
        cy="90"
        r="58"
        fill="none"
        stroke="rgba(0,229,255,0.08)"
        strokeWidth="1"
      />

      {/* Neural connections */}
      {connections.map(([from, to]) => {
        const a = nodePositions[from];
        const b = nodePositions[to];
        const dur = 1.5 + from * 0.15 + to * 0.05;
        return (
          <line
            key={`conn-${from}-${to}`}
            x1={a.cx}
            y1={a.cy}
            x2={b.cx}
            y2={b.cy}
            stroke="rgba(124,77,255,0.25)"
            strokeWidth="1"
            style={{ animation: `pulse-glow ${dur}s ease-in-out infinite` }}
          />
        );
      })}

      {/* Neural nodes */}
      {nodePositions.map((pos, i) => (
        <g
          key={`node-${pos.cx}-${pos.cy}`}
          style={{
            animation: `pulse-glow ${1.8 + i * 0.15}s ease-in-out infinite`,
          }}
        >
          <circle
            cx={pos.cx}
            cy={pos.cy}
            r={i === 0 ? 14 : 8}
            fill={i === 0 ? "rgba(124,77,255,0.3)" : "rgba(0,229,255,0.15)"}
            stroke={i === 0 ? "rgba(124,77,255,0.8)" : "rgba(0,229,255,0.5)"}
            strokeWidth="1.5"
          />
          {i === 0 && (
            <text x="84" y="59" fontSize="12" fill="rgba(200,180,255,0.9)">
              🤖
            </text>
          )}
        </g>
      ))}

      {/* Floating "AI" label */}
      <g style={{ animation: "float 2s ease-in-out infinite" }}>
        <rect
          x="64"
          y="145"
          width="52"
          height="20"
          rx="10"
          fill="rgba(124,77,255,0.25)"
          stroke="rgba(124,77,255,0.5)"
          strokeWidth="1"
        />
        <text x="77" y="158" fontSize="9" fill="white" fontWeight="600">
          Aura AI
        </text>
      </g>

      {/* Pulsing dots */}
      {[0, 1, 2].map((i) => (
        <circle
          key={`dot-${i}`}
          cx={24 + i * 14}
          cy={30}
          r="3"
          fill="rgba(0,229,255,0.6)"
          style={{
            animation: `pulse-glow ${1 + i * 0.3}s ease-in-out infinite`,
          }}
        />
      ))}
    </svg>
  );
}

function GlowUpIllustration() {
  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      style={{ animation: "float 3.5s ease-in-out infinite" }}
    >
      {/* Star burst */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={`ray-${angle}`}
          x1={90}
          y1={90}
          x2={90 + Math.cos((angle * Math.PI) / 180) * 65}
          y2={90 + Math.sin((angle * Math.PI) / 180) * 65}
          stroke={
            angle % 90 === 0 ? "rgba(124,77,255,0.2)" : "rgba(0,229,255,0.15)"
          }
          strokeWidth="1"
          style={{
            animation: `pulse-glow ${2 + angle * 0.005}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Outer ring */}
      <circle
        cx="90"
        cy="90"
        r="55"
        fill="none"
        stroke="rgba(124,77,255,0.15)"
        strokeWidth="1"
        strokeDasharray="4 6"
        style={{ animation: "spin-slow 10s linear infinite" }}
      />

      {/* Central star */}
      <circle
        cx="90"
        cy="90"
        r="32"
        fill="rgba(124,77,255,0.15)"
        stroke="rgba(124,77,255,0.5)"
        strokeWidth="1.5"
        style={{ animation: "breathing 2.5s ease-in-out infinite" }}
      />
      <text x="76" y="97" fontSize="22">
        ✨
      </text>

      {/* Orbiting elements */}
      {[
        { emoji: "💪", offset: 52, startAngle: 0 },
        { emoji: "🌿", offset: 52, startAngle: 120 },
        { emoji: "🎯", offset: 52, startAngle: 240 },
      ].map(({ emoji, offset, startAngle }) => (
        <g
          key={`orbit-${startAngle}`}
          style={{
            animation: `orbit ${5 + startAngle * 0.01}s linear infinite`,
            transformOrigin: "90px 90px",
          }}
        >
          <circle
            cx={90 + offset * Math.cos((startAngle * Math.PI) / 180)}
            cy={90 + offset * Math.sin((startAngle * Math.PI) / 180)}
            r="14"
            fill="rgba(0,229,255,0.1)"
            stroke="rgba(0,229,255,0.3)"
            strokeWidth="1"
          />
          <text
            x={90 + offset * Math.cos((startAngle * Math.PI) / 180) - 6}
            y={90 + offset * Math.sin((startAngle * Math.PI) / 180) + 5}
            fontSize="11"
          >
            {emoji}
          </text>
        </g>
      ))}

      {/* Sparkles */}
      <text
        x="22"
        y="36"
        fontSize="10"
        style={{
          animation: "pulse-glow 1.8s ease-in-out infinite",
          fill: "rgba(200,180,255,0.8)",
        }}
      >
        ✦
      </text>
      <text
        x="148"
        y="50"
        fontSize="7"
        style={{
          animation: "pulse-glow 2.2s ease-in-out 0.5s infinite",
          fill: "rgba(0,229,255,0.8)",
        }}
      >
        ✦
      </text>
      <text
        x="155"
        y="130"
        fontSize="9"
        style={{
          animation: "pulse-glow 1.6s ease-in-out 0.3s infinite",
          fill: "rgba(124,77,255,0.8)",
        }}
      >
        ✦
      </text>
    </svg>
  );
}

// ─── Slide data ────────────────────────────────────────────────────────────────

const SLIDES = [
  {
    id: "track",
    title: "Track Your Life",
    subtitle:
      "Monitor water, sleep, calories, fitness, and wellness — all in one beautiful dashboard.",
    illustration: <DashboardIllustration />,
    accent: "rgba(124,77,255,0.5)",
  },
  {
    id: "ai",
    title: "AI That Understands You",
    subtitle:
      "Get personalized skin, hair, fitness, and nutrition advice powered by your personal AI coach.",
    illustration: <AIBrainIllustration />,
    accent: "rgba(0,229,255,0.5)",
  },
  {
    id: "glowup",
    title: "Glow Up Daily",
    subtitle:
      "Earn XP, unlock premium features, and transform yourself with 5 XP every completed daily task.",
    illustration: <GlowUpIllustration />,
    accent: "rgba(200,100,255,0.5)",
  },
];

// ─── Onboarding Page ───────────────────────────────────────────────────────────

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { mutateAsync: createProfile, isPending } = useCreateProfile();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef<number | null>(null);

  function goToSlide(idx: number) {
    if (isAnimating || idx === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(idx);
    setTimeout(() => setIsAnimating(false), 320);
  }

  function handleNext() {
    if (currentSlide < SLIDES.length - 1) {
      goToSlide(currentSlide + 1);
    }
  }

  function handlePrev() {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1);
    }
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -50) handleNext();
    else if (dx > 50) handlePrev();
  }

  async function handleGetStarted() {
    await createProfile({
      username: `user_${Date.now().toString(36)}`,
      displayName: "Aura User",
      gender: "male",
      ageYears: undefined,
      heightCm: undefined,
      weightKg: undefined,
      goalType: "general",
    });
    navigate({ to: "/home" });
  }

  const slide = SLIDES[currentSlide];

  return (
    <div
      className="min-h-dvh flex flex-col overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #0B0F1A 0%, #0D1128 60%, #0B1530 100%)",
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-ocid="onboarding-page"
    >
      {/* Skip button */}
      <div className="flex justify-end px-5 pt-5">
        <button
          type="button"
          onClick={() => handleGetStarted()}
          className="text-sm font-body px-4 py-2 rounded-2xl transition-all"
          style={{
            color: "rgba(160,167,192,0.7)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          data-ocid="onboarding-skip"
        >
          Skip
        </button>
      </div>

      {/* Slide area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-8">
        {/* Ambient glow for current slide */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 55% 40% at 50% 40%, ${slide.accent.replace("0.5", "0.15")} 0%, transparent 70%)`,
          }}
        />

        {/* Illustration */}
        <div
          className="relative z-10 flex items-center justify-center"
          key={`illustration-${slide.id}`}
          style={{
            animation:
              "onboarding-slide-in 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards",
          }}
        >
          {slide.illustration}
        </div>

        {/* Text content */}
        <div
          key={`text-${slide.id}`}
          className="relative z-10 flex flex-col items-center text-center gap-3 max-w-sm"
          style={{
            animation: "onboarding-fade-up 0.4s ease-out 0.1s both",
          }}
        >
          <h2
            className="text-[1.75rem] font-bold font-display leading-tight"
            style={{
              background:
                "linear-gradient(135deg, #ffffff 0%, rgba(200,180,255,0.9) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {slide.title}
          </h2>
          <p
            className="text-sm font-body leading-relaxed"
            style={{ color: "rgba(160,167,192,0.85)" }}
          >
            {slide.subtitle}
          </p>
        </div>

        {/* Dot indicators */}
        <div className="relative z-10 flex gap-2 items-center">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goToSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="transition-all duration-300"
              style={{
                width: i === currentSlide ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background:
                  i === currentSlide
                    ? "linear-gradient(90deg, oklch(0.62 0.22 270), oklch(0.68 0.21 188))"
                    : "rgba(255,255,255,0.2)",
                boxShadow:
                  i === currentSlide ? "0 0 10px rgba(124,77,255,0.6)" : "none",
              }}
              data-ocid={`dot-${i}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="relative z-10 px-6 pb-10 flex flex-col gap-3 max-w-sm mx-auto w-full">
        {currentSlide < SLIDES.length - 1 ? (
          <>
            <button
              type="button"
              onClick={handleNext}
              className="btn-primary w-full flex items-center justify-center gap-2 font-display font-semibold"
              data-ocid="onboarding-next"
            >
              Continue
              <span style={{ fontSize: "16px" }}>→</span>
            </button>
            {currentSlide > 0 && (
              <button
                type="button"
                onClick={handlePrev}
                className="w-full flex items-center justify-center font-display font-medium text-sm transition-all"
                style={{
                  height: "48px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.05)",
                  color: "rgba(255,255,255,0.6)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                data-ocid="onboarding-back"
              >
                ← Back
              </button>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleGetStarted}
              disabled={isPending}
              className="btn-primary w-full flex items-center justify-center gap-2 font-display font-semibold disabled:opacity-60"
              data-ocid="onboarding-get-started"
            >
              {isPending ? (
                <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <>
                  <span>Start My Journey</span>
                  <span>✨</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              className="w-full flex items-center justify-center font-display font-medium text-sm transition-all"
              style={{
                height: "48px",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.05)",
                color: "rgba(255,255,255,0.6)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              data-ocid="onboarding-back"
            >
              ← Back
            </button>
          </>
        )}
      </div>

      <style>{`
        @keyframes onboarding-slide-in {
          from { opacity: 0; transform: scale(0.88) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes onboarding-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes breathing {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes xp-fill {
          from { width: 0; }
          to { width: 80px; }
        }
      `}</style>
    </div>
  );
}
