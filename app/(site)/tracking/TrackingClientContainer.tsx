// @/app/tracking/TrackingClientContainer.tsx
"use client";

import React, { useState, useEffect } from "react";
import Map, { Marker, NavigationControl, Source, Layer } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

const MAP_THEME_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

interface TelemetryUpdate {
  currentLat: number;
  currentLng: number;
  altitudeMeters: number;
  velocityKmh: number;
  ambientTempC: number;
  completedStepsCount: number;
  statusMessage: string;
}

interface TrackingMilestone {
  id: string;
  title: string;
  description: string;
  status: string;
  timestamp: string | null;
}

interface SeedData {
  id: string;
  trackingId: string;
  senderEmail: string;
  receiverEmail: string;
  fromHubCode: string;
  destinationHubCode: string;
  weightKg: number;
  distanceKm: number;
  cost: number;
  status: string;
  isPaid: boolean;
  paymentVerified: boolean;
  createdAt: string;
  updatedAt: string;
  description: string[]; 
  imageUrls: string[];
  nodes: {
    origin: { code: string; name: string; lat: number; lng: number };
    destination: { code: string; name: string; lat: number; lng: number };
  };
  serviceTier: {
    title: string;
    tag: string;
    ratePerKg: number;
    ratePerKm: number;
  };
  milestones: TrackingMilestone[];
}

type SettlementStatus = 
  | "AWAITING_PAYMENT" 
  | "PENDING_VERIFICATION" 
  | "PAID" 
  | "COLLECTED" 
  | "COLLECTION_VERIFIED";

type SupportedAsset = "SOL" | "ETH" | "BTC" | "USDT_TRON" | "USDT_ETH";

interface AssetConfig {
  name: string;
  ticker: string;
  networkName: string;
  protocol: string;
  address: string;
  mockConversionRate: number; 
}

const ASSET_REGISTRY: Record<SupportedAsset, AssetConfig> = {
  SOL: {
    name: "Solana",
    ticker: "SOL",
    networkName: "Solana Mainnet Beta",
    protocol: "Native",
    address: "7xKXvS2gM1Z9pA6Wb3uN9pQ4rX8sY2tW1vB8uN9p",
    mockConversionRate: 0.00588 
  },
  ETH: {
    name: "Ethereum",
    ticker: "ETH",
    networkName: "Ethereum Mainnet",
    protocol: "Native",
    address: "0x71C27911F06807CD7A6B1D90A65F5F3A99418460",
    mockConversionRate: 0.00029 
  },
  BTC: {
    name: "Bitcoin",
    ticker: "BTC",
    networkName: "Bitcoin Network",
    protocol: "Native",
    address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    mockConversionRate: 0.000011 
  },
  USDT_TRON: {
    name: "Tether USD",
    ticker: "USDT",
    networkName: "Tether / Tron Network",
    protocol: "TRC-20",
    address: "TX9rXtZ7wQpA6Wb3uN9pQ4rX8sY2tW1vB8",
    mockConversionRate: 1.00 
  },
  USDT_ETH: {
    name: "Tether USD",
    ticker: "USDT",
    networkName: "Ethereum Mainnet",
    protocol: "ERC-20",
    address: "0x3829A65F5F3A9941846071C27911F06807CD7A6B",
    mockConversionRate: 1.00
  }
};

export function TrackingClientContainer({ seed }: { seed: SeedData }) {
  const trackingNumber = seed.trackingId || "PENDING";
  const securityTierTitle = seed.serviceTier?.title || "LEVEL 1 STANDARD";
  const nodes = seed.nodes;

  const [selectedAssetKey, setSelectedAssetKey] = useState<SupportedAsset>("USDT_TRON");
  const currentAsset = ASSET_REGISTRY[selectedAssetKey];
  const [copied, setCopied] = useState<boolean>(false);
  const [settlementState, setSettlementState] = useState<SettlementStatus>(
    (() => {
      let stat = 0;
      if (seed.isPaid && seed.paymentVerified) {
        stat = 2;
      } else if (seed.isPaid && !seed.paymentVerified) {
        stat = 1;
      }
      
      switch (stat) {
        case 2:
          return "PAID";
        case 1:
          return "PENDING_VERIFICATION";
        default:
          return "AWAITING_PAYMENT";
      }
    })()
  );

  const [showIdentityInput, setShowIdentityInput] = useState<boolean>(false);
  const currentStepIndex = seed.milestones.findIndex(m => m.status === "CURRENT") + 1;

  // Modal State for Image Previews
  const [activeImageUrl, setActiveImageUrl] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState<TelemetryUpdate>({
    currentLat: nodes.origin.lat,
    currentLng: nodes.origin.lng,
    altitudeMeters: currentStepIndex >= 3 ? 8200 : 0,
    velocityKmh: currentStepIndex >= 3 ? 450 : 0,
    ambientTempC: currentStepIndex >= 3 ? -12 : 28,
    completedStepsCount: currentStepIndex > 0 ? currentStepIndex : 1,
    statusMessage: seed.status || "TRANSIT VECTOR ACTIVE // SIGNALS NORMAL"
  });

  const [txIdentityInput, setTxIdentityInput] = useState<string>(
    seed.isPaid && !seed.paymentVerified ? "VERIFICATION_PENDING" : ""
  );
  const [payerWalletInput, setPayerWalletInput] = useState<string>("");
  const [isProcessingAction, setIsProcessingAction] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>("HYDRATED");
  const [apiError, setApiError] = useState<string | null>(null);

  const [mapViewport, setMapViewport] = useState({
    latitude: nodes.origin.lat,
    longitude: nodes.origin.lng,
    zoom: 3.5
  });

  useEffect(() => {
    if (!seed.trackingId) return;
    const POLL_INTERVAL_MS = 6000;

    const executeTelemetrySync = async () => {
      setIsSyncing(true);
      try {
        const response = await fetch(`/api/tracking-telemetry?id=${seed.trackingId}&step=${telemetry.completedStepsCount}`);
        if (response.ok) {
          const updatedData: TelemetryUpdate = await response.json();
          setTelemetry(updatedData);
          setMapViewport(prev => ({
            ...prev,
            latitude: updatedData.currentLat,
            longitude: updatedData.currentLng
          }));
        }
      } catch (err) {
        console.error("TELEMETRY_INGESTION_FAULT:", err);
      } finally {
        setLastSyncTime(new Date().toTimeString().split(" ")[0]);
        setIsSyncing(false);
      }
    };

    const daemonTimer = setInterval(executeTelemetrySync, POLL_INTERVAL_MS);
    return () => clearInterval(daemonTimer);
  }, [seed.trackingId, telemetry.completedStepsCount, nodes.origin.lat, nodes.origin.lng]);

  const handleAddressCopy = () => {
    navigator.clipboard.writeText(currentAsset.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const initiatePaymentVerification = () => {
    setIsProcessingAction(true);
    setTimeout(() => {
      setSettlementState("PENDING_VERIFICATION");
      setShowIdentityInput(true);
      setIsProcessingAction(false);
    }, 1200);
  };

  const calculatedCryptoPayout = seed.cost * currentAsset.mockConversionRate;

  const submitTxIdentity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!txIdentityInput.trim() || !payerWalletInput.trim()) return;

    setIsProcessingAction(true);
    setApiError(null);

    let networkFormat = currentAsset.protocol.toLowerCase();
    if (selectedAssetKey === "SOL") networkFormat = "solana";
    if (selectedAssetKey === "BTC") networkFormat = "bitcoin";
    if (networkFormat === "trc-20") networkFormat = "trc";
    if (networkFormat === "erc-20") networkFormat = "erc";
    if (networkFormat === "native" && selectedAssetKey === "ETH") networkFormat = "erc";

    const payload = {
      trackingId: seed.trackingId,
      currency: currentAsset.ticker,
      network: networkFormat,
      transactionId: txIdentityInput.trim(),
      amount: Number(calculatedCryptoPayout.toFixed(6)),
      payerWallet: payerWalletInput.trim(),
      paymentWallet: currentAsset.address
    };

    try {
      const response = await fetch("api/payments/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`SERVER_FAULT: ${response.statusText}`);
      }

      window.location.reload();
    } catch (err: any) {
      console.error("PAYMENT_PERSISTENCE_FAULT:", err);
      setApiError(err.message || "Failed to log payment metadata. Please check connection logs.");
      setIsProcessingAction(false);
    }
  };

  const hasValidManifestItems = Array.isArray(seed.description) && seed.description.filter(item => item?.trim()).length > 0;
  const hasValidImages = Array.isArray(seed.imageUrls) && seed.imageUrls.filter(url => url?.trim()).length > 0;

  return (
    <div className="w-full max-w-7xl bg-[#0D0F12] border-2 border-[#1F262E] p-4 md:p-8 relative shadow-2xl text-slate-200 font-mono rounded-sm space-y-8 mx-auto">
      
      {/* Monitor Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block">
            CONSOLED PATH // SECURITY ENVELOPE: {securityTierTitle.toUpperCase()}
          </span>
          <h2 className="text-xl text-white font-bold tracking-tight mt-1">
            TRACKING ID: <span className="text-slate-400">{trackingNumber}</span>
          </h2>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 items-center w-full md:w-auto">
          <div className="bg-[#13171C] border border-slate-800 px-3 py-2 rounded text-[11px] w-full sm:min-w-[180px]">
            <span className="text-slate-500 block text-[9px] uppercase">ESCROW MATRIX STATUS</span>
            <span className={`font-bold uppercase ${
              settlementState === "PAID" ? "text-emerald-400" : 
              settlementState === "PENDING_VERIFICATION" ? "text-rose-400 animate-pulse" : "text-amber-400"
            }`}>
              {settlementState === "PAID" ? "PAYMENT VERIFIED" : settlementState.replace("_", " ")}
            </span>
          </div>

          <div className="bg-[#13171C] border border-slate-800 p-2 rounded text-[11px] w-full sm:min-w-[180px]">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-500">SYNC:</span>
              <span className={isSyncing ? "text-[#00F0FF] animate-pulse" : "text-emerald-400"}>
                {isSyncing ? "INGESTING" : "STABLE"}
              </span>
            </div>
            <div className="flex justify-between items-center mt-0.5 text-[10px]">
              <span className="text-slate-500">PING LATENCY:</span>
              <span className="text-white font-bold">{lastSyncTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Panel Array Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Geospatial Map Segment */}
        <div className="lg:col-span-6 space-y-4 w-full">
          <span className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block">// GL_GEOSPATIAL POSITION MATRIX</span>
          
          <div className="bg-[#07090C] border border-slate-900 rounded p-1 relative overflow-hidden h-[300px] md:h-[390px] shadow-inner w-full">
            <div className="absolute top-4 left-4 bg-black/80 border border-slate-800 px-2 py-1 text-[9px] text-[#00F0FF] z-10 rounded-sm uppercase tracking-wider">
              SYS_MAP_GL // INTERCEPT_PATH
            </div>
            
            <Map
              initialViewState={mapViewport}
              mapLib={import("maplibre-gl")}
              mapStyle={MAP_THEME_STYLE}
              attributionControl={false}
            >
              <NavigationControl position="top-right" showCompass={false} />

              <Source
                id="route-path"
                type="geojson"
                data={{
                  type: "Feature",
                  geometry: {
                    type: "LineString",
                    coordinates: [
                      [nodes.origin.lng, nodes.origin.lat],
                      [nodes.destination.lng, nodes.destination.lat],
                    ],
                  },
                  properties: {},
                }}
              >
                <Layer
                  id="route-line"
                  type="line"
                  paint={{
                    "line-color": "#334155",
                    "line-width": 2,
                    "line-dasharray": [3, 2],
                  }}
                />
              </Source>

              <Marker latitude={nodes.origin.lat} longitude={nodes.origin.lng}>
                <div className="relative flex items-center justify-center">
                  <div className="absolute h-3 w-3 bg-slate-400 rounded-full animate-ping opacity-40" />
                  <div className="h-2.5 w-2.5 bg-slate-500 rounded-full border border-black shadow" />
                  <span className="absolute top-4 bg-black/90 border border-slate-800 text-[8px] text-slate-400 px-1 py-0.5 rounded font-mono whitespace-nowrap">
                    {nodes.origin.code} // ORIGIN
                  </span>
                </div>
              </Marker>

              <Marker latitude={telemetry.currentLat} longitude={telemetry.currentLng}>
                <div className="relative flex items-center justify-center cursor-crosshair">
                  <div className="absolute h-6 w-6 border border-[#00F0FF]/60 rounded-full animate-spin duration-1000" />
                  <div className="absolute h-4 w-4 bg-[#00F0FF]/20 rounded-full animate-ping" />
                  <div className="h-3 w-3 bg-[#00F0FF] rounded-full border-2 border-black shadow-lg" />
                </div>
              </Marker>

              <Marker latitude={nodes.destination.lat} longitude={nodes.destination.lng}>
                <div className="relative flex items-center justify-center">
                  <div className="absolute h-3 w-3 bg-[#FF2E93]/40 rounded-full animate-ping" />
                  <div className="h-2.5 w-2.5 bg-[#FF2E93] rounded-full border border-black shadow" />
                  <span className="absolute top-4 bg-black/90 border border-slate-800 text-[8px] text-[#FF2E93] px-1 py-0.5 rounded font-mono whitespace-nowrap">
                    {nodes.destination.code} TERMINAL
                  </span>
                </div>
              </Marker>
            </Map>
          </div>

          <div className="bg-[#13171C] border border-slate-800 p-4 grid grid-cols-2 gap-4 text-xs rounded-sm">
            <div>
              <span className="text-slate-500 text-[10px] block">CURRENT STATUS:</span>
              <span className="text-[#00F0FF] font-bold block truncate mt-0.5">{telemetry.statusMessage}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">FLIGHT DISTANCE:</span>
              <span className="text-white font-bold block mt-0.5">{seed.distanceKm} KM</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">CARGO WEIGHT:</span>
              <span className="text-white font-bold block mt-0.5">{seed.weightKg} KG</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">TEMP MATRIX:</span>
              <span className={`font-bold block mt-0.5 ${telemetry.ambientTempC < 0 ? "text-blue-400" : "text-amber-400"}`}>
                {telemetry.ambientTempC}°C
              </span>
            </div>
          </div>
        </div>

        {/* Financial Gateways & Operations Terminal */}
        <div className="lg:col-span-6 space-y-6 w-full">
          {settlementState !== "PAID" ? (
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block">// MULTI-CHAIN PAYMENT DISPATCH GATEWAY</span>
              <div className="bg-[#101419] border-2 border-[#1F262E] p-4 md:p-6 rounded-sm space-y-5">
                
                <div className="space-y-2">
                  <label className="text-[9px] text-slate-500 block uppercase tracking-wider">SELECT SETTLEMENT CRYPTO ASSET & ROUTING CHAIN</label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {(Object.keys(ASSET_REGISTRY) as SupportedAsset[]).map((key) => {
                      const item = ASSET_REGISTRY[key];
                      const isSelected = selectedAssetKey === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedAssetKey(key)}
                          disabled={settlementState !== "AWAITING_PAYMENT"}
                          className={`p-2 border text-center transition-all flex flex-col items-center justify-center rounded-sm ${
                            isSelected 
                              ? "border-[#00F0FF] bg-[#00F0FF]/10 text-white" 
                              : "border-slate-800 bg-black/40 text-slate-400 hover:border-slate-700 disabled:opacity-40"
                          }`}
                        >
                          <span className="text-xs font-bold tracking-tight">{item.ticker}</span>
                          <span className="text-[8px] opacity-60 mt-0.5 uppercase truncate max-w-full">
                            {item.protocol === "Native" ? item.name : item.protocol}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-black/50 border border-slate-850 p-4 rounded-sm space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <div>
                      <span className="text-slate-500 block text-[9px] uppercase tracking-wider">BASE INVOICE VALUE</span>
                      <div className="mt-1.5 flex items-baseline gap-1 text-white font-mono select-none">
                        <span className="text-xs font-bold text-slate-400">USD</span>
                        <span className="text-xl font-bold tracking-tight">
                          ${seed.cost.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                    
                    <div className="md:text-right md:border-l md:border-slate-800 md:pl-4">
                      <span className="text-slate-500 block text-[9px] uppercase tracking-wider">CONVERTED SETTLEMENT TOTAL</span>
                      <div className="text-lg font-black text-[#00F0FF] tracking-wider mt-0.5">
                        {calculatedCryptoPayout.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })} 
                        <span className="text-xs ml-1 text-white">{currentAsset.ticker}</span>
                      </div>
                      <span className="text-[9px] text-slate-400 block mt-0.5">
                        Via {currentAsset.networkName}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-900 pt-3 space-y-2">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <span className="text-slate-500 text-[9px] uppercase tracking-wider">GATEWAY VAULT DESTINATION ADDRESS</span>
                      <button 
                        onClick={handleAddressCopy}
                        className="text-[9px] bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 px-2 py-0.5 rounded-sm transition-all active:scale-95 w-full sm:w-auto text-center"
                      >
                        {copied ? "COPIED TO CLIPBOARD" : "COPY ADDRESS"}
                      </button>
                    </div>
                    
                    <div className="bg-black border border-slate-900 p-2.5 rounded-sm font-mono text-center">
                      <div className="text-xs text-slate-200 select-all break-all tracking-widest font-bold">
                        {currentAsset.address.substring(0, 6)}
                        <span className="text-slate-500 px-1 opacity-70">...</span>
                        {currentAsset.address.substring(currentAsset.address.length - 12)}
                      </div>
                    </div>
                  </div>
                </div>

                {settlementState === "AWAITING_PAYMENT" && (
                  <div className="space-y-2">
                    <button
                      onClick={initiatePaymentVerification}
                      disabled={isProcessingAction}
                      className="w-full bg-[#00F0FF] hover:bg-[#00d2df] text-black font-bold py-3 px-4 text-xs tracking-widest transition-all disabled:opacity-50 uppercase shadow-md active:translate-y-0.5 rounded-sm"
                    >
                      {isProcessingAction ? "SYNCHRONIZING..." : "EXECUTE PAYMENT PAYLOAD"}
                    </button>
                  </div>
                )}

                {settlementState === "PENDING_VERIFICATION" && (
                  <div className="space-y-3 border-t border-slate-800 pt-3">
                    <div className="bg-rose-950/20 border border-rose-900/50 p-3 text-[11px] text-rose-300 space-y-1 rounded-sm">
                      <div className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping inline-block" />
                        PENDING BLOCKCHAIN CONFIRMATION
                      </div>
                    </div>

                    {apiError && (
                      <div className="bg-red-950/40 border border-red-900 text-red-400 text-[11px] p-2.5 font-mono rounded-sm">
                        !! {apiError}
                      </div>
                    )}
                    
                    {(showIdentityInput || seed.isPaid) && (
                      <form onSubmit={submitTxIdentity} className="space-y-3">
                        <input
                          type="text"
                          placeholder="Your Wallet Address (Payer)"
                          value={payerWalletInput}
                          onChange={(e) => setPayerWalletInput(e.target.value)}
                          disabled={isProcessingAction}
                          className="w-full bg-black border border-slate-800 p-2.5 text-xs focus:outline-none focus:border-[#00F0FF] font-mono text-white rounded-none tracking-wide mb-1"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Paste Tx Hash (0x...) or signature address"
                          value={txIdentityInput}
                          onChange={(e) => setTxIdentityInput(e.target.value)}
                          disabled={isProcessingAction}
                          className="w-full bg-black border border-slate-800 p-2.5 text-xs focus:outline-none focus:border-[#00F0FF] font-mono text-white rounded-none tracking-wide"
                          required
                        />
                        <button
                          type="submit"
                          disabled={isProcessingAction || !txIdentityInput.trim() || !payerWalletInput.trim()}
                          className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-2.5 px-4 text-xs tracking-wider transition-all disabled:opacity-30 uppercase rounded-sm"
                        >
                          {isProcessingAction ? "SUBMITTING PAYLOAD..." : "BIND TRANSACTION METADATA"}
                        </button>
                      </form>
                    )}

                    {!showIdentityInput && !seed.isPaid && (
                      <div className="text-[11px] text-slate-500 italic px-1">
                        Awaiting network transaction indexing. Gateway coordinates locked.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-[#0A251C]/40 border border-emerald-900/60 p-4 text-emerald-400 font-mono text-xs rounded-sm space-y-1">
              <div className="font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-2">
                ✓ TRANSACTION SECURED & VERIFIED
              </div>
              <p className="text-slate-400 text-[11px]">
                Payment status confirmed on ledger. The payload assets have cleared settlement criteria and are safely held under escrow constraints.
              </p>
            </div>
          )}

          {/* Dynamic Cargo Manifest Goods Description */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block">// CARGO MANIFEST LOGISTICS DESCRIPTION</span>
            <div className="bg-[#101419] border border-slate-800 p-4 rounded-sm text-xs text-slate-300">
              {hasValidManifestItems ? (
                <ul className="space-y-2 list-none pl-0">
                  {seed.description.map((item, idx) => {
                    const cleanItem = item?.trim();
                    if (!cleanItem) return null;
                    return (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-[#00F0FF] shrink-0 select-none">•</span>
                        <span>{cleanItem}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="text-slate-500 tracking-wide">NO DESCRIPTION RECORDED</div>
              )}
            </div>
          </div>

          {/* Visual Cargo Inspection Module */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-[#00F0FF] font-bold block">// VISUAL INSPECTION MATRICES</span>
            <div className="bg-[#101419] border border-slate-800 p-4 rounded-sm">
              {hasValidImages ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {seed.imageUrls.map((url, idx) => {
                    const cleanUrl = url?.trim();
                    if (!cleanUrl) return null;
                    return (
                      <button 
                        key={idx} 
                        type="button"
                        onClick={() => setActiveImageUrl(cleanUrl)}
                        className="relative group border border-slate-800 bg-black/55 overflow-hidden aspect-square flex items-center justify-center rounded-sm hover:border-[#00F0FF]/60 transition-colors duration-200 text-left w-full"
                      >
                        <div className="absolute top-1 left-1 bg-black/80 border border-slate-800 px-1 text-[8px] text-slate-400 z-10 font-mono pointer-events-none">
                          CAM_{String(idx + 1).padStart(2, '0')}
                        </div>
                        <img 
                          src={cleanUrl} 
                          alt={`Cargo manifest element ${idx + 1}`} 
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-slate-500 tracking-wide p-1">NO OPTICAL METADATA LOGGED</div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Lightbox / Overlay Popup Modal */}
      {activeImageUrl && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 cursor-zoom-out animate-fadeIn animate-duration-150"
          onClick={() => setActiveImageUrl(null)}
        >
          <div 
            className="relative max-w-5xl max-h-[85vh] bg-[#0D0F12] border-2 border-[#1F262E] p-1 rounded-sm shadow-2xl cursor-default"
            onClick={(e) => e.stopPropagation()} // Stop click inside container from closing modal
          >
            {/* Top Bar Controls */}
            <div className="absolute -top-10 left-0 right-0 flex justify-between items-center text-slate-400 font-mono text-[11px]">
              <span className="text-[#00F0FF] uppercase tracking-wider">// DETAILED OPTICAL DATASTREAM</span>
              <button 
                onClick={() => setActiveImageUrl(null)}
                className="bg-[#13171C] border border-slate-800 text-slate-200 px-2 py-0.5 hover:text-[#FF2E93] hover:border-[#FF2E93]/40 transition-colors"
              >
                [ CLOSE ESCAPEMENT ]
              </button>
            </div>

            {/* Main Preview Image */}
            <img 
              src={activeImageUrl} 
              alt="Expanded Cargo Preview" 
              className="max-w-full max-h-[80vh] object-contain rounded-sm select-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}