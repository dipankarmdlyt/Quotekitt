import React from "react";
import { AppLayout } from "./_shared/AppLayout";
import { Search, Plus } from "lucide-react";

export function Clients() {
  return (
    <AppLayout activeTab="clients">
      <div className="p-5 flex flex-col gap-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#111827]">Clients</h1>
          <button className="bg-[#E8F2FF] text-[#0F73F7] font-bold text-sm px-4 py-2 rounded-[50px] flex items-center gap-1">
            <Plus size={16} /> Add
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={18} className="text-[#6B7280]" />
          </div>
          <input 
            type="text" 
            className="block w-full pl-11 pr-4 py-3.5 bg-white border border-[#E5E7EB] rounded-[50px] text-sm text-[#111827] placeholder-[#6B7280] shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus:outline-none focus:border-[#0F73F7]" 
            placeholder="Search clients..."
          />
        </div>

        {/* Client List */}
        <div className="flex flex-col gap-4">
          {[
            { name: "Acme Corp", contact: "Sarah Jenkins", loc: "New York, NY", initial: "A", color: "bg-blue-100 text-blue-600", props: "12", signed: "8", rev: "$42,000" },
            { name: "Nexus Tech", contact: "David Chen", loc: "Austin, TX", initial: "N", color: "bg-purple-100 text-purple-600", props: "5", signed: "3", rev: "$18,500" },
            { name: "Wayne Ent", contact: "Bruce Wayne", loc: "Gotham City", initial: "W", color: "bg-orange-100 text-orange-600", props: "24", signed: "18", rev: "$125,000" },
            { name: "Stark Ind", contact: "Tony Stark", loc: "Malibu, CA", initial: "S", color: "bg-red-100 text-red-600", props: "8", signed: "6", rev: "$84,000" },
          ].map((client, i) => (
            <div key={i} className="bg-white rounded-[16px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-[#E5E7EB]">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${client.color} flex items-center justify-center font-bold text-lg shrink-0`}>
                    {client.initial}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#111827] leading-tight">{client.name}</h3>
                    <p className="text-xs text-[#6B7280] mt-0.5">{client.contact} • {client.loc}</p>
                  </div>
                </div>
                <button className="text-[#0F73F7] text-xs font-bold whitespace-nowrap">View →</button>
              </div>
              
              <div className="flex items-center bg-[#F4F6FA] rounded-[8px] p-2.5">
                <div className="flex-1 text-center border-r border-[#E5E7EB]">
                  <p className="font-['DM_Mono'] text-xs font-bold text-[#111827]">{client.props}</p>
                  <p className="text-[10px] text-[#6B7280]">proposals</p>
                </div>
                <div className="flex-1 text-center border-r border-[#E5E7EB]">
                  <p className="font-['DM_Mono'] text-xs font-bold text-[#111827]">{client.signed}</p>
                  <p className="text-[10px] text-[#6B7280]">signed</p>
                </div>
                <div className="flex-1 text-center">
                  <p className="font-['DM_Mono'] text-xs font-bold text-[#111827]">{client.rev}</p>
                  <p className="text-[10px] text-[#6B7280]">total</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-4 pb-8 flex justify-center">
          <button className="text-[#6B7280] text-sm font-semibold hover:text-[#111827]">
            Add your first client →
          </button>
        </div>

      </div>
    </AppLayout>
  );
}
