"use client";

import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Login() {
  return (
    <div className="flex h-screen items-center justify-center p-6">
      <div className="signup-card glass p-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
          <p className="text-sm">Login to manage your scores and view draw results.</p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <Mail size={18} className="icon" />
            <input type="email" placeholder="Email Address" />
          </div>
          <div className="input-group">
            <Lock size={18} className="icon" />
            <input type="password" placeholder="Password" />
          </div>
          
          <Link href="/dashboard" className="btn-accent w-full mt-4">
            Login to Dashboard <ArrowRight size={18} />
          </Link>
        </form>

        <p className="mt-8 text-center text-xs">
          Don't have an account? <Link href="/signup" className="text-accent font-bold">Signup</Link>
        </p>
      </div>
    </div>
  );
}
