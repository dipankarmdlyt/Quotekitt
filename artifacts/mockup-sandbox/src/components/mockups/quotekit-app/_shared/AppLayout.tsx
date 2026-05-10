import React, { ReactNode } from "react";
import { Home, FileText, Plus, Users, User } from "lucide-react";

export function AppLayout({ children, activeTab }: { children: ReactNode; activeTab: "home" | "proposals" | "clients" | "profile" }) {
  return (
    <div 
      className="mx-auto w-[390px] min-h-screen bg-[#F4F6FA] relative font-['DM_Sans'] text-[#111827] overflow-hidden flex flex-col"
      style={{
        '--primary': '#0F73F7',
        '--primary-tint': '#E8F2FF',
        '--sky-accent': '#4DA8FF',
        '--background': '#F4F6FA',
        '--surface': '#FFFFFF',
        '--text-primary': '#111827',
        '--text-secondary': '#6B7280',
        '--border': '#E5E7EB',
        '--success': '#10B981',
        '--danger': '#EF4444',
      } as React.CSSProperties}
    >
      <div className="flex-1 overflow-y-auto pb-[90px]">
        {children}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[80px] bg-white border-t border-[#E5E7EB] flex items-center justify-around px-2 z-50 rounded-t-[20px] shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <a href="#" className={`flex flex-col items-center gap-1 w-16 ${activeTab === 'home' ? 'text-[#0F73F7]' : 'text-[#6B7280]'}`}>
          <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-semibold">Home</span>
        </a>
        <a href="#" className={`flex flex-col items-center gap-1 w-16 ${activeTab === 'proposals' ? 'text-[#0F73F7]' : 'text-[#6B7280]'}`}>
          <FileText size={24} strokeWidth={activeTab === 'proposals' ? 2.5 : 2} />
          <span className="text-[10px] font-semibold">Proposals</span>
        </a>
        
        <div className="relative w-14 h-14 flex-shrink-0 flex justify-center">
          <a href="#" className="absolute -top-6 w-[56px] h-[56px] bg-[#0F73F7] rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(15,115,247,0.3)] text-white hover:bg-[#0c5ec7] transition-all active:scale-95">
            <Plus size={28} strokeWidth={2.5} />
          </a>
        </div>

        <a href="#" className={`flex flex-col items-center gap-1 w-16 ${activeTab === 'clients' ? 'text-[#0F73F7]' : 'text-[#6B7280]'}`}>
          <Users size={24} strokeWidth={activeTab === 'clients' ? 2.5 : 2} />
          <span className="text-[10px] font-semibold">Clients</span>
        </a>
        <a href="#" className={`flex flex-col items-center gap-1 w-16 ${activeTab === 'profile' ? 'text-[#0F73F7]' : 'text-[#6B7280]'}`}>
          <User size={24} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
          <span className="text-[10px] font-semibold">Profile</span>
        </a>
      </div>
    </div>
  );
}
