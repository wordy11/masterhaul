"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// --- API DATA INTERFACES ---
interface PopHub {
  _id: string;
  code: string;
  name: string;
  country: string;
}

interface PopServiceTier {
  _id: string;
  title: string;
  tag: string;
}

interface OrderRecord {
  _id: string;
  trackingId: string;
  senderEmail: string;
  receiverEmail: string;
  fromHubCode: string;
  destinationHubCode: string;
  weightKg: number;
  distanceKm: number;
  cost: number;
  status: "PENDING_DEPLOY" | "IN_TRANSIT" | "ARRIVED" | "COMPLETED";
  isPaid: boolean;
  createdAt: string;
  fromHub: PopHub;
  destinationHub: PopHub;
  serviceTier: PopServiceTier;
}

interface IdentityVerification {
  documentType: "DRIVERS_LICENSE" | "NATIONAL_PASSPORT";
  frontImageUrl: string;       
  backImageUrl: string | null; 
}

export default function FullDashboard() {
  const router = useRouter();
  
  // --- STATE MATRIX ---
  const [searchNode, setSearchNode] = useState("");
  const [operatorEmail, setOperatorEmail] = useState<string>("LOADING_IDENTITY...");
  const [operatorDp, setOperatorDp] = useState<string | null>(null);
  const [isIdentityVerified, setIsIdentityVerified] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);
  const [hasUploadedDocs, setHasUploadedDocs] = useState<boolean>(false);
  const [docTypeLoaded, setDocTypeLoaded] = useState<string | null>(null);

  // Live order ledger parameters
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState<boolean>(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  // Pagination Configuration Vectors
  const [currentPage, setCurrentPage] = useState<number>(1);
  const rowsPerPage = 10;

  // --- IDENTITY & ORDERS LIFECYCLE ---
  useEffect(() => {
    async function initializeTerminalSession() {
      try {
        // 1. Authenticate Operator Profile Bounds
        const authResponse = await fetch("/api/auth/me");
        if (!authResponse.ok) throw new Error("Session bounds compromised.");
        const authData = await authResponse.json();

        setOperatorEmail(authData.user.email);
        setIsIdentityVerified(authData.user.status === "VERIFIED_CLEAR");
        
        if (authData.user.image) {
          setOperatorDp(authData.user.image);
        }

        const verification: IdentityVerification | null = authData.user.identityVerification;
        let documentsValid = false;

        if (verification && verification.frontImageUrl) {
          if (authData.user.documentType === "DRIVERS_LICENSE") {
            documentsValid = !!verification.backImageUrl;
          } else if (authData.user.documentType === "NATIONAL_PASSPORT") {
            documentsValid = true;
          }
          setHasUploadedDocs(documentsValid);
          setDocTypeLoaded(authData.user.documentType);
        } else {
          setHasUploadedDocs(false);
        }

        // 2. Query Live Distributed Order Registries
        try {
          setIsOrdersLoading(true);
          const ordersResponse = await fetch("/api/orders");
          if (!ordersResponse.ok) throw new Error("Mainframe denied archive access parameters.");
          
          const ordersData = await ordersResponse.json();
          const parsedOrdersList = Array.isArray(ordersData) ? ordersData : ordersData.orders || [];
          setOrders(parsedOrdersList);
          // Reset tracking pointer on refresh/load sequence
          setCurrentPage(1);
        } catch (err: any) {
          setOrdersError(err.message || "Failed parsing operational logs.");
        } finally {
          setIsOrdersLoading(false);
        }

      } catch (err) {
        console.error("❌ [AUTH MATRIX CRITICAL] Handshake aborted:", err);
        router.push("/auth");
      }
    }

    initializeTerminalSession();
  }, [router]);

  // --- PAGINATION DERIVATION LOGIC ---
  const totalPages = Math.max(1, Math.ceil(orders.length / rowsPerPage));
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentPaginatedOrders = orders.slice(indexOfFirstRow, indexOfLastRow);

  const handlePageChange = (targetPage: number) => {
    if (targetPage >= 1 && targetPage <= totalPages) {
      setCurrentPage(targetPage);
    }
  };

  // --- INTERACTION VECTORS ---
  const handleDisconnectSequence = async () => {
    if (isDisconnecting) return;
    setIsDisconnecting(true);

    try {
      const response = await fetch("/api/auth/signout", { method: "POST" });
      if (response.ok) {
        router.refresh();
        router.push("/auth");
      } else {
        alert("CRITICAL ERROR: Failed to cleanly sever terminal connection vector.");
        setIsDisconnecting(false);
      }
    } catch (err) {
      setIsDisconnecting(false);
    }
  };

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchNode.trim()) {
      router.push(`/tracking?id=${encodeURIComponent(searchNode.trim())}`);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "IN_TRANSIT":
        return "text-[#00F0FF] bg-[#00F0FF]/5 border-[#00F0FF]/20";
      case "COMPLETED":
      case "ARRIVED":
        return "text-emerald-400 bg-emerald-500/5 border-emerald-500/20";
      case "PENDING_DEPLOY":
      default:
        return "text-amber-400 bg-amber-500/5 border-amber-500/20";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
  };

  return (
    <section className="min-h-screen bg-[#07090C] pt-28 pb-16 text-white font-mono">
      <div className="mx-auto max-w-[1390px] px-4 md:px-8 2xl:px-0">
        
        {/* Verification Alert Buffer */}
        {(!isIdentityVerified || !operatorDp || !hasUploadedDocs) && (
          <div className="mb-6 rounded-sm border border-red-500/30 bg-red-950/20 p-4 text-xs text-red-200 shadow-lg shadow-red-950/30">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex gap-3 items-start">
                <span className="text-base leading-none select-none">🚨</span>
                <div>
                  <span className="font-bold text-red-400 block tracking-wider uppercase">CRITICAL SYSTEM UNVERIFIED WARNING</span>
                  <p className="mt-0.5 font-sans text-slate-300">
                    Your operator node profile for <span className="text-white font-mono font-bold">{operatorEmail}</span> is incomplete. 
                    {!isIdentityVerified && " Unverified operators will not be cleared to intercept or physically release manifest parcels."}
                    {!operatorDp && " Your biometric identity signature array is missing from the database ledger. Please connect your hardware camera configuration matrix immediately."}
                    {!hasUploadedDocs && " Missing raw binary authentication documents. Your identity verification package must be committed directly to the security core."}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto justify-end">
                {!operatorDp && (
                  <Link 
                    href="/dashboard/profile"
                    className="whitespace-nowrap rounded-sm bg-amber-500 px-3 py-1.5 font-bold uppercase tracking-widest text-black hover:bg-amber-400 transition-colors text-[11px]"
                  >
                    Capture Biometrics
                  </Link>
                )}
                {!hasUploadedDocs && (
                  <Link 
                    href="/dashboard/identity"
                    className="whitespace-nowrap rounded-sm bg-red-500 px-3 py-1.5 font-bold uppercase tracking-widest text-black hover:bg-red-400 transition-colors text-[11px]"
                  >
                    Upload ID Credentials
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Global Control Header Block */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#1F262E] pb-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <Link 
              href="/dashboard/profile" 
              className={`relative h-12 w-12 shrink-0 rounded-full border bg-[#0D0F12] overflow-hidden flex items-center justify-center transition-colors group/avatar ${
                operatorDp ? "border-[#1F262E] hover:border-[#00F0FF]" : "border-amber-500/60 animate-pulse hover:border-amber-400"
              }`}
              title={operatorDp ? "Configure Biometric Matrix" : "CRITICAL ALERT: Initialize Biometric Array Capture"}
            >
              {operatorDp ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={operatorDp} alt="Operator biometric matrix" className="h-full w-full object-cover" />
              ) : (
                <span className="text-lg opacity-40 text-amber-400 group-hover/avatar:opacity-100 transition-opacity">⚠️</span>
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-opacity">
                <span className="text-[8px] tracking-tighter text-[#00F0FF] font-black uppercase">CAM</span>
              </div>
            </Link>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`h-2 w-2 rounded-full ${isIdentityVerified ? "bg-emerald-400" : "animate-pulse bg-amber-400"}`} />
                <h1 className="text-xl font-black uppercase tracking-wider text-white">
                  :: Operational Command Interface
                </h1>
                
                <div className={`ml-2 flex items-center gap-1.5 rounded-xs border px-2 py-0.5 text-[10px] font-black tracking-widest uppercase ${
                  isIdentityVerified 
                    ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/20" 
                    : "bg-amber-500/5 text-amber-400 border-amber-500/20"
                }`}>
                  <span>SEC_STATUS:</span>
                  <span>{isIdentityVerified ? "VERIFIED_CLEAR" : "UNVERIFIED_HOLD"}</span>
                </div>

                <div className={`flex items-center gap-1.5 rounded-xs border px-2 py-0.5 text-[10px] font-black tracking-widest uppercase ${
                  operatorDp 
                    ? "bg-[#00F0FF]/5 text-[#00F0FF] border-[#00F0FF]/20" 
                    : "bg-amber-500/5 text-amber-500 border-amber-500/30"
                }`}>
                  <span>BIOMETRICS:</span>
                  <span>{operatorDp ? "LOCKED" : "EMPTY_MISSING"}</span>
                </div>

                <div className={`flex items-center gap-1.5 rounded-xs border px-2 py-0.5 text-[10px] font-black tracking-widest uppercase ${
                  hasUploadedDocs 
                    ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/20" 
                    : "bg-red-500/5 text-red-400 border-red-500/30"
                }`}>
                  <span>DOC_LEDGER:</span>
                  <span>{hasUploadedDocs ? `${docTypeLoaded}_STORED` : "ABSENT_VOID"}</span>
                </div>
              </div>
              
              <p className="mt-1 text-xs text-slate-400 font-sans">
                Connected Identity Core: <span className="text-slate-200 font-mono text-[11px] bg-[#0D0F12] border border-[#1F262E] px-1.5 py-0.5 rounded-xs">{operatorEmail}</span>
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard/profile"
              className={`rounded-sm border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                operatorDp
                  ? "border-[#1F262E] bg-[#0D0F12] text-slate-300 hover:border-[#00F0FF] hover:text-[#00F0FF]"
                  : "border-amber-500/40 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10 animate-pulse"
              }`}
            >
              📷 Biometric Core {!operatorDp && "⚠️"}
            </Link>

            <button
              onClick={handleDisconnectSequence}
              disabled={isDisconnecting}
              className="rounded-sm border border-red-900/40 bg-red-950/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-950/30 transition-all cursor-pointer disabled:opacity-40"
            >
              {isDisconnecting ? "DISCONNECTING..." : "Disconnect Terminal"}
            </button>

            <Link
              href="/dashboard/identity"
              className={`group flex items-center gap-2 rounded-sm border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                hasUploadedDocs
                  ? "border-[#1F262E] bg-[#0D0F12] text-slate-400 hover:text-white"
                  : "border-[#1F262E] bg-[#00F0FF]/5 text-[#00F0FF] hover:bg-[#00F0FF]/10"
              }`}
            >
              🔒 <span>{hasUploadedDocs ? "Review Vault ID Assets" : "Elevate Clearance Level"}</span>
            </Link>
          </div>
        </div>

        {/* Global Operational Metrics Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] p-5 relative overflow-hidden">
            <p className="text-[10px] uppercase tracking-widest text-slate-500">⚡ Active Pipelines</p>
            <h3 className="mt-2 text-2xl font-bold text-[#00F0FF]">
              {isOrdersLoading ? "..." : String(orders.filter(o => o.status !== "COMPLETED").length).padStart(2, '0')}{" "}
              <span className="text-xs text-slate-400 font-normal">Nodes Active</span>
            </h3>
            <span className="absolute right-3 bottom-2 text-3xl opacity-5 pointer-events-none">📦</span>
          </div>

          <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] p-5 relative overflow-hidden">
            <p className="text-[10px] uppercase tracking-widest text-slate-500">🛡️ Fleet Security Index</p>
            <h3 className="mt-2 text-2xl font-bold text-white">
              {isIdentityVerified && hasUploadedDocs ? "100%" : "45%"} <span className={`text-xs font-normal ${isIdentityVerified && hasUploadedDocs ? "text-emerald-400" : "text-amber-400"}`}>{isIdentityVerified && hasUploadedDocs ? "Nominal Operation" : "Degraded Clearance State Contact Support Team"}</span>
            </h3>
            <span className="absolute right-3 bottom-2 text-3xl opacity-5 pointer-events-none">📡</span>
          </div>

          <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] p-5 sm:col-span-2 lg:col-span-1">
            <p className="text-[10px] uppercase tracking-widest text-slate-500">🔍 Real-Time Node Query</p>
            <form onSubmit={handleQuickTrack} className="mt-2 flex gap-2">
              <input
                type="text"
                value={searchNode}
                onChange={(e) => setSearchNode(e.target.value)}
                required
                placeholder="Input Manifest Tracking ID..."
                className="w-full rounded-sm border border-[#1F262E] bg-[#07090C] px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-[#00F0FF] focus:outline-hidden transition-all"
              />
              <button 
                type="submit" 
                className="bg-[#00F0FF] text-black px-4 py-2 text-xs font-black uppercase tracking-wider hover:bg-[#00D8E6] rounded-sm transition-colors cursor-pointer"
              >
                Query
              </button>
            </form>
          </div>
        </div>

        {/* Dynamic Manifest & Movement Ledger */}
        <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] overflow-hidden shadow-2xl">
          <div className="flex flex-col gap-3 border-b border-[#1F262E] bg-[#07090C]/50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300">
              📂 Historical Manifest & Movement Ledger
            </h2>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">
              Showing {orders.length === 0 ? 0 : indexOfFirstRow + 1}-{Math.min(indexOfLastRow, orders.length)} of {orders.length} Records
            </span>
          </div>

          {ordersError && (
            <div className="p-4 bg-red-950/20 border-b border-red-900/50 text-red-400 text-xs">
              ⚠️ PIPELINE SYNCHRONIZATION FAILURE: {ordersError}
            </div>
          )}

          <div className="overflow-x-auto">
            {isOrdersLoading ? (
              <div className="py-20 text-center text-slate-500 text-xs animate-pulse tracking-widest uppercase">
                ⏳ Interrogating distributed network nodes...
              </div>
            ) : orders.length === 0 ? (
              <div className="py-20 text-center text-slate-600 bg-[#07090C]/20">
                <p className="text-xs uppercase font-bold tracking-wider">// NO HISTORICAL MANIFEST RUNS LOCATED IN TIMELINE MATRIX</p>
              </div>
            ) : (
              <>
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#1F262E] bg-[#07090C]/30 text-slate-500 uppercase font-bold tracking-wider select-none">
                      <th className="px-6 py-4">Tracking Reference</th>
                      <th className="px-6 py-4">Client Matrix</th>
                      <th className="px-6 py-4">Operation Tier</th>
                      <th className="px-6 py-4">Routing Core</th>
                      <th className="px-6 py-4">Metrics & Cost</th>
                      <th className="px-6 py-4">Status Indicator</th>
                      <th className="px-6 py-4 text-right">System Action Matrix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F262E]/40">
                    {currentPaginatedOrders.map((order) => {
                      const rawTierTitle = order.serviceTier?.title || "Unknown Tier";
                      const opTierLabel = rawTierTitle.includes("//") 
                        ? rawTierTitle.split("//")[0].trim() 
                        : rawTierTitle;
                      const opTierSub = rawTierTitle.includes("//") 
                        ? rawTierTitle.split("//")[1].trim() 
                        : "Standard Priority";

                      return (
                        <tr key={order._id} className="hover:bg-[#07090C]/30 transition-colors group">
                          
                          <td className="whitespace-nowrap px-6 py-4 font-bold text-white">
                            <span className="group-hover:text-[#00F0FF] transition-colors">{order.trackingId}</span>
                            <span className="block text-[10px] font-normal text-slate-500 mt-0.5">
                              {new Date(order.createdAt).toUTCString().replace("GMT", "UTC")}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-slate-400 max-w-[220px] truncate font-sans text-[11px]">
                            <div>S: <span className="text-slate-300 font-mono">{order.senderEmail}</span></div>
                            <div className="mt-0.5">R: <span className="text-slate-500 font-mono">{order.receiverEmail}</span></div>
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-[11px]">
                            <span className="font-bold text-slate-200 block uppercase tracking-wider">
                              {opTierLabel}
                            </span>
                            <span className="text-[10px] text-slate-500 font-sans block mt-0.5">
                              {opTierSub}
                            </span>
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-slate-400 text-[11px]">
                            <div className="flex items-center space-x-1.5">
                              <span className="text-white font-bold">{order.fromHubCode}</span>
                              <span className="text-slate-600">→</span>
                              <span className="text-[#00F0FF] font-bold">{order.destinationHubCode}</span>
                            </div>
                            <span className="block text-[10px] text-slate-500 font-sans truncate max-w-[180px] mt-0.5">
                              {order.fromHub?.name || "Origin Node"}
                            </span>
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-slate-300 text-[11px]">
                            <div>{order.weightKg} KG // {order.distanceKm.toFixed(1)} KM</div>
                            <div className="mt-0.5 font-bold text-white flex items-center gap-1.5">
                              {formatCurrency(order.cost)}
                              {order.isPaid ? (
                                <span className="text-[8px] text-emerald-400 bg-emerald-950/20 px-1 border border-emerald-900/40 rounded-xs">PAID</span>
                              ) : (
                                <span className="text-[8px] text-amber-500 bg-amber-950/20 px-1 border border-amber-900/40 rounded-xs">UNPAID</span>
                              )}
                            </div>
                          </td>

                          <td className="whitespace-nowrap px-6 py-4">
                            <span className={`inline-block rounded-xs border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${getStatusStyle(order.status)}`}>
                              {order.status.replace("_", " ")}
                            </span>
                          </td>

                          <td className="whitespace-nowrap px-6 py-4 text-right">
                            <Link
                              href={`/tracking?id=${encodeURIComponent(order.trackingId)}`}
                              className="inline-block border border-[#1F262E] bg-[#07090C] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300 hover:border-[#00F0FF] hover:text-[#00F0FF] transition-all rounded-sm"
                            >
                              Interrogate Node →
                            </Link>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Cyberpunk Pagination Controller Block */}
                <div className="flex items-center justify-between border-t border-[#1F262E] bg-[#07090C]/40 px-6 py-4">
                  <div className="text-[11px] text-slate-500">
                    MATRIX_PAGE: <span className="text-white font-bold">{currentPage}</span> / <span className="text-slate-400">{totalPages}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="border border-[#1F262E] bg-[#07090C] px-3 py-1 text-[11px] uppercase tracking-wider text-slate-400 hover:enabled:border-[#00F0FF] hover:enabled:text-[#00F0FF] disabled:opacity-20 disabled:cursor-not-allowed transition-colors rounded-xs"
                    >
                      ← Prev
                    </button>
                    
                    {/* Compact numerical indexing indicators */}
                    <div className="hidden sm:flex items-center space-x-1">
                      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`px-2.5 py-1 text-[11px] rounded-xs transition-colors border ${
                            currentPage === pageNum
                              ? "bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/40 font-bold"
                              : "border-transparent text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          {String(pageNum).padStart(2, '0')}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="border border-[#1F262E] bg-[#07090C] px-3 py-1 text-[11px] uppercase tracking-wider text-slate-400 hover:enabled:border-[#00F0FF] hover:enabled:text-[#00F0FF] disabled:opacity-20 disabled:cursor-not-allowed transition-colors rounded-xs"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}