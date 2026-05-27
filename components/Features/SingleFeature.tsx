"use client";
import React from "react";
import { Feature } from "@/types/feature";
import Image from "next/image";
import { motion } from "framer-motion";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, description } = feature;

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: 15,
        },
        visible: {
          opacity: 1,
          y: 0,
        },
      }}
      initial="hidden"
      whileInView="visible"
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group relative z-40 rounded-sm border border-[#1F262E] bg-[#0D0F12]/60 p-7.5 backdrop-blur-xs transition-all duration-300 hover:border-[#00F0FF]/30 hover:bg-[#0D0F12] xl:p-10"
    >
      {/* Structural Corner Bracket Sync */}
      <span className="absolute right-0 top-0 h-[1px] w-0 bg-[#00F0FF] transition-all duration-300 group-hover:w-4"></span>
      <span className="absolute right-0 top-0 h-0 w-[1px] bg-[#00F0FF] transition-all duration-300 group-hover:h-4"></span>

      {/* High-Tech Icon Emissive Bed */}
      <div className="relative flex h-14 w-14 items-center justify-center rounded-sm border border-[#1F262E] bg-[#07090C] text-[#00F0FF] group-hover:border-[#00F0FF]/20 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.08)] transition-all">
        <Image 
          src={icon} 
          width={28} 
          height={28} 
          alt={`${title} vector node`}
          className="transition-transform group-hover:scale-105" 
        />
      </div>

      {/* Text Hierarchy */}
      <h3 className="mb-4 mt-6 text-lg font-bold font-mono uppercase tracking-tight text-white transition-colors group-hover:text-[#00F0FF]">
        {title}
      </h3>
      
      <p className="text-slate-400 font-sans text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default SingleFeature;