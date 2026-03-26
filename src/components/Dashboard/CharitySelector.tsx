"use client";

import { useState } from "react";
import { Search, Heart } from "lucide-react";

const CHARITIES = [
  { id: "1", name: "Red Cross International", category: "Medical", description: "Providing emergency assistance, disaster relief, and health education worldwide." },
  { id: "2", name: "Green Earth Foundation", category: "Environment", description: "Reforestation projects and ocean cleanup initiatives across five continents." },
  { id: "3", name: "Save the Children", category: "Children", description: "Working to give children a healthy start and the opportunity to learn." },
  { id: "4", name: "Animal Rescue League", category: "Animals", description: "Dedicated to providing shelter and care for unwanted and abused animals." },
];

export default function CharitySelector() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCharity, setSelectedCharity] = useState(CHARITIES[0]);
  const [percentage, setPercentage] = useState(10);

  const filtered = CHARITIES.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-10">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold mb-1">Impact Directory</h3>
          <p className="text-xs opacity-50 font-bold uppercase tracking-widest">Select your cause</p>
        </div>
        <div className="input-group w-80">
          <Search size={18} className="icon" />
          <input 
            type="text" 
            placeholder="Search causes..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {filtered.map((c) => (
          <div 
            key={c.id} 
            onClick={() => setSelectedCharity(c)}
            className={`glass p-8 cursor-pointer transition-all duration-300 relative overflow-hidden group ${selectedCharity.id === c.id ? 'border-accent border-opacity-40 bg-accent bg-opacity-5' : 'hover:border-white hover:border-opacity-10'}`}
          >
            <div className="flex justify-between items-start mb-6">
              <span className="bg-white bg-opacity-5 text-[10px] font-black px-3 py-1 rounded border border-white border-opacity-10 tracking-widest">{c.category}</span>
              {selectedCharity.id === c.id && <Heart size={20} className="text-accent" fill="var(--accent)" />}
            </div>
            <h4 className="text-xl font-bold mb-3">{c.name}</h4>
            <p className="text-sm opacity-60 leading-relaxed mb-4">{c.description}</p>
          </div>
        ))}
      </div>

      <div className="glass p-10 bg-gradient-to-r from-primary to-black border-accent border-opacity-20">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h4 className="text-xl font-bold mb-1">Contribution Settings</h4>
            <p className="text-sm opacity-50">Currently supporting <span className="text-accent font-black">{selectedCharity.name}</span></p>
          </div>
          <div className="flex items-center gap-3 bg-black bg-opacity-40 p-2 rounded-2xl border border-white border-opacity-5">
            {[10, 15, 20].map((p) => (
              <button 
                key={p}
                onClick={() => setPercentage(p)}
                className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${percentage === p ? 'bg-accent text-black shadow-lg scale-105' : 'opacity-40 hover:opacity-100'}`}
              >
                {p}%
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white bg-opacity-5 p-8 rounded-3xl border border-white border-opacity-5 flex items-center gap-10">
          <div className="text-center bg-black bg-opacity-30 p-6 rounded-2xl border border-accent border-opacity-20 shadow-inner">
            <span className="text-4xl font-black text-accent block">${(39 * percentage / 100).toFixed(2)}</span>
            <span className="text-[10px] font-black opacity-40 uppercase tracking-[3px] mt-2 block">Monthly Gift</span>
          </div>
          <p className="text-sm opacity-60 leading-relaxed italic">
            "Your choice to contribute {percentage}% of your monthly fee directly supports the {selectedCharity.name}'s mission in {selectedCharity.category.toLowerCase()} relief. You're making a real difference with every round played."
          </p>
        </div>
      </div>

      <style jsx>{`
        .bg-gradient-to-r { background: linear-gradient(90deg, var(--primary), #000); }
      `}</style>
    </div>
  );
}
