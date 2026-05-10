import React, { useState, useRef } from "react";
import { CheckCircle2, Pen, X, ChevronDown, ChevronUp, Star } from "lucide-react";

const PRICING_TIERS = [
  {
    id: "basic",
    name: "Basic",
    price: "$3,200",
    description: "Perfect for straightforward projects with clear scope.",
    features: [
      "3 design concepts",
      "2 revision rounds",
      "Responsive design",
      "Basic SEO setup",
      "30-day support",
    ],
    recommended: false,
  },
  {
    id: "standard",
    name: "Standard",
    price: "$5,500",
    description: "Our most popular package for growing businesses.",
    features: [
      "5 design concepts",
      "Unlimited revisions",
      "Responsive + mobile-first",
      "Full SEO optimization",
      "CMS integration",
      "90-day support",
    ],
    recommended: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "$9,200",
    description: "Full-service engagement for complex, high-impact projects.",
    features: [
      "Unlimited concepts",
      "Unlimited revisions",
      "Custom animations",
      "E-commerce integration",
      "Analytics dashboard",
      "Performance audit",
      "12-month support",
    ],
    recommended: false,
  },
];

export function PublicProposal() {
  const [selectedTier, setSelectedTier] = useState("standard");
  const [activeTab, setActiveTab] = useState<"overview" | "pricing" | "terms">("overview");
  const [expandedSection, setExpandedSection] = useState<string | null>("scope");
  const [signed, setSigned] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: (e as React.MouseEvent).clientX - rect.left, y: (e as React.MouseEvent).clientY - rect.top };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsDrawing(true);
    lastPos.current = getPos(e, canvas);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx || !lastPos.current) return;
    const pos = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    lastPos.current = pos;
    setHasSignature(true);
  };

  const stopDraw = () => {
    setIsDrawing(false);
    lastPos.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleSign = () => {
    if (hasSignature) setSigned(true);
  };

  const selectedTierData = PRICING_TIERS.find((t) => t.id === selectedTier)!;

  return (
    <div
      className="mx-auto w-[390px] min-h-screen flex flex-col font-['DM_Sans'] text-[#111827]"
      style={{ background: "#F4F6FA" }}
    >
      {/* Top Bar */}
      <div className="bg-white border-b border-[#E5E7EB] px-5 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#0F73F7] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-[10px] tracking-tight">QK</span>
          </div>
          <span className="font-bold text-sm text-[#111827]">QuoteKit</span>
        </div>
        <span className="text-xs text-[#6B7280]">Proposal from <span className="font-semibold text-[#111827]">James D.</span></span>
      </div>

      {/* Hero Card */}
      <div className="mx-4 mt-4 bg-white rounded-[16px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#E5E7EB]">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-[14px] bg-[#0F73F7] flex items-center justify-center text-white font-bold text-lg shrink-0">
            AC
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[#6B7280] font-medium mb-0.5">Proposal for Acme Corp</p>
            <h1 className="font-bold text-[17px] leading-snug text-[#111827] mb-1">Brand Identity & Website Redesign</h1>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-['DM_Mono'] text-[#0F73F7] font-bold text-sm">$3,200 – $9,200</span>
              <span className="text-[#E5E7EB]">·</span>
              <span className="text-xs text-[#6B7280]">Sent May 10, 2026</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#F4F6FA] flex gap-3">
          <div className="flex-1 text-center">
            <p className="text-xs text-[#6B7280] mb-0.5">Timeline</p>
            <p className="font-semibold text-sm">8 weeks</p>
          </div>
          <div className="w-px bg-[#E5E7EB]" />
          <div className="flex-1 text-center">
            <p className="text-xs text-[#6B7280] mb-0.5">Project Type</p>
            <p className="font-semibold text-sm">Branding + Web</p>
          </div>
          <div className="w-px bg-[#E5E7EB]" />
          <div className="flex-1 text-center">
            <p className="text-xs text-[#6B7280] mb-0.5">Work Mode</p>
            <p className="font-semibold text-sm">Remote</p>
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="mx-4 mt-4 bg-white rounded-[12px] p-1 flex border border-[#E5E7EB] shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
        {(["overview", "pricing", "terms"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-[10px] text-sm font-semibold capitalize transition-all ${
              activeTab === tab
                ? "bg-[#0F73F7] text-white shadow-[0_2px_8px_rgba(15,115,247,0.25)]"
                : "text-[#6B7280]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mx-4 mt-4 flex flex-col gap-3 pb-24">

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <>
            {[
              {
                id: "scope",
                title: "Scope of Work",
                content:
                  "We'll redesign your brand identity from the ground up — logo, color palette, typography — and apply it across a fully responsive website built on a modern CMS. Deliverables include brand guidelines document, 5-page website, and a 30-day post-launch support period.",
              },
              {
                id: "deliverables",
                title: "Deliverables",
                content:
                  "Brand identity system (logo suite, color palette, typography), responsive website (5 pages), CMS setup and training, brand guidelines PDF, and post-launch quality assurance.",
              },
              {
                id: "process",
                title: "Our Process",
                content:
                  "Week 1–2: Discovery & strategy. Week 3–4: Brand concept development. Week 5–6: Website design & feedback. Week 7–8: Development, QA, and launch.",
              },
            ].map((section) => (
              <div
                key={section.id}
                className="bg-white rounded-[16px] border border-[#E5E7EB] shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between px-5 py-4"
                  onClick={() =>
                    setExpandedSection(expandedSection === section.id ? null : section.id)
                  }
                >
                  <span className="font-bold text-[15px] text-[#111827]">{section.title}</span>
                  {expandedSection === section.id ? (
                    <ChevronUp size={18} className="text-[#6B7280]" />
                  ) : (
                    <ChevronDown size={18} className="text-[#6B7280]" />
                  )}
                </button>
                {expandedSection === section.id && (
                  <div className="px-5 pb-5">
                    <p className="text-sm text-[#6B7280] leading-relaxed">{section.content}</p>
                  </div>
                )}
              </div>
            ))}

            <div className="bg-[#E8F2FF] rounded-[16px] p-5 border border-[#4DA8FF]/20">
              <div className="flex items-center gap-2 mb-2">
                <Star size={16} className="text-[#0F73F7] fill-[#0F73F7]" />
                <span className="font-bold text-sm text-[#0F73F7]">Why work with us?</span>
              </div>
              <p className="text-sm text-[#0F73F7]/80 leading-relaxed">
                5+ years of experience, 200+ projects delivered, and a dedicated point of contact throughout your engagement.
              </p>
            </div>
          </>
        )}

        {/* PRICING TAB */}
        {activeTab === "pricing" && (
          <>
            <p className="text-xs text-[#6B7280] text-center px-4">
              Select the package that fits your needs. You can discuss adjustments before signing.
            </p>
            {PRICING_TIERS.map((tier) => (
              <button
                key={tier.id}
                onClick={() => setSelectedTier(tier.id)}
                className={`w-full text-left bg-white rounded-[16px] p-5 border-2 transition-all shadow-[0_2px_8px_rgba(0,0,0,0.04)] ${
                  selectedTier === tier.id
                    ? "border-[#0F73F7] shadow-[0_4px_20px_rgba(15,115,247,0.15)]"
                    : "border-[#E5E7EB]"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-[16px] text-[#111827]">{tier.name}</span>
                      {tier.recommended && (
                        <span className="px-2 py-0.5 rounded-full bg-[#0F73F7] text-white text-[10px] font-bold">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6B7280]">{tier.description}</p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ml-3 ${
                      selectedTier === tier.id
                        ? "border-[#0F73F7] bg-[#0F73F7]"
                        : "border-[#E5E7EB]"
                    }`}
                  >
                    {selectedTier === tier.id && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <span className="font-['DM_Mono'] text-[#111827] font-bold text-2xl">{tier.price}</span>
                  <span className="text-[#6B7280] text-sm"> / project</span>
                </div>

                <div className="flex flex-col gap-2">
                  {tier.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <CheckCircle2
                        size={15}
                        className={selectedTier === tier.id ? "text-[#0F73F7]" : "text-[#10B981]"}
                      />
                      <span className="text-sm text-[#111827]">{f}</span>
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </>
        )}

        {/* TERMS TAB */}
        {activeTab === "terms" && (
          <>
            {[
              {
                title: "Payment Terms",
                body: "50% deposit due upon signing. Remaining 50% due upon project completion and final delivery. Invoices are net-14.",
              },
              {
                title: "Revision Policy",
                body: "Revisions are defined as changes within the agreed scope. Scope changes may affect timeline and cost. All revisions must be submitted in writing.",
              },
              {
                title: "Intellectual Property",
                body: "All final deliverables become the property of the client upon receipt of final payment. Work-in-progress files remain the property of the studio.",
              },
              {
                title: "Cancellation Policy",
                body: "If the client cancels after work has begun, the deposit is non-refundable. Any completed work up to that point will be invoiced at the agreed rate.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-[16px] p-5 border border-[#E5E7EB] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <h3 className="font-bold text-[14px] text-[#111827] mb-2">{item.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </>
        )}

        {/* E-SIGNATURE SECTION */}
        {!signed ? (
          <div className="bg-white rounded-[16px] p-5 border border-[#E5E7EB] shadow-[0_2px_12px_rgba(0,0,0,0.06)] mt-2">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Pen size={16} className="text-[#0F73F7]" />
                <span className="font-bold text-[15px] text-[#111827]">Sign to Accept</span>
              </div>
              {hasSignature && (
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#EF4444]"
                >
                  <X size={13} /> Clear
                </button>
              )}
            </div>
            <p className="text-xs text-[#6B7280] mb-3">
              Accepting the <span className="font-semibold">{selectedTierData.name}</span> package at <span className="font-['DM_Mono'] font-semibold text-[#111827]">{selectedTierData.price}</span>
            </p>

            <div className="relative rounded-[12px] border-2 border-dashed border-[#E5E7EB] bg-[#F4F6FA] overflow-hidden mb-4" style={{ touchAction: "none" }}>
              <canvas
                ref={canvasRef}
                width={342}
                height={120}
                className="w-full cursor-crosshair block"
                onMouseDown={startDraw}
                onMouseMove={draw}
                onMouseUp={stopDraw}
                onMouseLeave={stopDraw}
                onTouchStart={startDraw}
                onTouchMove={draw}
                onTouchEnd={stopDraw}
              />
              {!hasSignature && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-xs text-[#6B7280]">Draw your signature here</span>
                </div>
              )}
            </div>

            <button
              onClick={handleSign}
              disabled={!hasSignature}
              className={`w-full py-4 rounded-[12px] font-bold text-[15px] transition-all ${
                hasSignature
                  ? "bg-[#0F73F7] text-white shadow-[0_4px_14px_rgba(15,115,247,0.25)] active:scale-[0.98]"
                  : "bg-[#E5E7EB] text-[#6B7280] cursor-not-allowed"
              }`}
            >
              Accept & Sign
            </button>
          </div>
        ) : (
          <div className="bg-[#10B981] rounded-[16px] p-6 text-white text-center mt-2">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 size={32} className="text-white" />
            </div>
            <h3 className="font-bold text-xl mb-1">Proposal Accepted!</h3>
            <p className="text-white/80 text-sm mb-4">
              You've accepted the <span className="font-bold text-white">{selectedTierData.name}</span> package. James will be in touch within 24 hours.
            </p>
            <div className="bg-white/20 rounded-[10px] py-3 px-4 text-sm font-semibold">
              Invoice will be sent to your email
            </div>
          </div>
        )}
      </div>

      {/* Powered By Footer */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[390px] bg-white border-t border-[#E5E7EB] py-3 text-center z-50">
        <span className="text-xs text-[#6B7280]">Powered by </span>
        <span className="text-xs font-bold text-[#0F73F7]">QuoteKit</span>
      </div>
    </div>
  );
}
