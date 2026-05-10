import React from "react";
import { AppLayout } from "./_shared/AppLayout";
import { Search, ChevronDown, Bookmark, CheckCircle2, ArrowRight } from "lucide-react";

export function Proposals() {
  return (
    <AppLayout activeTab="proposals">
      <div className="p-5 flex flex-col gap-5">
        
        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={18} className="text-[#6B7280]" />
          </div>
          <input 
            type="text" 
            className="block w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5E7EB] rounded-[50px] text-sm text-[#111827] placeholder-[#6B7280] shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus:outline-none focus:border-[#0F73F7]" 
            placeholder="Search proposals..."
          />
        </div>

        {/* Filter controls */}
        <div className="flex justify-between items-center">
          <button className="flex items-center gap-1 text-sm font-semibold text-[#6B7280] bg-white border border-[#E5E7EB] px-3 py-1.5 rounded-full shadow-sm">
            Filters <ChevronDown size={14} />
          </button>
          <button className="flex items-center gap-1 text-sm font-semibold text-[#6B7280] bg-white border border-[#E5E7EB] px-3 py-1.5 rounded-full shadow-sm">
            Recently <ChevronDown size={14} />
          </button>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 hide-scrollbar">
          {["All", "Draft", "Sent", "Signed", "Expired"].map((filter, i) => (
            <button 
              key={filter}
              className={`whitespace-nowrap px-4 py-1.5 rounded-[50px] text-sm font-semibold transition-all ${
                i === 0 
                  ? "bg-[#0F73F7] text-white" 
                  : "bg-white text-[#6B7280] border border-[#E5E7EB]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Result count */}
        <div className="font-bold text-[#111827]">48 Proposals Found</div>

        {/* Proposal List */}
        <div className="flex flex-col gap-4">
          {[
            { client: "Acme Corp", initial: "A", color: "bg-blue-100 text-blue-600", title: "Brand Identity & Web", price: "$4,500 – $7,200", tags: ["Branding", "UI/UX"] },
            { client: "Nexus Tech", initial: "N", color: "bg-purple-100 text-purple-600", title: "Mobile App Development", price: "$8,000 – $12,000", tags: ["iOS", "React Native"] },
            { client: "Wayne Ent", initial: "W", color: "bg-orange-100 text-orange-600", title: "E-Commerce Platform", price: "$15,000 – $20,000", tags: ["Web", "Strategy"] },
            { client: "Stark Ind", initial: "S", color: "bg-red-100 text-red-600", title: "Marketing Retainer", price: "$3,000/mo", tags: ["SEO", "Content"] },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-[16px] p-4 text-[#111827] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#E5E7EB] relative">
              <div className="flex justify-between items-start mb-3">
                <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center font-bold text-lg`}>
                  {item.initial}
                </div>
                <Bookmark size={18} className="text-[#6B7280]" />
              </div>
              
              <div className="flex items-center gap-1.5 mb-1">
                <span className="font-bold text-sm">{item.client}</span>
                <CheckCircle2 size={14} className="text-[#10B981]" />
                <span className="text-xs text-[#10B981] font-semibold bg-[#10B981]/10 px-1.5 rounded">Trusted</span>
              </div>
              
              <h3 className="font-bold text-[16px] leading-tight mb-1">{item.title}</h3>
              <p className="font-['DM_Mono'] text-[#6B7280] font-medium text-sm mb-4">{item.price}</p>
              
              <div className="flex gap-2 mb-4">
                {item.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded-[50px] bg-[#F4F6FA] text-[#6B7280] text-xs font-semibold">{tag}</span>
                ))}
                <span className="px-2.5 py-1 rounded-[50px] bg-[#F4F6FA] text-[#6B7280] text-xs font-semibold">+2</span>
              </div>

              <div className="flex justify-between items-center mt-auto pt-3 border-t border-[#E5E7EB]">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-[#E8F2FF] border border-white flex items-center justify-center text-[10px] font-bold text-[#0F73F7]">JD</div>
                  <div className="w-6 h-6 rounded-full bg-[#10B981] border border-white flex items-center justify-center text-[10px] font-bold text-white">MK</div>
                  <div className="w-6 h-6 rounded-full bg-[#F4F6FA] border border-white flex items-center justify-center text-[10px] font-bold text-[#6B7280]">+1</div>
                </div>
                <button className="flex items-center gap-1 text-xs font-bold bg-[#E8F2FF] text-[#0F73F7] px-3 py-1.5 rounded-full">
                  Send <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom pill toggle */}
        <div className="flex justify-center mt-2 mb-4">
          <div className="bg-[#E5E7EB] p-1 rounded-[50px] flex">
            <button className="px-6 py-2 rounded-[50px] bg-[#0F73F7] text-white text-sm font-bold shadow-sm">Saved</button>
            <button className="px-6 py-2 rounded-[50px] text-[#6B7280] text-sm font-bold">Applied</button>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
