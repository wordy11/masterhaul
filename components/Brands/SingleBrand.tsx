"use client";
import React from "react";
import Image from "next/image";
import { Brand } from "@/types/brand";
import { motion } from "framer-motion";

const SingleBrand = ({ brand }: { brand: Brand }) => {
  const { image, href, name, imageLight, id } = brand;

  return (
    <motion.a
      variants={{
        hidden: {
          opacity: 0,
          y: 10,
        },
        visible: {
          opacity: 1,
          y: 0,
        },
      }}
      initial="hidden"
      whileInView="visible"
      transition={{ duration: 0.4, delay: id * 0.05 }}
      viewport={{ once: true }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      // Replaced bg-[#0D0F12]/40 with bg-white/5 (dimmed white) 
      // Replaced hover:bg-[#0D0F12] with hover:bg-white/10 (slightly brighter white on hover)
      className="group relative flex h-24 w-full items-center justify-center rounded-sm border border-[#1F262E] bg-white/5 px-4 transition-all duration-300 hover:border-[#00F0FF]/40 hover:bg-white/10"
    >
      {/* Corner Terminal Micro-Accent */}
      <span className="absolute left-0 top-0 h-1 w-[1px] bg-slate-700 transition-colors group-hover:bg-[#00F0FF]"></span>
      <span className="absolute left-0 top-0 h-[1px] w-1 bg-slate-700 transition-colors group-hover:bg-[#00F0FF]"></span>

      {/* Scalable Container Frame for the Vector Logo Graphic */}
      <div className="relative h-12 w-full max-w-[160px] filter brightness-100 contrast-125 transition-all duration-300 group-hover:brightness-100 group-hover:scale-102">
        {/* Dark Mode Alternative Visual (Default for dark canvas theme layout) */}
        <Image
          className="hidden opacity-40 transition-all duration-300 group-hover:opacity-100 dark:block object-contain"
          src={imageLight || image}
          alt={`Clearance Authority Node ${name}`}
          fill
          sizes="160px"
        />
        {/* Light Mode System Fallback Layer */}
        <Image
          className="block opacity-60 transition-all duration-300 group-hover:opacity-100 dark:hidden object-contain"
          src={image}
          alt={`Clearance Authority Node ${name}`}
          fill
          sizes="160px"
        />
      </div>
    </motion.a>
  );
};

export default SingleBrand;