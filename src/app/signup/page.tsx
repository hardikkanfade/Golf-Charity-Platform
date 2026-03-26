"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Heart, User, Mail, Lock } from "lucide-react";
import Link from "next/link";

const CHARITIES = [
  { id: "1", name: "Red Cross International", category: "Medical" },
  { id: "2", name: "Green Earth Foundation", category: "Environment" },
  { id: "3", name: "Save the Children", category: "Children" },
];

export default function Signup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    charityId: "1",
    plan: "monthly"
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="flex h-screen items-center justify-center p-6">
      <div className="signup-card glass p-10 relative">
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1 flex-1 rounded-full ${step >= s ? 'bg-accent' : 'bg-white bg-opacity-10'}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h2 className="text-3xl font-bold mb-2">Create Account</h2>
                <p className="text-sm">Start your journey with Digital Heroes Golf.</p>
              </div>
              
              <div className="input-group">
                <User size={18} className="icon" />
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="input-group">
                <Mail size={18} className="icon" />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="input-group">
                <Lock size={18} className="icon" />
                <input 
                  type="password" 
                  placeholder="Create Password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
              <button onClick={nextStep} className="btn-accent w-full py-4 mt-2">
                Next Step <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h2 className="text-3xl font-bold mb-2">Select a Charity</h2>
                <p className="text-sm">Support a cause close to your heart.</p>
              </div>
              
              <div className="flex flex-col gap-3">
                {CHARITIES.map((c) => (
                  <div 
                    key={c.id} 
                    onClick={() => setFormData({...formData, charityId: c.id})}
                    className={`p-4 rounded-xl cursor-pointer border flex justify-between items-center transition-all ${formData.charityId === c.id ? 'border-accent bg-accent bg-opacity-5' : 'border-white border-opacity-10'}`}
                  >
                    <div>
                      <div className="font-bold">{c.name}</div>
                      <div className="text-xs opacity-60">{c.category}</div>
                    </div>
                    {formData.charityId === c.id && <Heart size={18} fill="var(--accent)" color="var(--accent)" />}
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button onClick={prevStep} className="btn-outline flex-1 py-4">
                  Back
                </button>
                <button onClick={nextStep} className="btn-accent flex-1 py-4">
                  Next Step <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h2 className="text-3xl font-bold mb-2">Choose Plan</h2>
                <p className="text-sm">Every subscription saves lives.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <div 
                  onClick={() => setFormData({...formData, plan: 'monthly'})}
                  className={`plan-card ${formData.plan === 'monthly' ? 'active' : ''}`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-lg">Monthly Plan</span>
                    <span className="text-accent font-black">$39/mo</span>
                  </div>
                  <p className="text-xs">Cancel anytime. Standard access to all draws.</p>
                </div>

                <div 
                  onClick={() => setFormData({...formData, plan: 'yearly'})}
                  className={`plan-card relative ${formData.plan === 'yearly' ? 'active' : ''}`}
                >
                  <div className="absolute top-0 right-0 bg-accent text-black text-[10px] font-black px-2 py-0.5 rounded-bl-lg">BEST VALUE</div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-lg">Yearly Plan</span>
                    <span className="text-accent font-black">$390/yr</span>
                  </div>
                  <p className="text-xs">Two months free. Priority support.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={prevStep} className="btn-outline flex-1 py-4">
                  Back
                </button>
                <Link href="/dashboard" className="btn-accent flex-1 py-4">
                  Complete Signup <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center text-xs">
          Already have an account? <Link href="/login" className="text-accent font-bold">Login</Link>
        </p>
      </div>
    </div>
  );
}
