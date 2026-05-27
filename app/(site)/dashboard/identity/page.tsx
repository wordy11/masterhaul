"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useNotification } from "@/context/NotificationContext";
import { masterHaulRequest } from "@/utils/masterHaulApi";

interface DocumentSlot {
  file: File | null;
  base64: string | null;
  previewUrl: string | null;
}

export default function IdentityUploadPage() {
  const router = useRouter();
  const { showNotification } = useNotification();

  const [documentType, setDocumentType] = useState("DRIVERS_LICENSE");
  const [isCommitting, setIsCommitting] = useState(false);

  // Discrete explicit buffer slots for dual-sided verification
  const [frontSlot, setFrontSlot] = useState<DocumentSlot>({ file: null, base64: null, previewUrl: null });
  const [backSlot, setBackSlot] = useState<DocumentSlot>({ file: null, base64: null, previewUrl: null });

  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileChange = async (slot: "FRONT" | "BACK", file: File) => {
    if (file.size > 15 * 1024 * 1024) {
      showNotification("ERROR", "PAYLOAD_OVERFLOW", "Asset exceeds maximum allowable size limit of 15MB.");
      return;
    }

    try {
      const base64 = await convertToBase64(file);
      const previewUrl = URL.createObjectURL(file);
      const slotData = { file, base64, previewUrl };

      if (slot === "FRONT") {
        setFrontSlot(slotData);
        showNotification("INFO", "BUFFER_INGESTED", "Document front-side array cached in local frame memory.");
      } else {
        setBackSlot(slotData);
        showNotification("INFO", "BUFFER_INGESTED", "Document back-side array cached in local frame memory.");
      }
    } catch (err) {
      showNotification("ERROR", "PARSING_FAULT", "Failed to extract binary base64 string from target file data stream.");
    }
  };

  const executeLedgerCommit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!frontSlot.base64) {
      showNotification("ERROR", "VALIDATION_INCOMPLETE", "Primary identity matrix payload (Front Side) is missing.");
      return;
    }
    // Passports only require front page confirmation; licenses strictly demand dual-sided records
    if (documentType === "DRIVERS_LICENSE" && !backSlot.base64) {
      showNotification("ERROR", "VALIDATION_INCOMPLETE", "Driver's license validation requires back-side card alignment verification.");
      return;
    }

    setIsCommitting(true);

    const payload = {
      documentType,
      frontImage: frontSlot.base64,
      backImage: documentType === "DRIVERS_LICENSE" ? backSlot.base64 : null,
    };

    const { error } = await masterHaulRequest(
      "/api/user/identity-ledger",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      showNotification
    );

    if (!error) {
      showNotification("SUCCESS", "LEDGER_COMMITTED", "Identity payload securely hashed and locked inside verification core.");
      setFrontSlot({ file: null, base64: null, previewUrl: null });
      setBackSlot({ file: null, base64: null, previewUrl: null });
      router.push("/dashboard");
    }

    setIsCommitting(false);
  };

  return (
    <section className="min-h-screen bg-[#07090C] pt-28 pb-16 text-white font-mono">
      <div className="mx-auto max-w-5xl px-4">
        
        {/* Navigation Breadcrumb Node Matrix */}
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/dashboard" className="hover:text-[#00F0FF] transition-colors">:: COMMAND_NEXUS</Link>
          <span>/</span>
          <span className="text-slate-300">SECURE_IDENTITY_PROVISIONING</span>
        </div>

        {/* Section Header */}
        <div className="mb-10 border-b border-[#1F262E] pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-xl font-black uppercase tracking-wider text-white">🛡️ Identification Ledger Gateway</h1>
            <p className="mt-1 text-xs text-slate-400 font-sans">
              Provide high-resolution documentation vectors to upgrade your operator profile authorization properties.
            </p>
          </div>
        </div>

        <form onSubmit={executeLedgerCommit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Verification Document Ingestion Bay */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] p-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-6">
                01. Configure Ingestion Parameters
              </h2>
              
              <div className="mb-6">
                <label className="block text-[10px] uppercase tracking-widest text-slate-500 mb-2">
                  Document Identity Matrix Type
                </label>
                <select
                  value={documentType}
                  onChange={(e) => {
                    setDocumentType(e.target.value);
                    setBackSlot({ file: null, base64: null, previewUrl: null });
                  }}
                  className="w-full sm:w-72 rounded-sm border border-[#1F262E] bg-[#07090C] px-3 py-2 text-xs text-white focus:border-[#00F0FF] focus:outline-none cursor-pointer"
                >
                  <option value="DRIVERS_LICENSE">National Driver's License (Dual Sided)</option>
                  <option value="NATIONAL_PASSPORT">Sovereign State Passport (Main Bio Page)</option>
                </select>
              </div>

              {/* Upload Matrix Split Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* FRONT SLOT */}
                <div className="space-y-2">
                  <label className="block text-[9px] uppercase tracking-widest text-slate-400">
                    Front Side / Passport Photo Page
                  </label>
                  <div 
                    onClick={() => frontInputRef.current?.click()}
                    className={`aspect-[3/2] border-2 border-dashed rounded-sm flex flex-col items-center justify-center p-4 cursor-pointer relative overflow-hidden transition-all ${
                      frontSlot.previewUrl ? "border-[#00F0FF]/40 bg-black" : "border-[#1F262E] bg-[#07090C] hover:border-slate-500"
                    }`}
                  >
                    <input 
                      type="file" ref={frontInputRef} className="hidden" accept="image/*,.pdf"
                      onChange={(e) => e.target.files?.[0] && handleFileChange("FRONT", e.target.files[0])}
                    />
                    {frontSlot.previewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={frontSlot.previewUrl} alt="Front capture template" className="absolute inset-0 h-full w-full object-cover" />
                    ) : (
                      <div className="text-center">
                        <span className="block text-xl mb-1">📷</span>
                        <span className="block text-[10px] uppercase font-bold text-slate-300">Ingest Front Core</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* BACK SLOT */}
                <div className={`space-y-2 transition-opacity duration-300 ${documentType === "NATIONAL_PASSPORT" ? "opacity-25 pointer-events-none" : "opacity-100"}`}>
                  <label className="block text-[9px] uppercase tracking-widest text-slate-400">
                    Back Side / Reverse Reverse Core
                  </label>
                  <div 
                    onClick={() => documentType !== "NATIONAL_PASSPORT" && backInputRef.current?.click()}
                    className={`aspect-[3/2] border-2 border-dashed rounded-sm flex flex-col items-center justify-center p-4 cursor-pointer relative overflow-hidden transition-all ${
                      backSlot.previewUrl ? "border-[#00F0FF]/40 bg-black" : "border-[#1F262E] bg-[#07090C] hover:border-slate-500"
                    }`}
                  >
                    <input 
                      type="file" ref={backInputRef} className="hidden" accept="image/*,.pdf"
                      onChange={(e) => e.target.files?.[0] && handleFileChange("BACK", e.target.files[0])}
                    />
                    {backSlot.previewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={backSlot.previewUrl} alt="Back capture template" className="absolute inset-0 h-full w-full object-cover" />
                    ) : (
                      <div className="text-center">
                        <span className="block text-xl mb-1">💳</span>
                        <span className="block text-[10px] uppercase font-bold text-slate-300">Ingest Reverse Matrix</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Action Confirmation Registry Block */}
          <div className="space-y-6">
            <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] p-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4">
                02. Manifest Verification Engine
              </h2>

              <div className="space-y-4 border border-[#1F262E] bg-[#07090C] p-4 rounded-sm text-xs">
                <div className="flex justify-between border-b border-[#1F262E]/60 pb-2">
                  <span className="text-slate-500 uppercase text-[10px]">Active Matrix Scope</span>
                  <span className="text-white font-bold">{documentType.replace("_", " ")}</span>
                </div>
                <div className="flex justify-between border-b border-[#1F262E]/60 pb-2">
                  <span className="text-slate-500 uppercase text-[10px]">Front Buffer Registry</span>
                  <span className={frontSlot.base64 ? "text-[#00F0FF] font-bold" : "text-red-400"}>
                    {frontSlot.base64 ? "READY_STAGED" : "VACANT_EMPTY"}
                  </span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-slate-500 uppercase text-[10px]">Reverse Buffer Registry</span>
                  <span className={documentType === "NATIONAL_PASSPORT" ? "text-slate-600" : backSlot.base64 ? "text-[#00F0FF] font-bold" : "text-red-400"}>
                    {documentType === "NATIONAL_PASSPORT" ? "BYPASSED_SCOPE" : backSlot.base64 ? "READY_STAGED" : "VACANT_EMPTY"}
                  </span>
                </div>

                <button 
                  type="submit"
                  disabled={isCommitting}
                  className="w-full mt-2 bg-[#00F0FF] text-black py-2.5 text-xs font-black uppercase tracking-widest rounded-sm hover:bg-[#00D8E6] disabled:bg-slate-800 disabled:text-slate-500 transition-colors shadow-lg shadow-cyan-500/10 cursor-pointer"
                >
                  {isCommitting ? "CRYPTO_INGESTION_RUNNING..." : "Commit Credentials to Ledger"}
                </button>
              </div>
            </div>

            <div className="rounded-sm border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-amber-200 font-sans">
              <span className="font-mono font-bold text-amber-400 block mb-1">⚠️ CRYPTOGRAPHIC RETENTION NOTICE</span>
              Records are automatically mapped against secure AWS S3 bucket objects via dedicated signed transport layers to satisfy backend storage optimization policies.
            </div>
          </div>

        </form>
      </div>
    </section>
  );
}