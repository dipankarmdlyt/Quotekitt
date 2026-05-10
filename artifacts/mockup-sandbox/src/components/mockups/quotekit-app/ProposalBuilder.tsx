import React from "react";
import { X, ChevronDown } from "lucide-react";

export function ProposalBuilder() {
  return (
    <div className="mx-auto w-[390px] min-h-screen bg-white relative font-['DM_Sans'] text-[#111827] flex flex-col">
      
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100">
          <X size={24} className="text-[#111827]" />
        </button>
        <h1 className="font-bold text-[18px]">New Proposal</h1>
        <div className="w-10 h-10"></div>
      </div>

      <div className="flex-1 px-5 py-6 overflow-y-auto">
        
        {/* Progress Stepper */}
        <div className="mb-8">
          <p className="text-xs font-bold text-[#0F73F7] uppercase tracking-wider mb-3">Step 1 of 4</p>
          <div className="flex gap-2">
            <div className="h-1.5 flex-1 bg-[#0F73F7] rounded-full"></div>
            <div className="h-1.5 flex-1 bg-[#F4F6FA] rounded-full"></div>
            <div className="h-1.5 flex-1 bg-[#F4F6FA] rounded-full"></div>
            <div className="h-1.5 flex-1 bg-[#F4F6FA] rounded-full"></div>
          </div>
        </div>

        {/* Form Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Client Information</h2>
          <p className="text-[#6B7280] text-sm">Tell us about the client you're building this proposal for</p>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-[#111827] mb-1.5">Client Name</label>
            <input 
              type="text" 
              placeholder="e.g. Jane Doe"
              className="w-full px-4 py-3.5 bg-white border border-[#E5E7EB] rounded-[12px] text-sm focus:outline-none focus:border-[#0F73F7] focus:ring-1 focus:ring-[#0F73F7]"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-[#111827] mb-1.5">Company Name</label>
            <input 
              type="text" 
              placeholder="e.g. Acme Corp"
              className="w-full px-4 py-3.5 bg-white border border-[#E5E7EB] rounded-[12px] text-sm focus:outline-none focus:border-[#0F73F7] focus:ring-1 focus:ring-[#0F73F7]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#111827] mb-1.5">Email Address</label>
            <input 
              type="email" 
              placeholder="jane@acme.com"
              className="w-full px-4 py-3.5 bg-white border border-[#E5E7EB] rounded-[12px] text-sm focus:outline-none focus:border-[#0F73F7] focus:ring-1 focus:ring-[#0F73F7]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#111827] mb-1.5">Project Type</label>
            <div className="relative">
              <select className="w-full px-4 py-3.5 bg-white border border-[#E5E7EB] rounded-[12px] text-sm appearance-none focus:outline-none focus:border-[#0F73F7] focus:ring-1 focus:ring-[#0F73F7] text-[#6B7280]">
                <option>Select project type...</option>
                <option>Web Design</option>
                <option>Development</option>
                <option>Branding</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                <ChevronDown size={18} className="text-[#6B7280]" />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Fixed Action */}
      <div className="p-5 border-t border-[#E5E7EB] bg-white sticky bottom-0">
        <button className="w-full bg-[#0F73F7] text-white font-bold py-4 rounded-[12px] flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(15,115,247,0.2)]">
          Continue →
        </button>
      </div>

    </div>
  );
}
