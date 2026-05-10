import React, { useState, useEffect } from "react";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";

const STEPS = [
  { label: "Analyzing project scope", delay: 0 },
  { label: "Generating scope of work", delay: 1800 },
  { label: "Writing pricing tiers", delay: 3600 },
  { label: "Finalizing terms & conditions", delay: 5400 },
];

export function AILoading() {
  const [elapsed, setElapsed] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((e) => {
        const next = e + 100;
        if (next >= 7200) { clearInterval(interval); setDone(true); }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    STEPS.forEach((step, i) => {
      const timer = setTimeout(() => {
        setActiveStep(i);
        if (i > 0) setCompletedSteps((prev) => [...prev, i - 1]);
      }, step.delay);
      return () => clearTimeout(timer);
    });
    const finalTimer = setTimeout(() => {
      setCompletedSteps([0, 1, 2, 3]);
      setActiveStep(-1);
    }, 7200);
    return () => clearTimeout(finalTimer);
  }, []);

  const remaining = Math.max(0, 12 - Math.floor(elapsed / 1000));
  const progress = Math.min(100, (elapsed / 7200) * 100);

  return (
    <>
      <style>{`
        @keyframes qk-pulse-ring {
          0%   { transform: scale(1);   opacity: 0.6; }
          50%  { transform: scale(1.18); opacity: 0.15; }
          100% { transform: scale(1);   opacity: 0.6; }
        }
        @keyframes qk-pulse-ring2 {
          0%   { transform: scale(1);   opacity: 0.35; }
          50%  { transform: scale(1.32); opacity: 0.07; }
          100% { transform: scale(1);   opacity: 0.35; }
        }
        @keyframes qk-logo-breathe {
          0%, 100% { transform: scale(1);   box-shadow: 0 8px 32px rgba(15,115,247,0.30); }
          50%       { transform: scale(1.05); box-shadow: 0 12px 40px rgba(15,115,247,0.50); }
        }
        @keyframes qk-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes qk-fadeslide {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes qk-shimmer {
          0%   { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        @keyframes qk-bounce-dot {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40%            { transform: translateY(-5px); opacity: 1; }
        }
        .qk-pulse-ring  { animation: qk-pulse-ring  2.2s ease-in-out infinite; }
        .qk-pulse-ring2 { animation: qk-pulse-ring2 2.2s ease-in-out infinite 0.4s; }
        .qk-logo-breathe { animation: qk-logo-breathe 2.2s ease-in-out infinite; }
        .qk-spin        { animation: qk-spin 1s linear infinite; }
        .qk-fadeslide   { animation: qk-fadeslide 0.5s ease both; }
        .qk-shimmer {
          background: linear-gradient(90deg, #E8F2FF 25%, #c8deff 50%, #E8F2FF 75%);
          background-size: 800px 100%;
          animation: qk-shimmer 1.6s linear infinite;
        }
        .qk-dot1 { animation: qk-bounce-dot 1.4s ease-in-out infinite 0s; }
        .qk-dot2 { animation: qk-bounce-dot 1.4s ease-in-out infinite 0.2s; }
        .qk-dot3 { animation: qk-bounce-dot 1.4s ease-in-out infinite 0.4s; }
      `}</style>

      <div
        className="mx-auto w-[390px] min-h-screen flex flex-col items-center justify-center font-['DM_Sans'] text-[#111827] relative overflow-hidden"
        style={{ background: "#F4F6FA" }}
      >
        {/* Soft background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[480px] h-[480px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #0F73F7 0%, transparent 70%)", top: "-120px" }} />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #4DA8FF 0%, transparent 70%)", bottom: "-80px" }} />

        <div className="relative flex flex-col items-center px-8 w-full">

          {/* Logo with pulse rings */}
          <div className="relative flex items-center justify-center mb-8">
            <div className="qk-pulse-ring2 absolute w-[120px] h-[120px] rounded-full"
              style={{ background: "rgba(15,115,247,0.08)" }} />
            <div className="qk-pulse-ring absolute w-[96px] h-[96px] rounded-full"
              style={{ background: "rgba(15,115,247,0.12)" }} />
            <div className="qk-logo-breathe relative w-[68px] h-[68px] rounded-[20px] bg-[#0F73F7] flex items-center justify-center z-10">
              <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                <rect x="6" y="8" width="22" height="3" rx="1.5" fill="white" opacity="0.9"/>
                <rect x="6" y="14" width="16" height="3" rx="1.5" fill="white" opacity="0.75"/>
                <rect x="6" y="20" width="19" height="3" rx="1.5" fill="white" opacity="0.75"/>
                <circle cx="26" cy="26" r="6" fill="white" opacity="0.95"/>
                <path d="M23 26l2 2 4-4" stroke="#0F73F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-[22px] font-bold text-[#111827] mb-2 text-center">
            Crafting your proposal
            <span className="inline-flex ml-1 gap-[3px] items-end mb-0.5">
              <span className="qk-dot1 inline-block w-1.5 h-1.5 rounded-full bg-[#0F73F7]" />
              <span className="qk-dot2 inline-block w-1.5 h-1.5 rounded-full bg-[#0F73F7]" />
              <span className="qk-dot3 inline-block w-1.5 h-1.5 rounded-full bg-[#0F73F7]" />
            </span>
          </h1>
          <p className="text-sm text-[#6B7280] text-center mb-8">
            Claude is analysing your brief and generating a professional proposal
          </p>

          {/* Progress bar */}
          <div className="w-full bg-[#E5E7EB] rounded-full h-1.5 mb-8 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0F73F7] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Checklist steps */}
          <div className="w-full flex flex-col gap-3 mb-8">
            {STEPS.map((step, i) => {
              const isComplete = completedSteps.includes(i);
              const isCurrent = activeStep === i && !isComplete;
              const isPending = !isComplete && !isCurrent;

              return (
                <div
                  key={i}
                  className={`flex items-center gap-4 p-4 rounded-[14px] border transition-all duration-300 qk-fadeslide ${
                    isComplete
                      ? "bg-white border-[#10B981]/20 shadow-[0_2px_8px_rgba(16,185,129,0.08)]"
                      : isCurrent
                      ? "bg-white border-[#0F73F7]/20 shadow-[0_2px_12px_rgba(15,115,247,0.10)]"
                      : "bg-white/50 border-[#E5E7EB]"
                  }`}
                  style={{ animationDelay: `${step.delay}ms` }}
                >
                  <div className="shrink-0">
                    {isComplete ? (
                      <CheckCircle2 size={22} className="text-[#10B981]" style={{ fill: "rgba(16,185,129,0.1)" }} />
                    ) : isCurrent ? (
                      <Loader2 size={22} className="text-[#0F73F7] qk-spin" />
                    ) : (
                      <Circle size={22} className="text-[#E5E7EB]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span
                      className={`text-sm font-semibold ${
                        isComplete
                          ? "text-[#10B981]"
                          : isCurrent
                          ? "text-[#0F73F7]"
                          : "text-[#9CA3AF]"
                      }`}
                    >
                      {step.label}
                    </span>
                    {isCurrent && (
                      <div className="mt-1.5 h-1 rounded-full overflow-hidden qk-shimmer" />
                    )}
                  </div>
                  {isComplete && (
                    <span className="text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-full shrink-0">
                      Done
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Timer */}
          <div className="flex items-center gap-2.5 text-sm text-[#6B7280]">
            {!done ? (
              <>
                <div className="w-1.5 h-1.5 rounded-full bg-[#0F73F7] qk-dot1" />
                <span>
                  About{" "}
                  <span className="font-['DM_Mono'] font-semibold text-[#111827]">
                    ~{remaining}s
                  </span>{" "}
                  remaining
                </span>
              </>
            ) : (
              <span className="text-[#10B981] font-semibold">Your proposal is ready!</span>
            )}
          </div>

          {/* Powered by strip */}
          <div className="mt-10 flex items-center gap-1.5 text-xs text-[#9CA3AF]">
            <span>AI powered by</span>
            <span className="font-semibold text-[#111827]">Claude</span>
            <span className="text-[#E5E7EB]">·</span>
            <span>Built on</span>
            <span className="font-bold text-[#0F73F7]">QuoteKit</span>
          </div>
        </div>
      </div>
    </>
  );
}
