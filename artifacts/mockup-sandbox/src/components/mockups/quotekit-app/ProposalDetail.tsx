import React from "react";
import { AppLayout } from "./_shared/AppLayout";
import { ArrowLeft, CheckCircle2, Bookmark, Briefcase, Clock, Building2, MoreHorizontal } from "lucide-react";

export function ProposalDetail() {
  return (
    <AppLayout activeTab="proposals">
      <div className="flex flex-col min-h-full pb-20">
        
        {/* Header */}
        <div className="px-5 pt-5 pb-3 flex items-center justify-between sticky top-0 bg-[#F4F6FA] z-10">
          <button className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-[#E5E7EB]">
            <ArrowLeft size={20} className="text-[#111827]" />
          </button>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#111827]">Wayne Ent</span>
            <CheckCircle2 size={16} className="text-[#10B981]" />
          </div>
          <button className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-[#E5E7EB]">
            <Bookmark size={20} className="text-[#EF4444] fill-[#EF4444]" />
          </button>
        </div>

        <div className="px-5 pb-5">
          {/* Main Card */}
          <div className="bg-white rounded-[24px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#E5E7EB] flex flex-col items-center text-center mt-4 relative">
            <div className="w-20 h-20 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-3xl absolute -top-10 border-4 border-white shadow-sm">
              W
            </div>
            
            <div className="mt-12 w-full">
              <h1 className="font-bold text-[22px] text-[#111827] leading-tight mb-2">E-Commerce Platform Redesign</h1>
              <p className="font-['DM_Mono'] text-[#6B7280] font-medium text-lg mb-5">$6,500 – $9,200</p>
              
              <div className="flex justify-center gap-2 mb-6">
                <span className="px-3 py-1.5 rounded-[50px] bg-[#F4F6FA] text-[#111827] text-xs font-semibold border border-[#E5E7EB]">UI/UX</span>
                <span className="px-3 py-1.5 rounded-[50px] bg-[#F4F6FA] text-[#111827] text-xs font-semibold border border-[#E5E7EB]">Development</span>
                <span className="px-3 py-1.5 rounded-[50px] bg-[#F4F6FA] text-[#111827] text-xs font-semibold border border-[#E5E7EB]">Strategy</span>
              </div>
            </div>
          </div>

          {/* Segmented Tabs */}
          <div className="flex mt-6 bg-[#E5E7EB] p-1 rounded-[16px]">
            <button className="flex-1 py-2.5 rounded-[12px] bg-white text-[#111827] font-bold text-sm shadow-sm">Description</button>
            <button className="flex-1 py-2.5 rounded-[12px] text-[#6B7280] font-bold text-sm">Company</button>
          </div>

          {/* Info Row */}
          <div className="flex gap-3 mt-6">
            <div className="flex-1 bg-white p-3 rounded-[16px] border border-[#E5E7EB] flex flex-col items-center gap-1.5 shadow-sm">
              <Briefcase size={18} className="text-[#0F73F7]" />
              <span className="text-xs font-bold text-[#111827]">Full-stack</span>
            </div>
            <div className="flex-1 bg-white p-3 rounded-[16px] border border-[#E5E7EB] flex flex-col items-center gap-1.5 shadow-sm">
              <Clock size={18} className="text-[#0F73F7]" />
              <span className="text-xs font-bold text-[#111827]">8 weeks</span>
            </div>
            <div className="flex-1 bg-white p-3 rounded-[16px] border border-[#E5E7EB] flex flex-col items-center gap-1.5 shadow-sm">
              <Building2 size={18} className="text-[#0F73F7]" />
              <span className="text-xs font-bold text-[#111827]">Remote</span>
            </div>
          </div>

          {/* Details Section */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold text-[#111827]">Project Overview</h2>
              <button className="text-[#6B7280]"><MoreHorizontal size={20} /></button>
            </div>
            <p className="text-[#6B7280] text-sm leading-relaxed mb-1">
              We are looking for an experienced design and development team to overhaul our existing e-commerce platform. The goal is to improve conversion rates and modernize the user experience across all devices.
            </p>
            <button className="text-[#0F73F7] font-bold text-sm">Read More →</button>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Experience</p>
              <p className="font-bold text-[#111827]">5+ Years</p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Location</p>
              <p className="font-bold text-[#111827]">San Francisco, CA</p>
            </div>
          </div>

        </div>

        {/* Fixed Bottom CTA Row */}
        <div className="fixed bottom-[90px] left-0 right-0 px-5 z-20 max-w-[390px] mx-auto">
          <div className="flex items-stretch bg-[#0F73F7] rounded-[16px] p-1.5 shadow-[0_8px_24px_rgba(15,115,247,0.3)]">
            <button className="flex-1 bg-white text-[#111827] font-bold py-3.5 rounded-[12px] text-center shadow-sm">
              Send Proposal →
            </button>
            <div className="w-16 flex items-center justify-center text-white">
              <span className="font-bold tracking-widest opacity-80">→→</span>
            </div>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
