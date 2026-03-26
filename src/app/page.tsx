"use client";

import { motion } from "framer-motion";
import { Heart, Trophy, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="container overflow-hidden">
      {/* Hero Section */}
      <section className="flex items-center justify-between h-screen relative py-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-2xl relative z-10"
        >
          <span className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full mb-6 inline-block tracking-widest">
            GOLF FOR GOOD
          </span>
          <h1 className="mb-6">Play for a Higher <span className="text-accent">Purpose.</span></h1>
          <p className="text-xl mb-10 opacity-70">
            Track your progress, enter monthly draws, and support your favorite charities. 
            Because every swing should make a difference.
          </p>
          <div className="flex gap-4">
            <Link href="/signup" className="btn-accent px-10 py-4 text-lg">
              Join the Movement <ArrowRight size={20} />
            </Link>
            <Link href="/charities" className="btn-outline px-10 py-4 text-lg">
              Explore Impact
            </Link>
          </div>
        </motion.div>
        
        <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.15, 1],
              rotate: [0, 10, 0],
              opacity: [0.3, 0.4, 0.3]
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="w-full h-full bg-gradient-to-br from-primary to-accent rounded-full blur-[100px]"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="glass grid grid-cols-3 p-12 -mt-24 mb-32 relative z-20 text-center">
        <div className="flex flex-col items-center gap-2">
          <Heart className="text-accent mb-2" size={32} />
          <h3 className="text-3xl font-black">$124,500+</h3>
          <p className="text-sm uppercase font-bold tracking-wider opacity-60">Raised for Charity</p>
        </div>
        <div className="flex flex-col items-center gap-2 border-x border-white border-opacity-10">
          <Trophy className="text-accent mb-2" size={32} />
          <h3 className="text-3xl font-black">500+</h3>
          <p className="text-sm uppercase font-bold tracking-wider opacity-60">Monthly Winners</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Users className="text-accent mb-2" size={32} />
          <h3 className="text-3xl font-black">12,000+</h3>
          <p className="text-sm uppercase font-bold tracking-wider opacity-60">Active Players</p>
        </div>
      </section>

      {/* Features Heading */}
      <div className="text-center mb-20">
        <h2 className="mb-4">How It Works</h2>
        <p className="max-w-xl mx-auto">Three simple steps to combine your passion for golf with meaningful charitable impact.</p>
      </div>

      <section className="grid grid-cols-3 gap-8 mb-32">
        <div className="glass p-10 hover:translate-y-[-10px] transition-all duration-300">
          <div className="text-5xl font-black opacity-10 mb-4">01</div>
          <h3 className="mb-4">Subscribe</h3>
          <p className="text-sm">Choose a plan that fits your lifestyle. A fixed portion of your fee goes directly to a charity of your choice.</p>
        </div>
        <div className="glass p-10 hover:translate-y-[-10px] transition-all duration-300 border-accent border-opacity-30">
          <div className="text-5xl font-black text-accent opacity-20 mb-4">02</div>
          <h3 className="mb-4 text-accent">Enter Scores</h3>
          <p className="text-sm">Log your Stableford scores after every round. Our rolling 5-score logic keeps your handicap entry accurate and fair.</p>
        </div>
        <div className="glass p-10 hover:translate-y-[-10px] transition-all duration-300">
          <div className="text-5xl font-black opacity-10 mb-4">03</div>
          <h3 className="mb-4">Win & Give</h3>
          <p className="text-sm">Automatically enter monthly draws. Match numbers to win big, while your charity receives guaranteed support.</p>
        </div>
      </section>

      <style jsx>{`
        .bg-gradient-to-br {
          background: linear-gradient(135deg, var(--primary), var(--accent));
        }
        .mx-auto { margin-left: auto; margin-right: auto; }
      `}</style>
    </div>
  );
}
