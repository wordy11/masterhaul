"use client";

import React from "react";
import ManifestBooking from "./ManifestBooking"; // Adjust this relative path if your file is named differently

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-[#07090C] py-12 px-4 sm:px-6 lg:px-8">
      {/* Visual Terminal Framework Wrapper */}
      <div className="max-w-7xl mx-auto mb-8 text-center sm:text-left">
        <span className="text-[10px] font-mono tracking-[0.3em] text-[#00F0FF] uppercase block">
          SYS // ROUTING_INTERFACE
        </span>
        <h1 className="text-2xl font-black text-white tracking-tight mt-1 font-mono uppercase">
          Secure Freight Terminal Matrix
        </h1>
      </div>

      {/* Primary Ingestion Node */}
      <ManifestBooking />
    </main>
  );
}