"use client";

import { useState } from "react";
import { Plus, Calendar, Trophy } from "lucide-react";

interface Score {
  id: string;
  score: number;
  date: string;
}

export default function ScoreManager({ initialScores }: { initialScores: Score[] }) {
  const [scores, setScores] = useState<Score[]>(initialScores);
  const [newScore, setNewScore] = useState<string>("36");
  const [newDate, setNewDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const handleAddScore = () => {
    const scoreVal = parseInt(newScore);
    if (isNaN(scoreVal) || scoreVal < 1 || scoreVal > 45) return;
    
    const scoreObj: Score = {
      id: Math.random().toString(36).substr(2, 9),
      score: scoreVal,
      date: newDate
    };

    const updatedScores = [scoreObj, ...scores].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    ).slice(0, 5);

    setScores(updatedScores);
  };

  return (
    <div className="glass p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-xl font-bold">Latest Scores</h3>
          <p className="text-xs opacity-50 uppercase tracking-widest font-bold">Stableford Index</p>
        </div>
        <div className="bg-primary px-3 py-1 rounded text-[10px] font-black tracking-tighter">ROLLING 5</div>
      </div>

      <div className="grid grid-cols-12 gap-4 mb-10 items-end">
        <div className="col-span-4">
          <label className="text-[10px] font-black opacity-40 uppercase mb-2 block">Score (1-45)</label>
          <div className="input-group">
            <input 
              type="number" 
              value={newScore} 
              onChange={(e) => setNewScore(e.target.value)}
              placeholder="36"
            />
          </div>
        </div>
        <div className="col-span-5">
          <label className="text-[10px] font-black opacity-40 uppercase mb-2 block">Date of Round</label>
          <div className="input-group">
            <input 
              type="date" 
              value={newDate} 
              onChange={(e) => setNewDate(e.target.value)}
            />
          </div>
        </div>
        <div className="col-span-3">
          <button onClick={handleAddScore} className="btn-accent w-full h-[50px]">
             Add <Plus size={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {scores.length === 0 ? (
          <p className="py-12 text-center opacity-30 text-sm italic">No scores logged yet.</p>
        ) : (
          scores.map((s, index) => (
            <div key={s.id} className="flex justify-between items-center p-4 bg-white bg-opacity-5 rounded-xl border border-white border-opacity-5">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-black text-xl text-accent border border-accent border-opacity-20 shadow-lg">
                  {s.score}
                </div>
                <div>
                  <div className="font-bold">Stableford Points</div>
                  <div className="flex items-center gap-1.5 text-xs opacity-40">
                    <Calendar size={12} /> {s.date}
                  </div>
                </div>
              </div>
              {index === 0 && (
                <span className="bg-accent text-black text-[9px] font-black px-2 py-0.5 rounded">LATEST ROUND</span>
              )}
            </div>
          ))
        )}
      </div>
      
      <style jsx>{`
        .col-span-4 { grid-column: span 4; }
        .col-span-5 { grid-column: span 5; }
        .col-span-3 { grid-column: span 3; }
      `}</style>
    </div>
  );
}
