"use client";

import { useState } from "react";
import DashboardLayout from "@/components/Dashboard/DashboardLayout";
import WinnerProofUpload from "@/components/Dashboard/WinnerProofUpload";
import { Trophy, ArrowLeft, History } from "lucide-react";

export default function DrawHistory() {
  const [selectedWinner, setSelectedWinner] = useState<string | null>(null);

  const mockDraws = [
    { id: "DRAW-MAR-26", month: "March 2026", numbers: [5, 12, 18, 22, 45], status: "Published", pool: "$45,000", outcome: "Match 4 Win", prize: "$1,200", won: true },
    { id: "DRAW-FEB-26", month: "February 2026", numbers: [3, 9, 21, 33, 40], status: "Published", pool: "$38,000", outcome: "No Match", prize: "$0", won: false },
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-10 max-w-5xl">
        <div className="flex items-center gap-4">
          <History size={32} className="text-accent" />
          <h2 className="text-3xl font-black">Draw Results & Winnings</h2>
        </div>

        <div className="flex flex-col gap-6">
          {mockDraws.map((draw) => (
            <div key={draw.id} className="glass p-10 relative overflow-hidden group hover:border-accent hover:border-opacity-30 transition-all duration-500">
              <div className="flex justify-between items-start mb-10 relative z-10">
                <div>
                  <h3 className="text-2xl font-black mb-1">{draw.month}</h3>
                  <p className="text-[10px] font-black opacity-30 uppercase tracking-[3px]">{draw.id}</p>
                </div>
                <div className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${draw.won ? "bg-green-500 bg-opacity-10 text-green-500 border border-green-500 border-opacity-20" : "bg-white bg-opacity-5 text-white opacity-40"}`}>
                  {draw.status}
                </div>
              </div>

              <div className="grid grid-cols-12 gap-10 items-end relative z-10">
                <div className="col-span-4">
                  <p className="text-[10px] font-black opacity-40 uppercase tracking-[2px] mb-4">Official Results</p>
                  <div className="flex gap-2">
                    {draw.numbers.map((n, i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-white bg-opacity-5 border border-white border-opacity-10 flex items-center justify-center font-black text-sm">
                        {n}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-5 grid grid-cols-2 gap-8 border-l border-white border-opacity-10 pl-10">
                  <div>
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-[2px] mb-2">Outcome</p>
                    <p className={`text-xl font-black ${draw.won ? "text-accent" : "opacity-60"}`}>{draw.outcome}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-[2px] mb-2">Prize Pool</p>
                    <p className={`text-xl font-black ${draw.won ? "text-green-400" : "opacity-40"}`}>{draw.prize}</p>
                  </div>
                </div>

                {draw.won && (
                  <div className="col-span-3 text-right">
                    <button 
                      onClick={() => setSelectedWinner(draw.id)}
                      className="btn-accent px-8 py-3 w-full"
                    >
                      Claim Prize
                    </button>
                  </div>
                )}
              </div>

              {draw.won && (
                <Trophy size={200} className="absolute -right-20 -bottom-20 opacity-5 text-accent rotate-12 group-hover:rotate-6 transition-all duration-700 pointer-events-none" />
              )}
            </div>
          ))}
        </div>

        {selectedWinner && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black bg-opacity-90 backdrop-blur-xl animate-in fade-in duration-300">
            <div className="w-full max-w-xl">
              <button 
                onClick={() => setSelectedWinner(null)} 
                className="mb-6 text-white opacity-40 hover:opacity-100 flex items-center gap-2 font-bold transition-all"
              >
                <ArrowLeft size={20} /> Close & Return
              </button>
              <WinnerProofUpload winnerId={selectedWinner} />
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .col-span-4 { grid-column: span 4; }
        .col-span-5 { grid-column: span 5; }
        .col-span-3 { grid-column: span 3; }
      `}</style>
    </DashboardLayout>
  );
}
