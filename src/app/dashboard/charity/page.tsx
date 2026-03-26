"use client";

import DashboardLayout from "@/components/Dashboard/DashboardLayout";
import CharitySelector from "@/components/Dashboard/CharitySelector";
import { Heart } from "lucide-react";

export default function CharityDashboard() {
  return (
    <DashboardLayout>
      <div className="charity-dashboard max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Heart size={24} className="text-red-500" />
          <h2 className="text-2xl font-bold">My Charitable Impact</h2>
        </div>
        
        <CharitySelector />
      </div>
    </DashboardLayout>
  );
}
