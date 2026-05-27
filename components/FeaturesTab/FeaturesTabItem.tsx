import React from "react";
import { FeatureTab } from "@/types/featureTab";
import Image from "next/image";

const FeaturesTabItem = ({ featureTab }: { featureTab: FeatureTab }) => {
  const { title, desc1, desc2, imageDark } = featureTab;

  return (
    <>
      <div className="flex flex-col-reverse md:flex-row items-center gap-8 lg:gap-19">
        {/* Left Side Copy Parameters */}
        <div className="md:w-1/2 w-full">
          <h2 className="mb-6 text-2xl font-black font-mono uppercase tracking-tight text-white xl:text-3xl">
            {title}
          </h2>
          <p className="mb-4 font-sans text-sm md:text-base leading-relaxed text-slate-300">
            {desc1}
          </p>
          <p className="w-11/12 font-sans text-xs md:text-sm leading-relaxed text-slate-400 border-l border-[#1F262E] pl-4 italic">
            {desc2}
          </p>
        </div>
        
        {/* Right Side Visual Component Framing */}
        <div className="relative mx-auto w-full hidden aspect-562/366 max-w-[550px] md:block md:w-1/2 rounded-sm border border-[#1F262E] bg-[#0D0F12]/40 p-2 backdrop-blur-xs">
          <Image
            src={imageDark}
            alt={title}
            fill
            className="object-contain p-4 opacity-80"
          />
        </div>
      </div>
    </>
  );
};

export default FeaturesTabItem;