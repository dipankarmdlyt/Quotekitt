import React from "react";
import { AppLayout } from "./_shared/AppLayout";
import { SlidersHorizontal } from "lucide-react";

export function Invoices() {
  return (
    <AppLayout activeTab="proposals">
      <div className="p-5 flex flex-col gap-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#111827]">Invoices</h1>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-[#E5E7EB] shadow-sm text-[#111827]">
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Summary Strip */}
        <div className="flex gap-3">
          <div className="flex-1 bg-white rounded-[16px] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-[#E5E7EB] flex flex-col justify-center">
            <span className="font-['DM_Mono'] text-[#0F73F7] font-bold text-lg leading-none mb-1">$12,400</span>
            <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider">Outstanding</span>
          </div>
          <div className="flex-1 bg-white rounded-[16px] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-[#E5E7EB] flex flex-col justify-center">
            <span className="font-['DM_Mono'] text-[#10B981] font-bold text-lg leading-none mb-1">$67,800</span>
            <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider">Paid</span>
          </div>
          <div className="flex-1 bg-white rounded-[16px] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-[#E5E7EB] flex flex-col justify-center">
            <span className="font-['DM_Mono'] text-[#EF4444] font-bold text-lg leading-none mb-1">$3,200</span>
            <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider">Overdue</span>
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 hide-scrollbar">
          {["All", "Paid", "Pending", "Overdue"].map((filter, i) => (
            <button 
              key={filter}
              className={`whitespace-nowrap px-5 py-2 rounded-[50px] text-sm font-semibold transition-all ${
                i === 0 
                  ? "bg-[#111827] text-white" 
                  : "bg-white text-[#6B7280] border border-[#E5E7EB]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Invoice List */}
        <div className="flex flex-col gap-4">
          {[
            { id: "INV-2024-001", client: "Acme Corp", amount: "$4,500", due: "Due Mar 15", status: "Sent", statusColor: "bg-[#E8F2FF] text-[#0F73F7]" },
            { id: "INV-2024-002", client: "Nexus Tech", amount: "$8,000", due: "Due Feb 28", status: "Paid", statusColor: "bg-[#10B981]/10 text-[#10B981]" },
            { id: "INV-2024-003", client: "Wayne Ent", amount: "$3,200", due: "Due Jan 15", status: "Overdue", statusColor: "bg-[#EF4444]/10 text-[#EF4444]" },
            { id: "INV-2024-004", client: "Stark Ind", amount: "$6,500", due: "Due Apr 01", status: "Sent", statusColor: "bg-[#E8F2FF] text-[#0F73F7]" },
          ].map((inv, i) => (
            <div key={i} className="bg-white rounded-[16px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#E5E7EB]">
              <div className="flex justify-between items-start mb-2">
                <span className="font-['DM_Mono'] text-xs text-[#6B7280] font-medium">{inv.id}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wide ${inv.statusColor}`}>{inv.status}</span>
              </div>
              
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="font-bold text-[#111827]">{inv.client}</h3>
                  <p className="font-['DM_Mono'] text-sm text-[#6B7280] mt-0.5">{inv.due}</p>
                </div>
                <div className="font-['DM_Mono'] text-xl font-bold text-[#111827]">
                  {inv.amount}
                </div>
              </div>
              
              <div className="pt-3 border-t border-[#E5E7EB]">
                <button className="text-[#0F73F7] text-xs font-bold">View PDF →</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </AppLayout>
  );
}
