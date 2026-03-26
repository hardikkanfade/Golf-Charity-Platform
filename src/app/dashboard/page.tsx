"use client";

import DashboardLayout from "@/components/Dashboard/DashboardLayout";
import ScoreManager from "@/components/Dashboard/ScoreManager";
import { CreditCard, Heart, Trophy, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const mockScores = [
    { id: "1", score: 38, date: "2026-03-20" },
    { id: "2", score: 34, date: "2026-03-15" },
    { id: "3", score: 41, date: "2026-03-10" },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="col-span-8 flex flex-col gap-8">
          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-6">
            <div className="glass p-6 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white mb-4">
                <CreditCard size={20} />
              </div>
              <p className="text-[10px] font-bold uppercase opacity-50 tracking-wider mb-1">Active Plan</p>
              <h4 className="text-xl font-bold">Yearly</h4>
              <p className="text-[10px] opacity-40 mt-1">Renews Mar 2027</p>
            </div>
            
            <div className="glass p-6 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center text-white mb-4">
                <Heart size={20} />
              </div>
              <p className="text-[10px] font-bold uppercase opacity-50 tracking-wider mb-1">Total Impact</p>
              <h4 className="text-xl font-bold">$450.00</h4>
              <p className="text-[10px] opacity-40 mt-1">To UNICEF</p>
            </div>

            <div className="glass p-6 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-black mb-4">
                <Trophy size={20} />
              </div>
              <p className="text-[10px] font-bold uppercase opacity-50 tracking-wider mb-1">Total Winnings</p>
              <h4 className="text-xl font-bold">$1,200.00</h4>
              <p className="text-[10px] opacity-40 mt-1">3 Match Wins</p>
            </div>
          </div>

          <ScoreManager initialScores={mockScores} />
        </div>

        {/* Sidebar Info */}
        <div className="col-span-4 flex flex-col gap-8">
          <div className="glass p-8 bg-gradient-to-br from-primary to-black border-accent border-opacity-20 overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
                <TrendingUp size={20} className="text-accent" /> Next Draw
              </h3>
              <div className="bg-black bg-opacity-50 p-6 rounded-2xl mb-6 text-center">
                <span className="text-3xl font-black text-white block">15d:04h:22m</span>
                <p className="text-[10px] font-bold text-accent uppercase tracking-widest mt-2">MARCH PRIZE POOL EST. $45K</p>
              </div>
              <button className="btn-accent w-full group">
                Purchase Tickets <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <Trophy size={140} className="absolute -right-12 -bottom-12 opacity-5 text-accent rotate-12" />
          </div>

          <div className="glass p-8">
            <h3 className="text-lg font-bold mb-6">Active Charity</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-red-600 font-black text-xl shadow-lg">
                UN
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">UNICEF International</p>
                <p className="text-xs opacity-50">10% of every payment</p>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed mb-6">
              UNICEF works in over 190 countries and territories to save children's lives, to defend their rights.
            </p>
            <Link href="/dashboard/charity" className="btn-outline w-full block text-center text-sm">
              Change Charity
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .col-span-8 { grid-column: span 8; }
        .col-span-4 { grid-column: span 4; }
        .bg-gradient-to-br { background: linear-gradient(135deg, var(--primary), #000); }
      `}</style>
    </DashboardLayout>
  );
}
