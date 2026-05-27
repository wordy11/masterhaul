"use client";
import React from "react";
import SingleBrand from "./SingleBrand";
import brandData from "./brandData";

const Brands = () => {
  return (
    <>
      {/* ===== Secure Client Cleared Nodes Grid ===== */}
      <section className="border-y border-[#1F262E] bg-[#07090C] py-10">
        <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
          
          {/* Telemetry Section Header Line */}
          <div className="mb-6 flex items-center gap-3 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
            <span className="inline-block h-1.5 w-1.5 bg-[#00F0FF] animate-pulse"></span>
            <span>AUTHORIZED LOGISTICS CARRIERS & CLEARANCE DEPT ARCHIVE</span>
            <div className="h-[1px] flex-grow bg-[#1F262E]"></div>
          </div>

          <div className="grid grid-cols-2 items-center justify-center gap-6 sm:grid-cols-3 md:grid-cols-6 lg:gap-10 xl:gap-20">
            {brandData.map((brand, key) => (
              <SingleBrand brand={brand} key={key} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Brands;