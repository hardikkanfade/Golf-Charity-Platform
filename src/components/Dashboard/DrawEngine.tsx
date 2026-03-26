"use client";

import { useState } from "react";
import { Play, Send, AlertCircle, CheckCircle } from "lucide-react";

export default function DrawEngine() {
  const [logic, setLogic] = useState<"random" | "algorithmic">("random");
  const [simulationResults, setSimulationResults] = useState<any>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isPublished, setIsPublished] = useState(false);

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const numbers = Array.from({ length: 5 }, () => Math.floor(Math.random() * 45) + 1);
      setSimulationResults({
        winningNumbers: numbers,
        participants: 12450,
        winners: { match5: 0, match4: 12, match3: 450 },
        prizePool: { total: 45000, match5Pool: 18000, match4Pool: 15750, match3Pool: 11250 }
      });
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="glass p-10">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-2xl font-bold">Monthly Draw Engine</h2>
          <p className="text-sm opacity-60">Generate and verify monthly draw results.</p>
        </div>
        <div className="flex gap-4">
          <div className="input-group">
            <select 
              value={logic} 
              onChange={(e) => setLogic(e.target.value as any)}
              className="bg-transparent text-white border-none py-2 px-1 outline-none text-sm font-bold"
            >
              <option value="random">Random Logic</option>
              <option value="algorithmic">Weighted Algo</option>
            </select>
          </div>
          <button 
            onClick={runSimulation} 
            disabled={isSimulating}
            className="btn-primary-small btn-accent"
          >
            {isSimulating ? "Processing..." : <><Play size={16} /> Run Sim</>}
          </button>
        </div>
      </div>

      {simulationResults && (
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 p-8 bg-white bg-opacity-5 rounded-3xl border border-white border-opacity-5">
            <p className="text-[10px] font-black opacity-40 uppercase tracking-[4px] mb-6">Winning Combination</p>
            <div className="flex gap-4 mb-10">
              {simulationResults.winningNumbers.map((n: number, i: number) => (
                <div key={i} className="w-16 h-16 rounded-full bg-accent text-black flex items-center justify-center text-2xl font-black shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                  {n}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-10">
              <div className="p-4 bg-black bg-opacity-30 rounded-2xl">
                <p className="text-[10px] opacity-40 uppercase font-black mb-1">Participants</p>
                <p className="text-2xl font-black">{simulationResults.participants.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-black bg-opacity-30 rounded-2xl">
                <p className="text-[10px] opacity-40 uppercase font-black mb-1">Total Prize Pool</p>
                <p className="text-2xl font-black text-green-400">${simulationResults.prizePool.total.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-black bg-opacity-30 rounded-2xl">
                <p className="text-[10px] opacity-40 uppercase font-black mb-1">Match 5 Winners</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-black">{simulationResults.winners.match5}</p>
                  {simulationResults.winners.match5 === 0 && <span className="bg-yellow-500 bg-opacity-10 text-yellow-500 text-[10px] px-2 py-0.5 rounded font-black">JACKPOT ROLLOVER</span>}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-8 glass p-8">
            <h3 className="text-lg font-bold mb-6">Prize Distribution</h3>
            <div className="flex flex-col gap-4">
              {[
                { tier: "5 Matches", share: "40%", pool: "$18,000", winners: simulationResults.winners.match5 },
                { tier: "4 Matches", share: "35%", pool: "$15,750", winners: simulationResults.winners.match4 },
                { tier: "3 Matches", share: "25%", pool: "$11,250", winners: simulationResults.winners.match3 }
              ].map((t, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-white bg-opacity-5 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center font-bold text-accent">{5-i}</div>
                    <div className="font-bold">{t.tier}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-black text-accent">{t.pool}</div>
                    <div className="text-[10px] opacity-40">{t.winners} Winners ({t.share})</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-4 flex flex-col gap-4">
            <div className="p-8 bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-20 rounded-3xl">
              <div className="flex gap-2 items-center text-blue-400 mb-4">
                <AlertCircle size={20} />
                <span className="font-black text-xs uppercase tracking-widest">Action Required</span>
              </div>
              <p className="text-xs opacity-70 mb-8 leading-relaxed">
                Confirm results to publish to the platform. Winners will be automatically recorded and notified in their dashboards.
              </p>
              <button 
                onClick={() => setIsPublished(true)} 
                disabled={isPublished}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${isPublished ? 'bg-green-500 text-black' : 'bg-blue-600 text-white'}`}
              >
                {isPublished ? <><CheckCircle size={18} /> Published</> : <><Send size={18} /> Publish Results</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
