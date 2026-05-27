"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function AuthenticationGateway() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const errorParam = searchParams.get("error");
    if (errorParam === "INVALID_PAYLOAD") {
      setErrorMessage("MALFORMED REQUEST: Missing authentication context vectors.");
    } else if (errorParam === "TOKEN_EXPIRED") {
      setErrorMessage("SECURITY FAULT: Magic Link signature token has expired or already consumed.");
    } else if (errorParam === "DATABASE_FAULT") {
      setErrorMessage("DATABASE FAULT: Failed to complete transaction ledger updates.");
    }
  }, [searchParams]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || isLoading) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/auth/magic-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!response.ok) {
        throw new Error("Pipeline initialization failed.");
      }

      setIsSubmitted(true);
    } catch (err) {
      setErrorMessage("TRANSMISSION ERROR: Failed to route magic link to infrastructure node.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#07090C] flex flex-col items-center justify-center px-4 font-mono text-white">
      <div className="absolute inset-0 bg-[radial-gradient(#1F262E_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-lg font-black tracking-[0.3em] uppercase text-[#00F0FF]">MASTER HAUL</h1>
          <p className="text-[9px] uppercase tracking-widest text-slate-500 mt-1">Sovereign Logistics Terminal Entry</p>
        </div>

        {errorMessage && (
          <div className="mb-4 border border-red-500/30 bg-red-950/20 p-3 text-[11px] text-red-400 rounded-sm">
            ❌ {errorMessage}
          </div>
        )}

        <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] p-8 shadow-2xl relative">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent" />

          {!isSubmitted ? (
            <form onSubmit={handleAuthSubmit} className="space-y-6">
              <div>
                <div className="text-center mb-4">
                  <h2 className="text-xs uppercase tracking-wider text-slate-400 font-bold">:: Terminal Gateway Access</h2>
                </div>
                <label className="block text-[10px] uppercase tracking-widest text-slate-500 mb-1.5">Operational Routing Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@masterhaul.secure"
                  disabled={isLoading}
                  className="w-full rounded-sm border border-[#1F262E] bg-[#07090C] px-4 py-3 text-xs text-white placeholder-slate-700 focus:border-[#00F0FF] focus:outline-hidden transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center rounded-sm bg-[#00F0FF] text-black py-3 text-xs font-black uppercase tracking-widest hover:bg-[#00D8E6] disabled:bg-slate-800 disabled:text-slate-500 cursor-pointer"
              >
                {isLoading ? "INITIALIZING_HANDSHAKE..." : "Request Access Vector"}
              </button>
            </form>
          ) : (
            <div className="text-center py-4">
              <span className="block text-3xl mb-3 animate-pulse">📡</span>
              <h2 className="text-sm font-black uppercase tracking-wider text-[#00F0FF]">Link Dispatched</h2>
              <p className="mt-3 font-sans text-xs text-slate-300 leading-relaxed">
                If the identity vector matches system access clearances or runs a new initialization stack, a single-use handshake link has been routed to <span className="text-white font-mono font-bold">{email}</span>.
              </p>
              <button onClick={() => setIsSubmitted(false)} className="mt-6 text-[10px] text-slate-500 hover:text-[#00F0FF] underline underline-offset-2 transition-colors">
                Modify entry address
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}