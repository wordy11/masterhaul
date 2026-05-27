"use client";
import React from "react";
import { Testimonial } from "@/types/testimonial";
import Image from "next/image";

const SingleTestimonial = ({ review }: { review: Testimonial }) => {
  const { name, designation, image, content } = review;
  
  return (
    <div className="h-full rounded-sm border border-[#1F262E] bg-[#07090C] p-8 relative flex flex-col justify-between shadow-2xl transition-all duration-200 hover:border-[#00F0FF]/30">
      {/* Subtle background industrial accent */}
      <div className="absolute top-0 right-0 w-16 h-[1px] bg-linear-to-l from-[#00F0FF]/20 to-transparent"></div>
      
      <div>
        <div className="mb-6 flex items-center justify-between border-b border-[#1F262E]/60 pb-5">
          <div>
            <h3 className="mb-1 font-mono text-sm font-bold uppercase tracking-wide text-white">
              {name}
            </h3>
            <p className="font-mono text-xs font-bold text-[#00F0FF]/80 uppercase tracking-wider">
              {designation}
            </p>
          </div>
          
          {/* Node Icon Frame */}
          <div className="relative h-10 w-10 overflow-hidden rounded-sm border border-[#1F262E] bg-[#0D0F12] p-1.5 grayscale opacity-70">
            <Image 
              width={40} 
              height={40} 
              className="object-contain w-full h-full" 
              src={image} 
              alt={`${name} node label`} 
            />
          </div>
        </div>

        {/* Transmission Payload Text */}
        <p className="font-sans text-sm leading-relaxed text-slate-400">
          {content}
        </p>
      </div>

      {/* Terminal Footer Metric Border Flag */}
      <div className="mt-6 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-slate-600">
        <span className="h-1 w-1 bg-[#00F0FF]/40 rounded-full"></span>
        Verified Log Payload
      </div>
    </div>
  );
};

export default SingleTestimonial;