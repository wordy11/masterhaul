"use client";
import React from "react";
import featuresData from "./featuresData";
import SingleFeature from "./SingleFeature";
import SectionHeader from "../Common/SectionHeader";

const Feature = () => {
  return (
    <>
      {/* ===== Operational Services Grid ===== */}
      <section id="services" className="py-20 lg:py-25 xl:py-30 bg-[#07090C]">
        <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
          
          {/* Section Title Framework */}
          <SectionHeader
            headerInfo={{
              title: "CORE OPERATIONS",
              subtitle: "High-Security Logistics Services",
              description: `Engineered tactical freight distribution, physical risk mitigation corridors, and real-time biometric custody tracking for high-value sovereign assets.`,
            }}
          />

          <div className="mt-12.5 grid grid-cols-1 gap-7.5 md:grid-cols-2 lg:mt-15 lg:grid-cols-3 xl:mt-20 xl:gap-8">
            {featuresData.map((feature, key) => (
              <SingleFeature feature={feature} key={key} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Feature;