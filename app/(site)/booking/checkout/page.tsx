"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLogistics } from "@/context/LogisticsContext";

export default function CheckoutTerminal() {
  const router = useRouter();
  const { 
    selectedTier, 
    weight, 
    originHub, 
    destHub, 
    distance, 
    homeDelivery, 
    calculateTotalUsd,
    trackingId,
    setTrackingId
  } = useLogistics();

  // Component States
  const [receiverEmail, setReceiverEmail] = useState("");
  const [orderStatus, setOrderStatus] = useState<"idle" | "compiling">("idle");
  const [apiError, setApiError] = useState<string | null>(null);

  // Early return guard: If routing context state hasn't been compiled yet
  if (!originHub || !destHub || !selectedTier) {
    return (
      <div className="bg-[#0D0F12] border-2 border-[#1F262E] p-10 text-center max-w-7xl mx-auto text-slate-400 font-mono">
        <span className="text-[10px] tracking-widest text-[#FF2E93] uppercase font-bold block mb-2">[AWAITING CORE PARAMETERS]</span>
        <p className="text-xs mb-6">No active route manifest or security tier matrix detected in current session frame.</p>
        <button 
          onClick={() => router.push("/booking")}
          className="px-4 py-2 border border-[#00F0FF] bg-[#00F0FF]/10 text-[#00F0FF] uppercase text-xs font-bold hover:bg-[#00F0FF] hover:text-black transition-all cursor-pointer"
        >
          Return to Manifest Compiler
        </button>
      </div>
    );
  }

  const totalUsd = calculateTotalUsd();

  const handleExecuteManifestOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiverEmail.trim()) {
      setApiError("Receiver email is required to process configuration parameters.");
      return;
    }

    setOrderStatus("compiling");
    setApiError(null);

    const targetPayload = {
      receiverEmail: receiverEmail.trim(),
      fromHubId: originHub.id,
      destinationHubId: destHub.id,
      serviceTierId: selectedTier.id,
      weightKg: Number(weight)
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(targetPayload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to finalize transport manifest configuration.");
      }

      const finalTrackingId = result.data.trackingId;
      
      // 1. Save to global state layer
      setTrackingId(finalTrackingId);
      
      // 2. Immediate fire-and-forget router push passing the tracking ID token
      router.push(`/tracking?id=${finalTrackingId}`);
    } catch (err: any) {
      console.error("ORDER_PLACEMENT_FLAW:", err);
      setApiError(err.message || "An unexpected network layout fault interrupted the compilation stack.");
      setOrderStatus("idle");
    }
  };

  return (
    <div className="bg-[#0D0F12] border-2 border-[#1F262E] p-4 sm:p-6 md:p-10 relative shadow-2xl max-w-7xl mx-auto text-slate-300 font-mono">
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00F0FF]" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FF2E93]" />

      <button 
        onClick={() => router.push("/booking")} 
        disabled={orderStatus === "compiling"}
        className="mb-6 text-[10px] uppercase text-slate-500 hover:text-[#00F0FF] transition-colors disabled:opacity-20 cursor-pointer"
      >
        ← Adjust Route Manifest Parameters
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
        
        {/* Left Column: Contextual Matrix Computations Thermal Receipt */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-[10px] tracking-widest text-[#00F0FF] uppercase font-bold block mb-1">SYSTEM // CALCULATION_MATRIX</span>
            <h3 className="text-xl sm:text-2xl text-white font-bold tracking-tight">Review Volumetric Metrics</h3>
          </div>

          <div className="bg-[#07090C] border border-slate-800 p-5 text-xs relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[linear-gradient(to_right,#1F262E_50%,transparent_50%)] bg-[size:8px_100%]" />
            <div className="text-center space-y-1 py-4 text-slate-400">
              <div className="text-white font-black tracking-widest text-sm">MASTERHAUL LOGISTICS</div>
              <div className="text-[10px]">CONVERSION ENGINE TERMINAL</div>
            </div>

            <div className="border-t border-dashed border-slate-850 my-4" />

            <div className="space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-500">ROUTING VECTOR:</span>
                <span className="text-white font-bold">{originHub.code} → {destHub.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CLEARANCE ARCH:</span>
                <span className="text-white truncate max-w-[180px] text-right">
                  {selectedTier.title?.includes("//") ? selectedTier.title.split("//")[1]?.trim() : selectedTier.title}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">MASS QUANTITY:</span>
                <span className="text-white">{weight} KG</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SPATIAL INDEX:</span>
                <span className="text-white">{distance} KM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">DELIVERY TYPE:</span>
                <span className="text-white">{homeDelivery ? "TACTICAL_ESCORT" : "VAULT_PICKUP"}</span>
              </div>
            </div>

            <div className="border-t border-dashed border-slate-850 my-4" />

            <div className="space-y-1.5 bg-[#13171C] p-3 border border-slate-850">
              <div className="flex justify-between text-slate-400 text-[10px]">
                <span>FIAT VALUATION MATRIX</span>
                <span>USD</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-400 text-[11px]">Total Calculation:</span>
                <span className="text-white font-black text-xl">
                  {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalUsd)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Data Serialization Portal */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleExecuteManifestOrder} className="bg-[#07090C] border border-slate-800 p-6 sm:p-8 space-y-5 rounded-sm">
            <div>
              <span className="text-[10px] tracking-widest text-[#00F0FF] uppercase font-bold block mb-3">// MANIFEST_METADATA</span>
              <label className="block text-[11px] text-slate-400 uppercase tracking-wider mb-2" htmlFor="receiverEmail">
                Receiver Notification Email
              </label>
              <input
                id="receiverEmail"
                type="email"
                required
                placeholder="e.g., jamesbrown@gmail.com"
                value={receiverEmail}
                onChange={(e) => setReceiverEmail(e.target.value)}
                disabled={orderStatus === "compiling"}
                className="w-full bg-[#0D0F12] border border-slate-800 p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#00F0FF] transition-colors"
              />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Submitting updates the metric states, processes cross-field tier weight conversions, and registers the baseline node indices into the production cluster payload.
            </p>

            {apiError && (
              <div className="border border-red-900/50 bg-red-950/20 text-red-400 p-3 text-xs">
                [FAULT] :: {apiError}
              </div>
            )}
            
            <button
              type="submit"
              disabled={orderStatus === "compiling"}
              className="w-full mt-2 py-4 text-center text-xs font-black uppercase tracking-widest border-2 border-[#00F0FF] bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-black transition-all disabled:opacity-50 cursor-pointer"
            >
              {orderStatus === "compiling" ? "COMPILING CONVERSIONS & SAVING STATE..." : "EXECUTE MANIFEST ROUTING ORDER"}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}