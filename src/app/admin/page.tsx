"use client";

import DashboardLayout from "@/components/Dashboard/DashboardLayout";
import DrawEngine from "@/components/Dashboard/DrawEngine";
import { Users, Heart, Trophy, FileSearch, ShieldCheck } from "lucide-react";

export default function AdminPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-10">
        {/* Admin Stats */}
        <div className="grid grid-cols-4 gap-6">
          <div className="glass p-8 flex flex-col items-center text-center">
            <Users size={32} className="text-blue-400 mb-4" />
            <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">Total Users</p>
            <h4 className="text-3xl font-black">12,450</h4>
          </div>
          <div className="glass p-8 flex flex-col items-center text-center">
            <Heart size={32} className="text-red-500 mb-4" />
            <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">Donations</p>
            <h4 className="text-3xl font-black">$1.2M</h4>
          </div>
          <div className="glass p-8 flex flex-col items-center text-center">
            <Trophy size={32} className="text-accent mb-4" />
            <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">Pool Ready</p>
            <h4 className="text-3xl font-black">$45K</h4>
          </div>
          <div className="glass p-8 flex flex-col items-center text-center">
            <FileSearch size={32} className="text-purple-400 mb-4" />
            <p className="text-[10px] font-black uppercase opacity-40 tracking-widest mb-1">Verifications</p>
            <h4 className="text-3xl font-black">12</h4>
          </div>
        </div>

        {/* Draw Engine */}
        <DrawEngine />

        {/* Verification List */}
        <div className="glass p-10">
          <h3 className="text-xl font-bold mb-8">Pending Prize Verifications</h3>
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex justify-between items-center p-6 bg-white bg-opacity-5 rounded-2xl border border-white border-opacity-5">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-black text-accent border border-accent border-opacity-20">U{i}</div>
                  <div>
                    <div className="font-bold text-lg">User {i} - Match 4 Winner</div>
                    <div className="text-xs opacity-40">Verification ID: #V-2026-00{i} • Submitted 2h ago</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="btn-outline px-4 py-2 text-sm bg-blue-500 bg-opacity-10 border-blue-500 border-opacity-20 text-blue-400">View Proof</button>
                  <button className="btn-accent px-6 py-2 text-sm shadow-xl flex items-center gap-2">
                     <ShieldCheck size={16} /> Verify & Pay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
