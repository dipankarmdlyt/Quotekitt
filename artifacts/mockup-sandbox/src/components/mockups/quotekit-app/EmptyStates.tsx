import React, { useState } from "react";
import {
  FileText, Users, Receipt, Plus, ArrowRight,
  Home, Building2, User, Zap
} from "lucide-react";

/* ─── Shared bottom nav ──────────────────────────────────────────── */
function BottomNav({ active }: { active: "proposals" | "clients" | "invoices" }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-[80px] bg-white border-t border-[#E5E7EB] flex items-center justify-around px-2 z-50 rounded-t-[20px] shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <button className="flex flex-col items-center gap-1 w-16 text-[#6B7280]">
        <Home size={22} strokeWidth={2} />
        <span className="text-[10px] font-semibold">Home</span>
      </button>
      <button className={`flex flex-col items-center gap-1 w-16 ${active === "proposals" ? "text-[#0F73F7]" : "text-[#6B7280]"}`}>
        <FileText size={22} strokeWidth={active === "proposals" ? 2.5 : 2} />
        <span className="text-[10px] font-semibold">Proposals</span>
      </button>
      <div className="relative w-14 h-14 flex-shrink-0 flex justify-center">
        <button className="absolute -top-6 w-[56px] h-[56px] bg-[#0F73F7] rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(15,115,247,0.3)] text-white">
          <Plus size={26} strokeWidth={2.5} />
        </button>
      </div>
      <button className={`flex flex-col items-center gap-1 w-16 ${active === "clients" ? "text-[#0F73F7]" : "text-[#6B7280]"}`}>
        <Users size={22} strokeWidth={active === "clients" ? 2.5 : 2} />
        <span className="text-[10px] font-semibold">Clients</span>
      </button>
      <button className="flex flex-col items-center gap-1 w-16 text-[#6B7280]">
        <User size={22} strokeWidth={2} />
        <span className="text-[10px] font-semibold">Profile</span>
      </button>
    </div>
  );
}

/* ─── SVG illustrations ──────────────────────────────────────────── */
function ProposalIllustration() {
  return (
    <svg width="180" height="160" viewBox="0 0 180 160" fill="none">
      {/* Shadow */}
      <ellipse cx="90" cy="148" rx="54" ry="8" fill="#E5E7EB" />
      {/* Back doc */}
      <rect x="56" y="24" width="80" height="104" rx="10" fill="#E8F2FF" />
      <rect x="64" y="34" width="48" height="4" rx="2" fill="#4DA8FF" opacity="0.5" />
      <rect x="64" y="44" width="36" height="3" rx="1.5" fill="#4DA8FF" opacity="0.3" />
      <rect x="64" y="52" width="42" height="3" rx="1.5" fill="#4DA8FF" opacity="0.3" />
      {/* Front doc */}
      <rect x="36" y="32" width="84" height="108" rx="10" fill="white" stroke="#E5E7EB" strokeWidth="1.5" />
      {/* Lines */}
      <rect x="48" y="48" width="52" height="4" rx="2" fill="#0F73F7" opacity="0.9" />
      <rect x="48" y="58" width="44" height="3" rx="1.5" fill="#E5E7EB" />
      <rect x="48" y="66" width="38" height="3" rx="1.5" fill="#E5E7EB" />
      <rect x="48" y="74" width="48" height="3" rx="1.5" fill="#E5E7EB" />
      <rect x="48" y="86" width="20" height="3" rx="1.5" fill="#E5E7EB" />
      <rect x="48" y="94" width="32" height="3" rx="1.5" fill="#E5E7EB" />
      {/* Price tag */}
      <rect x="48" y="106" width="56" height="20" rx="8" fill="#E8F2FF" />
      <rect x="56" y="113" width="28" height="6" rx="3" fill="#0F73F7" opacity="0.6" />
      {/* Sparkle */}
      <circle cx="128" cy="38" r="10" fill="#E8F2FF" />
      <path d="M128 32v12M122 38h12M124 34l8 8M132 34l-8 8" stroke="#0F73F7" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ClientIllustration() {
  return (
    <svg width="180" height="160" viewBox="0 0 180 160" fill="none">
      <ellipse cx="90" cy="148" rx="54" ry="8" fill="#E5E7EB" />
      {/* Card bg */}
      <rect x="28" y="42" width="124" height="90" rx="14" fill="white" stroke="#E5E7EB" strokeWidth="1.5" />
      {/* Avatar circles */}
      <circle cx="65" cy="72" r="18" fill="#E8F2FF" />
      <circle cx="65" cy="66" r="8" fill="#4DA8FF" opacity="0.7" />
      <ellipse cx="65" cy="84" rx="12" ry="7" fill="#4DA8FF" opacity="0.4" />
      <circle cx="105" cy="72" r="18" fill="#FEF3C7" />
      <circle cx="105" cy="66" r="8" fill="#F59E0B" opacity="0.7" />
      <ellipse cx="105" cy="84" rx="12" ry="7" fill="#F59E0B" opacity="0.4" />
      {/* Name lines */}
      <rect x="44" y="98" width="42" height="4" rx="2" fill="#E5E7EB" />
      <rect x="84" y="98" width="42" height="4" rx="2" fill="#E5E7EB" />
      {/* Plus avatar hint */}
      <circle cx="90" cy="28" r="14" fill="#E8F2FF" stroke="white" strokeWidth="2" />
      <path d="M90 22v12M84 28h12" stroke="#0F73F7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function InvoiceIllustration() {
  return (
    <svg width="180" height="160" viewBox="0 0 180 160" fill="none">
      <ellipse cx="90" cy="148" rx="54" ry="8" fill="#E5E7EB" />
      {/* Receipt */}
      <rect x="46" y="20" width="88" height="118" rx="10" fill="white" stroke="#E5E7EB" strokeWidth="1.5" />
      {/* Zigzag bottom */}
      <path d="M46 130 l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6" stroke="white" strokeWidth="3" fill="none" />
      <path d="M46 132 l8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6" stroke="#E5E7EB" strokeWidth="1.5" fill="none" />
      {/* Header bar */}
      <rect x="46" y="20" width="88" height="28" rx="10" fill="#E8F2FF" />
      <rect x="46" y="38" width="88" height="10" fill="#E8F2FF" />
      <rect x="58" y="28" width="36" height="4" rx="2" fill="#0F73F7" opacity="0.7" />
      <rect x="58" y="36" width="20" height="3" rx="1.5" fill="#4DA8FF" opacity="0.5" />
      {/* Line items */}
      {[56, 68, 80].map((y, i) => (
        <g key={i}>
          <rect x="58" y={y} width={28 + i * 6} height="3" rx="1.5" fill="#E5E7EB" />
          <rect x={118 - i * 4} y={y} width={14 + i * 4} height="3" rx="1.5" fill="#E5E7EB" />
        </g>
      ))}
      {/* Divider */}
      <rect x="58" y="96" width="64" height="1" fill="#E5E7EB" />
      {/* Total */}
      <rect x="58" y="102" width="20" height="4" rx="2" fill="#E5E7EB" />
      <rect x="100" y="102" width="22" height="4" rx="2" fill="#0F73F7" opacity="0.7" />
      {/* Stamp */}
      <circle cx="130" cy="56" r="14" fill="#10B981" opacity="0.12" />
      <circle cx="130" cy="56" r="11" fill="none" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M125 56l3 3 7-7" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Empty state variants ───────────────────────────────────────── */
const STATES = [
  {
    id: "proposals",
    label: "Proposals",
    heading: "No proposals yet",
    sub: "You haven't sent any proposals yet —\nlet's change that.",
    cta: "Create your first proposal",
    icon: FileText,
    Illustration: ProposalIllustration,
    activeTab: "proposals" as const,
    tip: "Tip: Use AI to generate a full proposal in under 30 seconds.",
    tipColor: "#0F73F7",
  },
  {
    id: "clients",
    label: "Clients",
    heading: "No clients yet",
    sub: "Add a client to start tracking proposals,\nsignatures, and revenue.",
    cta: "Add your first client",
    icon: Users,
    Illustration: ClientIllustration,
    activeTab: "clients" as const,
    tip: "Tip: Import clients from a CSV or add them manually.",
    tipColor: "#F59E0B",
  },
  {
    id: "invoices",
    label: "Invoices",
    heading: "No invoices yet",
    sub: "Invoices are created automatically\nwhen a proposal is signed.",
    cta: "Send a proposal to get started",
    icon: Receipt,
    Illustration: InvoiceIllustration,
    activeTab: "proposals" as const,
    tip: "Tip: Invoices auto-generate on signature — zero manual work.",
    tipColor: "#10B981",
  },
];

/* ─── Main component ─────────────────────────────────────────────── */
export function EmptyStates() {
  const [active, setActive] = useState(0);
  const state = STATES[active];
  const { Illustration } = state;

  return (
    <>
      <style>{`
        @keyframes es-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes es-fadein {
          from { opacity: 0; transform: translateY(14px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1); }
        }
        @keyframes es-pulse-dot {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
        .es-float  { animation: es-float  3.2s ease-in-out infinite; }
        .es-fadein { animation: es-fadein 0.4s cubic-bezier(0.34,1.4,0.64,1) both; }
        .es-dot    { animation: es-pulse-dot 2s ease-in-out infinite; }
      `}</style>

      <div className="mx-auto w-[390px] min-h-screen bg-[#F4F6FA] font-['DM_Sans'] relative flex flex-col overflow-hidden">

        {/* Header */}
        <div className="bg-white border-b border-[#E5E7EB] px-5 py-4 flex items-center justify-between">
          <h1 className="font-bold text-[18px] text-[#111827]">{state.label}</h1>
          <button className="flex items-center gap-1.5 bg-[#0F73F7] text-white text-sm font-semibold px-3.5 py-2 rounded-[10px] shadow-[0_4px_12px_rgba(15,115,247,0.25)]">
            <Plus size={15} strokeWidth={2.5} />
            Add
          </button>
        </div>

        {/* Tab switcher — for preview only */}
        <div className="flex gap-2 px-5 pt-4">
          {STATES.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  active === i
                    ? "bg-[#0F73F7] text-white border-[#0F73F7] shadow-[0_2px_8px_rgba(15,115,247,0.2)]"
                    : "bg-white text-[#6B7280] border-[#E5E7EB]"
                }`}
              >
                <Icon size={12} strokeWidth={2} />
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Empty state body */}
        <div key={state.id} className="es-fadein flex-1 flex flex-col items-center justify-center px-8 pb-[100px] text-center">

          {/* Illustration */}
          <div className="es-float mb-6 relative">
            <div className="absolute inset-0 rounded-full opacity-30"
              style={{ background: `radial-gradient(circle, ${state.tipColor}22 0%, transparent 70%)`, transform: "scale(1.5)" }} />
            <Illustration />
          </div>

          {/* Heading */}
          <h2 className="font-bold text-[22px] text-[#111827] mb-3 leading-tight">
            {state.heading}
          </h2>

          {/* Subtext */}
          <p className="text-[#6B7280] text-sm leading-relaxed mb-8 whitespace-pre-line">
            {state.sub}
          </p>

          {/* Primary CTA */}
          <button className="flex items-center gap-2 font-bold text-[15px] text-white px-6 py-4 rounded-[14px] shadow-[0_4px_16px_rgba(15,115,247,0.28)] mb-4 transition-all active:scale-[0.97]"
            style={{ background: "#0F73F7" }}>
            {state.cta}
            <ArrowRight size={18} />
          </button>

          {/* Tip card */}
          <div className="w-full bg-white rounded-[14px] border border-[#E5E7EB] px-4 py-3.5 flex items-start gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-left">
            <div className="w-2 h-2 rounded-full mt-1.5 shrink-0 es-dot" style={{ background: state.tipColor }} />
            <p className="text-sm text-[#6B7280] leading-snug">{state.tip}</p>
          </div>

          {/* Stat strip */}
          <div className="mt-6 flex gap-4">
            {[
              { value: "4.2k+", label: "users" },
              { value: "$2.1M", label: "proposals sent" },
              { value: "94%", label: "sign rate" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-['DM_Mono'] font-bold text-[16px] text-[#111827]">{s.value}</p>
                <p className="text-[10px] text-[#9CA3AF] font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <BottomNav active={state.activeTab} />
      </div>
    </>
  );
}
