import React from "react";
import { AppLayout } from "./_shared/AppLayout";
import { Upload, ChevronRight } from "lucide-react";

export function Settings() {
  return (
    <AppLayout activeTab="profile">
      <div className="flex flex-col">
        
        {/* Profile Header */}
        <div className="bg-white px-5 pt-10 pb-6 border-b border-[#E5E7EB] flex flex-col items-center">
          <div className="w-[72px] h-[72px] rounded-full bg-[#0F73F7] text-white flex items-center justify-center text-2xl font-bold mb-4 shadow-[0_4px_12px_rgba(15,115,247,0.3)]">
            JD
          </div>
          <h1 className="text-xl font-bold text-[#111827] mb-1">James Davidson</h1>
          <p className="text-sm text-[#6B7280] mb-5">james@studio.co</p>
          <button className="px-6 py-2 rounded-[50px] border border-[#0F73F7] text-[#0F73F7] font-bold text-sm hover:bg-[#E8F2FF] transition-colors">
            Edit Profile
          </button>
        </div>

        {/* Stats Row */}
        <div className="bg-white px-5 py-4 border-b border-[#E5E7EB] flex divide-x divider-[#E5E7EB]">
          <div className="flex-1 flex flex-col items-center">
            <span className="font-['DM_Mono'] text-lg font-bold text-[#111827]">24</span>
            <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">Sent</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <span className="font-['DM_Mono'] text-lg font-bold text-[#111827]">18</span>
            <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">Signed</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <span className="font-['DM_Mono'] text-lg font-bold text-[#111827]">12</span>
            <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">Clients</span>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <span className="font-['DM_Mono'] text-lg font-bold text-[#111827]">$84k</span>
            <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">Revenue</span>
          </div>
        </div>

        <div className="p-5 flex flex-col gap-6">
          
          {/* Branding Section */}
          <section>
            <h2 className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4">Branding</h2>
            <div className="bg-white rounded-[16px] p-4 border border-[#E5E7EB] shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-[12px] bg-[#F4F6FA] border border-dashed border-[#6B7280] flex items-center justify-center text-[#6B7280]">
                  <Upload size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#111827]">Company Logo</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">JPG or PNG, max 2MB</p>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm font-bold text-[#111827] mb-2">Brand Color</p>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#0F73F7] ring-2 ring-offset-2 ring-[#0F73F7]"></div>
                  <div className="w-8 h-8 rounded-full bg-[#111827]"></div>
                  <div className="w-8 h-8 rounded-full bg-[#10B981]"></div>
                  <div className="w-8 h-8 rounded-full bg-[#8B5CF6]"></div>
                  <div className="w-8 h-8 rounded-full bg-[#F59E0B]"></div>
                </div>
              </div>

              <div className="bg-[#F4F6FA] rounded-[8px] p-3">
                <p className="text-[10px] text-[#6B7280] uppercase font-bold mb-2">Preview</p>
                <div className="bg-white p-3 rounded shadow-sm border border-[#E5E7EB]">
                  <div className="h-2 w-16 bg-[#0F73F7] rounded-full mb-2"></div>
                  <div className="h-2 w-32 bg-[#E5E7EB] rounded-full"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Account Section */}
          <section>
            <h2 className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4">Account</h2>
            <div className="bg-white rounded-[16px] border border-[#E5E7EB] shadow-sm overflow-hidden flex flex-col divide-y divide-[#E5E7EB]">
              <div className="p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-[#111827]">Email Address</p>
                  <p className="text-sm text-[#6B7280]">james@studio.co</p>
                </div>
              </div>
              <button className="p-4 flex justify-between items-center text-left hover:bg-gray-50">
                <span className="text-sm font-bold text-[#111827]">Change Password</span>
                <ChevronRight size={16} className="text-[#6B7280]" />
              </button>
              <div className="p-4 flex justify-between items-center">
                <span className="text-sm font-bold text-[#111827]">Push Notifications</span>
                <div className="w-11 h-6 bg-[#0F73F7] rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="p-4 flex justify-between items-center">
                <span className="text-sm font-bold text-[#111827]">Email Alerts</span>
                <div className="w-11 h-6 bg-[#0F73F7] rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Billing Section */}
          <section>
            <h2 className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4">Billing</h2>
            <div className="bg-white rounded-[16px] p-4 border border-[#E5E7EB] shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="inline-block bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wide mb-1">Pro Plan</span>
                  <p className="text-sm text-[#6B7280]">Next billing: Jun 1, 2026</p>
                </div>
              </div>
              <button className="w-full bg-[#E8F2FF] text-[#0F73F7] font-bold text-sm py-2.5 rounded-[12px]">
                Upgrade Plan
              </button>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="pt-2">
            <button className="text-sm font-bold text-[#EF4444]">
              Delete Account
            </button>
          </section>

        </div>

      </div>
    </AppLayout>
  );
}
