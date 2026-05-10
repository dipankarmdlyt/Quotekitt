import React from "react";
import { AppLayout } from "./_shared/AppLayout";
import { MapPin, ChevronDown, Bell, Clock, Search, SlidersHorizontal, CheckCircle2, Bookmark, ArrowRight } from "lucide-react";

export function Dashboard() {
  return (
    <AppLayout activeTab="home">
      <div className="p-5 flex flex-col gap-6">
        
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0F73F7] text-white flex items-center justify-center font-bold text-sm">
              JD
            </div>
            <div className="flex items-center gap-1 text-[#111827] font-semibold text-sm">
              <MapPin size={14} className="text-[#6B7280]" />
              San Francisco, CA
              <ChevronDown size={14} className="text-[#6B7280] ml-1" />
            </div>
          </div>
          <div className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-[#E5E7EB]">
            <Bell size={20} className="text-[#111827]" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-[#EF4444] rounded-full border-2 border-white"></div>
          </div>
        </div>

        {/* Reminder Banner */}
        <div className="bg-[#E8F2FF] border border-[#4DA8FF]/20 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#0F73F7] text-white flex items-center justify-center">
              <Clock size={16} />
            </div>
            <span className="text-[#0F73F7] font-semibold text-sm">Interview call in 2 hours</span>
          </div>
          <span className="font-['DM_Mono'] text-[#0F73F7] font-bold text-sm">01:47:32</span>
        </div>

        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-[#6B7280]" />
            </div>
            <input 
              type="text" 
              className="block w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5E7EB] rounded-[50px] text-sm text-[#111827] placeholder-[#6B7280] shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus:outline-none focus:border-[#0F73F7] focus:ring-1 focus:ring-[#0F73F7] transition-all" 
              placeholder="Search proposals, clients..."
            />
          </div>
          <button className="w-[50px] h-[50px] bg-white rounded-full flex items-center justify-center border border-[#E5E7EB] shadow-[0_2px_12px_rgba(0,0,0,0.04)] text-[#111827]">
            <SlidersHorizontal size={20} />
          </button>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 hide-scrollbar">
          {["All", "Draft", "Sent", "Signed", "Expired"].map((filter, i) => (
            <button 
              key={filter}
              className={`whitespace-nowrap px-5 py-2 rounded-[50px] text-sm font-semibold transition-all ${
                i === 0 
                  ? "bg-[#0F73F7] text-white shadow-[0_4px_12px_rgba(15,115,247,0.2)]" 
                  : "bg-white text-[#6B7280] border border-[#E5E7EB]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Recommended Proposals 🚀 */}
        <div>
          <h2 className="text-lg font-bold text-[#111827] mb-4">Recommended Proposals 🚀</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 hide-scrollbar">
            
            {/* Card 1 (Featured) */}
            <div className="min-w-[280px] bg-[#0F73F7] rounded-[16px] p-5 text-white shadow-[0_8px_24px_rgba(15,115,247,0.25)] relative shrink-0">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm">Acme Corp</span>
                  <CheckCircle2 size={14} className="text-[#10B981] fill-white" />
                </div>
                <Bookmark size={18} className="text-white/80" />
              </div>
              <h3 className="font-bold text-xl leading-tight mb-2 pr-4">Brand Identity & Website Design</h3>
              <p className="font-['DM_Mono'] text-[#E8F2FF] font-medium text-lg mb-5">$4,500 – $7,200</p>
              
              <div className="flex gap-2 mb-6">
                <span className="px-2.5 py-1 rounded-[6px] bg-white/20 text-xs font-semibold backdrop-blur-sm">Branding</span>
                <span className="px-2.5 py-1 rounded-[6px] bg-white/20 text-xs font-semibold backdrop-blur-sm">Web Design</span>
              </div>

              <div className="flex justify-between items-center mt-auto pt-2 border-t border-white/10">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-[#E8F2FF] border-2 border-[#0F73F7] flex items-center justify-center text-xs font-bold text-[#0F73F7]">JD</div>
                  <div className="w-8 h-8 rounded-full bg-[#10B981] border-2 border-[#0F73F7] flex items-center justify-center text-xs font-bold text-white">MK</div>
                  <div className="w-8 h-8 rounded-full bg-[#F4F6FA] border-2 border-[#0F73F7] flex items-center justify-center text-xs font-bold text-[#6B7280]">+2</div>
                </div>
                <button className="flex items-center gap-1.5 text-sm font-bold bg-white text-[#0F73F7] px-4 py-2 rounded-full hover:bg-opacity-90">
                  Send <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Card 2 (Standard) */}
            <div className="min-w-[280px] bg-white rounded-[16px] p-5 text-[#111827] shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#E5E7EB] relative shrink-0">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm">Nexus Tech</span>
                </div>
                <Bookmark size={18} className="text-[#6B7280]" />
              </div>
              <h3 className="font-bold text-xl leading-tight mb-2 pr-4">Mobile App Development</h3>
              <p className="font-['DM_Mono'] text-[#6B7280] font-medium text-lg mb-5">$8,000 – $12,000</p>
              
              <div className="flex gap-2 mb-6">
                <span className="px-2.5 py-1 rounded-[6px] bg-[#F4F6FA] text-[#6B7280] text-xs font-semibold">iOS</span>
                <span className="px-2.5 py-1 rounded-[6px] bg-[#F4F6FA] text-[#6B7280] text-xs font-semibold">React Native</span>
              </div>

              <div className="flex justify-between items-center mt-auto pt-2 border-t border-[#E5E7EB]">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-[#E8F2FF] border-2 border-white flex items-center justify-center text-xs font-bold text-[#0F73F7]">JD</div>
                  <div className="w-8 h-8 rounded-full bg-[#F4F6FA] border-2 border-white flex items-center justify-center text-xs font-bold text-[#6B7280]">+1</div>
                </div>
                <button className="flex items-center gap-1.5 text-sm font-bold bg-[#F4F6FA] text-[#111827] px-4 py-2 rounded-full hover:bg-[#E5E7EB]">
                  Send <ArrowRight size={16} />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Recent Activity 📌 */}
        <div>
          <h2 className="text-lg font-bold text-[#111827] mb-4">Recent Activity 📌</h2>
          <div className="flex flex-col gap-3">
            
            <div className="bg-white p-4 rounded-[16px] flex items-center gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] border border-[#E5E7EB]">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm shrink-0">
                SC
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6B7280] font-medium truncate mb-0.5">Stark Corp</p>
                <p className="text-sm font-bold text-[#111827] truncate">Q3 Marketing Retainer</p>
                <div className="mt-2">
                  <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#E8F2FF] text-[#0F73F7] text-[10px] font-bold uppercase tracking-wide">Sent</span>
                </div>
              </div>
              <div className="text-xs text-[#6B7280] font-medium whitespace-nowrap self-start mt-1">2h ago</div>
            </div>

            <div className="bg-white p-4 rounded-[16px] flex items-center gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] border border-[#E5E7EB]">
              <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-sm shrink-0">
                W
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6B7280] font-medium truncate mb-0.5">Wayne Ent</p>
                <p className="text-sm font-bold text-[#111827] truncate">E-Commerce Platform</p>
                <div className="mt-2">
                  <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold uppercase tracking-wide">Signed</span>
                </div>
              </div>
              <div className="text-xs text-[#6B7280] font-medium whitespace-nowrap self-start mt-1">1d ago</div>
            </div>

            <div className="bg-white p-4 rounded-[16px] flex items-center gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] border border-[#E5E7EB]">
              <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-bold text-sm shrink-0">
                OS
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6B7280] font-medium truncate mb-0.5">Oscorp</p>
                <p className="text-sm font-bold text-[#111827] truncate">SEO Optimization</p>
                <div className="mt-2">
                  <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#F4F6FA] text-[#6B7280] text-[10px] font-bold uppercase tracking-wide">Draft</span>
                </div>
              </div>
              <div className="text-xs text-[#6B7280] font-medium whitespace-nowrap self-start mt-1">3d ago</div>
            </div>

          </div>
        </div>

      </div>
    </AppLayout>
  );
}
