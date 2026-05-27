"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useLogistics } from "@/context/LogisticsContext";
import { SecureHub, SecurityTier } from "@/config/hubsRegistry";

const continents = ["Africa", "North America", "South America", "Europe", "Asia", "Oceania"] as const;

export default function ManifestBooking() {
  const router = useRouter();
  
  const {
    selectedTier, setSelectedTier,
    weight, setWeight,
    originHub, setOriginHub,
    destHub, setDestHub,
    homeDelivery, setHomeDelivery,
    distance, setDistance,
    calculateTotalUsd
  } = useLogistics();

  const [activeSelectionTarget, setActiveSelectionTarget] = useState<"from" | "to">("from");
  const [selectedContinent, setSelectedContinent] = useState<typeof continents[number]>("Africa");
  
  const [allHubs, setAllHubs] = useState<SecureHub[]>([]);
  const [securityTiers, setSecurityTiers] = useState<SecurityTier[]>([]);
  const [isHubsLoading, setIsHubsLoading] = useState<boolean>(true);
  const [isTiersLoading, setIsTiersLoading] = useState<boolean>(true);
  const [systemError, setSystemError] = useState<string | null>(null);

  // Thread 1: Single-fire Initialization for Security Tiers
  useEffect(() => {
    async function fetchSecurityTiers() {
      try {
        setIsTiersLoading(true);
        const response = await fetch("/api/services");
        if (!response.ok) throw new Error("Security services registry rejected access parameters.");
        
        const data = await response.json();
        const rawTiersList = Array.isArray(data) ? data : data.services || [];
        
        const normalizedTiers: SecurityTier[] = rawTiersList.map((tier: any) => ({
          id: tier._id,
          title: tier.title,
          ratePerKg: tier.ratePerKg,
          ratePerKm: tier.ratePerKm
        }));

        setSecurityTiers(normalizedTiers);

        if (normalizedTiers.length > 0 && !selectedTier) {
          setSelectedTier(normalizedTiers[0]);
        }
      } catch (err: any) {
        setSystemError(err.message || "Failed initializing peripheral security streams.");
      } finally {
        setIsTiersLoading(false);
      }
    }

    fetchSecurityTiers();
  }, []);

  // Thread 2: Geolocation Routing Matrix Ingestion
  useEffect(() => {
    async function fetchHubsMatrix() {
      try {
        setIsHubsLoading(true);
        const response = await fetch("/api/hubs");
        if (!response.ok) throw new Error("Central topology registry rejected matrix access.");

        const data = await response.json();
        const rawHubsList = Array.isArray(data) ? data : data.hubs || [];

        const normalizedHubs: SecureHub[] = rawHubsList.map((hub: any) => ({
          id: hub._id,
          code: hub.code,
          name: hub.name,
          country: hub.country,
          continent: hub.continent as SecureHub["continent"], 
          mapCoords: {
            x: hub.mapCordinates?.x ?? 0,
            y: hub.mapCordinates?.y ?? 0
          }
        }));

        setAllHubs(normalizedHubs);
      } catch (err: any) {
        setSystemError(err.message || "Failed initializing transport tunnel vectors.");
      } finally {
        setIsHubsLoading(false);
      }
    }

    fetchHubsMatrix();
  }, []);

  const groupedHubsByCountry = useMemo(() => {
    const matched = allHubs.filter(h => h.continent && h.continent.toLowerCase() === selectedContinent.toLowerCase());
    const groups: Record<string, SecureHub[]> = {};
    matched.forEach(hub => {
      if (!groups[hub.country]) groups[hub.country] = [];
      groups[hub.country].push(hub);
    });
    return groups;
  }, [allHubs, selectedContinent]);

  const handleHubNodeClick = (hub: SecureHub) => {
    if (activeSelectionTarget === "from") {
      if (destHub && hub.id === destHub.id) return;
      setOriginHub(hub);
      setActiveSelectionTarget("to");
    } else {
      if (originHub && hub.id === originHub.id) return;
      setDestHub(hub);
    }
  };

  const handleProceedToCheckout = () => {
    router.push("/booking/checkout");
  };

  useEffect(() => {
    if (!originHub?.mapCoords || !destHub?.mapCoords) return;
    const dx = originHub.mapCoords.x - destHub.mapCoords.x;
    const dy = originHub.mapCoords.y - destHub.mapCoords.y;
    setDistance(Math.floor(Math.sqrt(dx * dx + dy * dy) * 145) + 800);
  }, [originHub, destHub, setDistance]);

  const isGlobalSystemLoading = isHubsLoading || isTiersLoading;

  return (
    <div className="bg-[#0D0F12] border-2 border-[#1F262E] p-4 md:p-10 relative shadow-2xl max-w-7xl mx-auto text-slate-200 font-mono">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Control Plane Panel */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h3 className="text-2xl text-white font-bold tracking-tight">// CRITICAL MANIFEST COMPILER</h3>
            <p className="text-xs text-slate-500 mt-1">Single collection payload router mapped directly to target continent arrays.</p>
          </div>

          {systemError && (
            <div className="p-4 bg-red-950/10 border border-red-900 text-red-400 text-xs rounded">
              ⚠️ SYSTEM_ERROR_ALERT: {systemError}
            </div>
          )}

          {/* Security Envelope Tier */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block">01 // Security Envelope Tier</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {isTiersLoading ? (
                <div className="col-span-3 py-4 text-center text-slate-600 text-xs animate-pulse border border-slate-900 bg-black/40">
                  FETCHING SECURITY ENVELOPE TIERS...
                </div>
              ) : (
                securityTiers.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={`p-4 border text-left text-xs transition-all cursor-pointer ${selectedTier?.id === tier.id ? "border-[#00F0FF] bg-[#00F0FF]/10 text-white" : "border-slate-800 bg-[#13171C] text-slate-500"}`}
                  >
                    <div className="font-bold uppercase tracking-tight">
                      {tier.title?.includes("//") ? tier.title.split("//")[1]?.trim() : tier.title || "UNKNOWN TIER"}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Matrix Controls & Node Picker */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block">02 // Continent Sub-Array Matrix</label>
              <div className="flex bg-[#07090C] border border-slate-800 p-1 rounded text-[10px]">
                <button type="button" onClick={() => setActiveSelectionTarget("from")} className={`px-2 py-1 cursor-pointer transition-all ${activeSelectionTarget === "from" ? "bg-[#00F0FF] text-black font-bold" : "text-slate-400"}`}>
                  FROM ({originHub?.code ? originHub.code.split("-")[1] || originHub.code : "NONE"})
                </button>
                <button type="button" onClick={() => setActiveSelectionTarget("to")} className={`px-2 py-1 cursor-pointer transition-all ${activeSelectionTarget === "to" ? "bg-[#FF2E93] text-white font-bold" : "text-slate-400"}`}>
                  TO ({destHub?.code ? destHub.code.split("-")[1] || destHub.code : "NONE"})
                </button>
              </div>
            </div>

            {/* Continents Navigation Row */}
            <div className="flex flex-wrap gap-1 bg-[#13171C] border border-slate-800 p-1 text-[10px]">
              {continents.map((continent) => (
                <button
                  key={continent}
                  type="button"
                  onClick={() => setSelectedContinent(continent)}
                  className={`px-3 py-1.5 transition-colors cursor-pointer ${selectedContinent === continent ? "bg-slate-800 text-white font-bold border border-slate-700" : "text-slate-500 hover:text-slate-300"}`}
                >
                  {continent.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Structured Country and Hub Groups Display Panel */}
            <div className="space-y-4 max-h-80 overflow-y-auto bg-[#07090C] border border-slate-800 p-4 text-xs rounded">
              {isHubsLoading ? (
                <div className="py-8 text-center text-slate-500 text-[11px] animate-pulse tracking-widest">
                  ⏳ TUNNELING INTO SECURE GEOLOCATION CORE ARRAY...
                </div>
              ) : Object.keys(groupedHubsByCountry).length === 0 ? (
                <div className="py-8 text-center text-slate-600 text-[11px] uppercase">
                  No secure hubs verified inside this deployment sector.
                </div>
              ) : (
                Object.entries(groupedHubsByCountry).map(([country, hubs]) => (
                  <div key={country} className="space-y-1.5">
                    <div className="text-[10px] text-slate-500 font-bold tracking-wider uppercase border-b border-slate-900 pb-1">{country}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {hubs.map((hub) => {
                        const isOrigin = originHub?.id === hub.id;
                        const isDest = destHub?.id === hub.id;
                        return (
                          <button
                            key={hub.id}
                            type="button"
                            onClick={() => handleHubNodeClick(hub)}
                            className={`p-2 border text-left flex justify-between items-center transition-colors text-[11px] cursor-pointer ${
                              isOrigin ? "border-[#00F0FF] bg-[#00F0FF]/5 text-white" : isDest ? "border-[#FF2E93] bg-[#FF2E93]/5 text-white" : "border-slate-900 bg-[#0A0D11] text-slate-400 hover:border-slate-800"
                            }`}
                          >
                            <span>[{hub.code}] {hub.name}</span>
                            {isOrigin && <span className="text-[9px] text-[#00F0FF] px-1 bg-[#00F0FF]/10 font-bold">FROM</span>}
                            {isDest && <span className="text-[9px] text-[#FF2E93] px-1 bg-[#FF2E93]/10 font-bold">TO</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Delivery Configuration Option Box */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div onClick={() => setHomeDelivery(false)} className={`p-4 border cursor-pointer transition-all select-none ${!homeDelivery ? "border-[#00F0FF] bg-[#00F0FF]/5" : "border-slate-800 opacity-40"}`}>
              <div className="font-bold text-white uppercase">Terminal Pickup Node</div>
            </div>
            <div onClick={() => setHomeDelivery(true)} className={`p-4 border cursor-pointer transition-all select-none ${homeDelivery ? "border-[#FF2E93] bg-[#FF2E93]/5" : "border-slate-800 opacity-40"}`}>
              <div className="font-bold text-white uppercase">Home Escort Convoy</div>
            </div>
          </div>

          {/* Volumetric Mass Scale */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-400">
              <span>04 // VOLUMETRIC METRIC SCALE</span>
              <span className="text-white">{weight ?? 10} KG</span>
            </div>
            <input type="range" min="10" max="1000" value={weight ?? 10} onChange={(e) => setWeight(parseInt(e.target.value))} className="w-full accent-[#00F0FF] bg-slate-900 cursor-pointer" />
          </div>
        </div>

        {/* Right Preview Pane & Action Trigger */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#13171C] border border-slate-800 p-6 space-y-4 text-xs">
            <span className="text-[10px] text-[#00F0FF] font-bold block">// TELEMETRY LEDGER PREVIEW</span>
            <div className="grid grid-cols-2 gap-2 text-[11px] bg-black p-3 border border-slate-900">
              <div>FROM: <span className="text-[#00F0FF] font-bold">{originHub?.code || "UNSET"}</span></div>
              <div>TARGET: <span className="text-[#FF2E93] font-bold">{destHub?.code || "UNSET"}</span></div>
              <div className="mt-2 col-span-2">DISTANCE: <span className="text-white font-bold">{originHub && destHub ? `${distance} KM` : "AWAITING COORDS"}</span></div>
            </div>
            <div className="text-center bg-black/60 p-4 border border-slate-900">
              <span className="text-[10px] text-slate-500 block">ESTIMATED VALUATION</span>
              <div className="text-xl text-white font-black mt-1">
                {originHub && destHub && selectedTier ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(calculateTotalUsd()) : "$0.00"}
              </div>
            </div>
          </div>

          {/* Direct Proceed Execution Frame */}
          <div className="bg-[#13171C] border border-slate-800 p-6 space-y-4">
            <span className="text-[10px] text-[#FF2E93] font-bold block">// MANIFEST ROUTING STACK READY</span>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Once routing vertices match system network targets, proceed to serialize the matrix metrics layout and pass calculations parameters directly down to terminal steps.
            </p>

            <button
              type="button"
              disabled={!originHub || !destHub || isGlobalSystemLoading}
              onClick={handleProceedToCheckout}
              className="w-full py-3.5 text-center text-xs font-black uppercase tracking-widest border border-[#00F0FF] bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-black transition-all disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer font-mono"
            >
              Compile Manifest Parameters →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}