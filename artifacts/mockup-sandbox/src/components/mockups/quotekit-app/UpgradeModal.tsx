import React, { useState } from "react";
import { X, CheckCircle2, Zap, Building2, ArrowRight, Star, Users, BarChart3, Infinity } from "lucide-react";

const PLANS = [
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    period: "/mo",
    badge: null,
    accent: "#0F73F7",
    accentTint: "#E8F2FF",
    icon: Zap,
    tagline: "For freelancers ready to scale",
    features: [
      "Unlimited proposals",
      "Remove QuoteKit watermark",
      "Custom branding & logo",
      "E-signature collection",
      "Auto invoice generation",
      "Priority email support",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: "$79",
    period: "/mo",
    badge: "Most Popular",
    accent: "#111827",
    accentTint: "#F4F6FA",
    icon: Building2,
    tagline: "For agencies & teams",
    features: [
      "Everything in Pro",
      "Team seats (up to 10)",
      "Pipeline analytics",
      "Client portal",
      "Custom domain",
      "Dedicated account manager",
    ],
  },
];

export function UpgradeModal() {
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  const annualDiscount = { pro: "$19", business: "$59" };

  return (
    <>
      <style>{`
        @keyframes um-slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes um-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes um-badge-pop {
          0%   { transform: scale(0.7); opacity: 0; }
          60%  { transform: scale(1.12); }
          100% { transform: scale(1); opacity: 1; }
        }
        .um-overlay   { animation: um-fade-in  0.25s ease both; }
        .um-sheet     { animation: um-slide-up 0.35s cubic-bezier(0.34,1.56,0.64,1) both; }
        .um-badge-pop { animation: um-badge-pop 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.3s both; }
      `}</style>

      <div className="mx-auto w-[390px] min-h-screen font-['DM_Sans'] relative overflow-hidden" style={{ background: "#F4F6FA" }}>

        {/* Blurred background — simulated app content */}
        <div className="absolute inset-0 select-none pointer-events-none">
          <div className="bg-white border-b border-[#E5E7EB] px-5 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#0F73F7] flex items-center justify-center text-white font-bold text-xs">JD</div>
              <div className="h-3 w-28 bg-[#E5E7EB] rounded-full" />
            </div>
            <div className="h-3 w-10 bg-[#E5E7EB] rounded-full" />
          </div>
          <div className="px-5 pt-5 flex flex-col gap-3 opacity-30">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-[16px] p-4 border border-[#E5E7EB]">
                <div className="h-3 w-3/4 bg-[#E5E7EB] rounded-full mb-3" />
                <div className="h-2.5 w-1/2 bg-[#F4F6FA] rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Overlay */}
        <div className="um-overlay absolute inset-0 bg-black/40 backdrop-blur-[3px]" />

        {/* Modal sheet */}
        <div className="um-sheet absolute bottom-0 left-0 right-0 bg-white rounded-t-[28px] shadow-[0_-8px_40px_rgba(0,0,0,0.18)] overflow-hidden">

          {/* Handle */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 rounded-full bg-[#E5E7EB]" />
          </div>

          {/* Close button */}
          <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F4F6FA] flex items-center justify-center text-[#6B7280]">
            <X size={16} />
          </button>

          <div className="px-5 pt-2 pb-6">

            {/* Limit reached banner */}
            <div className="um-badge-pop flex items-center gap-3 bg-[#FEF3C7] border border-[#F59E0B]/20 rounded-[14px] px-4 py-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-[#F59E0B] flex items-center justify-center shrink-0">
                <Infinity size={16} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-sm text-[#92400E]">You've hit your free limit</p>
                <p className="text-xs text-[#B45309]">3 / 3 proposals used this month</p>
              </div>
            </div>

            {/* Headline */}
            <h2 className="font-bold text-[22px] text-[#111827] leading-tight mb-1">
              Go Pro to keep<br />closing deals.
            </h2>
            <p className="text-sm text-[#6B7280] mb-5">
              Unlimited proposals, custom branding, e-signatures — everything you need to look professional and win more clients.
            </p>

            {/* Billing toggle */}
            <div className="flex items-center bg-[#F4F6FA] rounded-[10px] p-1 mb-5 relative">
              <button
                onClick={() => setBilling("monthly")}
                className={`flex-1 py-2 rounded-[8px] text-sm font-semibold transition-all ${
                  billing === "monthly" ? "bg-white text-[#111827] shadow-sm" : "text-[#6B7280]"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling("annual")}
                className={`flex-1 py-2 rounded-[8px] text-sm font-semibold transition-all ${
                  billing === "annual" ? "bg-white text-[#111827] shadow-sm" : "text-[#6B7280]"
                }`}
              >
                Annual
              </button>
              {billing === "annual" && (
                <span className="absolute -top-2.5 right-2 bg-[#10B981] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  SAVE 35%
                </span>
              )}
            </div>

            {/* Plan cards */}
            <div className="flex flex-col gap-3 mb-5">
              {PLANS.map((plan) => {
                const Icon = plan.icon;
                const isSelected = selectedPlan === plan.id;
                const displayPrice = billing === "annual"
                  ? annualDiscount[plan.id as keyof typeof annualDiscount]
                  : plan.price;

                return (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full text-left rounded-[16px] border-2 p-4 transition-all ${
                      isSelected
                        ? plan.id === "pro"
                          ? "border-[#0F73F7] bg-[#E8F2FF]/40 shadow-[0_4px_20px_rgba(15,115,247,0.12)]"
                          : "border-[#111827] bg-[#111827] shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
                        : "border-[#E5E7EB] bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-[10px] flex items-center justify-center ${
                          isSelected && plan.id === "business" ? "bg-white/10" : ""
                        }`} style={{ background: isSelected && plan.id === "business" ? undefined : plan.accentTint }}>
                          <Icon size={17} style={{ color: isSelected && plan.id === "business" ? "white" : plan.accent }} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`font-bold text-[15px] ${isSelected && plan.id === "business" ? "text-white" : "text-[#111827]"}`}>
                              {plan.name}
                            </span>
                            {plan.badge && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#0F73F7] text-white">
                                {plan.badge}
                              </span>
                            )}
                          </div>
                          <p className={`text-[11px] ${isSelected && plan.id === "business" ? "text-white/60" : "text-[#6B7280]"}`}>
                            {plan.tagline}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className={`font-['DM_Mono'] font-bold text-xl ${isSelected && plan.id === "business" ? "text-white" : "text-[#111827]"}`}>
                          {displayPrice}
                        </span>
                        <span className={`text-xs ${isSelected && plan.id === "business" ? "text-white/60" : "text-[#6B7280]"}`}>/mo</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                      {plan.features.map((f) => (
                        <div key={f} className="flex items-start gap-1.5">
                          <CheckCircle2 size={13} className={`mt-0.5 shrink-0 ${
                            isSelected && plan.id === "business" ? "text-white/70" : "text-[#10B981]"
                          }`} />
                          <span className={`text-[11px] leading-tight ${
                            isSelected && plan.id === "business" ? "text-white/80" : "text-[#6B7280]"
                          }`}>{f}</span>
                        </div>
                      ))}
                    </div>

                    <div className={`mt-3 pt-3 border-t flex items-center gap-1 ${
                      isSelected && plan.id === "business" ? "border-white/10" : "border-[#E5E7EB]"
                    }`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? plan.id === "pro" ? "border-[#0F73F7] bg-[#0F73F7]" : "border-white bg-white"
                          : "border-[#E5E7EB]"
                      }`}>
                        {isSelected && <div className={`w-1.5 h-1.5 rounded-full ${plan.id === "pro" ? "bg-white" : "bg-[#111827]"}`} />}
                      </div>
                      <span className={`text-[11px] font-semibold ${
                        isSelected && plan.id === "business" ? "text-white/70" : "text-[#6B7280]"
                      }`}>Selected</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Social proof row */}
            <div className="flex items-center gap-3 mb-5 px-1">
              <div className="flex -space-x-2">
                {["#0F73F7", "#10B981", "#F59E0B", "#8B5CF6"].map((c, i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white" style={{ background: c }}>
                    {["JD", "MK", "AL", "+"][i]}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map((s) => <Star key={s} size={11} className="text-[#F59E0B] fill-[#F59E0B]" />)}
              </div>
              <span className="text-[11px] text-[#6B7280]">Loved by <span className="font-semibold text-[#111827]">4,200+</span> freelancers</span>
            </div>

            {/* CTA */}
            <button className="w-full py-4 rounded-[14px] font-bold text-[16px] flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(15,115,247,0.30)] active:scale-[0.98] transition-all"
              style={{ background: selectedPlan === "pro" ? "#0F73F7" : "#111827", color: "white" }}>
              {selectedPlan === "pro" ? (
                <>Start Pro — {billing === "annual" ? "$19" : "$29"}/mo <ArrowRight size={18} /></>
              ) : (
                <>Start Business — {billing === "annual" ? "$59" : "$79"}/mo <ArrowRight size={18} /></>
              )}
            </button>

            <p className="text-[11px] text-[#9CA3AF] text-center mt-3">
              Cancel anytime · No hidden fees · Instant access
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
