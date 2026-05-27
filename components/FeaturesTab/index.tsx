"use client";

import Image from "next/image";
import { useState } from "react";
import FeaturesTabItem from "./FeaturesTabItem";
import featuresTabData from "./featuresTabData";
import { motion } from "framer-motion";

const FeaturesTab = () => {
  const [currentTab, setCurrentTab] = useState("tabOne");

  return (
    <>
      {/* <!-- ===== Features Tab Start ===== --> */}
      <section className="relative pb-20 pt-18.5 lg:pb-22.5 bg-[#07090C] border-b border-[#1F262E]">
        <div className="relative mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
          
          {/* Grid background texture styling overlay */}
          <div className="absolute -top-16 -z-1 mx-auto h-[350px] w-[90%] opacity-20 mix-blend-screen">
            <Image
              fill
              src="/images/shape/shape-dotted-dark.svg"
              alt="Operational Grid Network Background"
            />
          </div>

          {/* <!-- Tab Menus Start --> */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: -20 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="animate_top mb-15 flex flex-wrap justify-center rounded-sm border border-[#1F262E] bg-[#0D0F12]/80 backdrop-blur-md shadow-2xl md:flex-nowrap md:items-center lg:gap-7.5 xl:mb-21.5 xl:gap-12.5"
          >
            {/* Tab 01 */}
            <div
              onClick={() => setCurrentTab("tabOne")}
              className={`relative flex w-full cursor-pointer items-center gap-4 border-b border-[#1F262E] px-6 py-4 last:border-0 md:w-auto md:border-0 xl:px-13.5 xl:py-5 transition-all duration-200 ${
                currentTab === "tabOne"
                  ? "bg-[#161B22]/50 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:bg-[#00F0FF]"
                  : "hover:bg-[#161B22]/20"
              }`}
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-sm border font-mono text-xs font-bold transition-colors ${
                currentTab === "tabOne" ? "border-[#00F0FF] text-[#00F0FF] bg-[#00F0FF]/5" : "border-[#1F262E] text-slate-500"
              }`}>
                01
              </div>
              <div className="md:w-3/5 lg:w-auto">
                <button className={`font-mono text-xs font-bold uppercase tracking-wider text-left transition-colors ${
                  currentTab === "tabOne" ? "text-white" : "text-slate-400"
                }`}>
                  Control Center
                </button>
              </div>
            </div>

            {/* Tab 02 */}
            <div
              onClick={() => setCurrentTab("tabTwo")}
              className={`relative flex w-full cursor-pointer items-center gap-4 border-b border-[#1F262E] px-6 py-4 last:border-0 md:w-auto md:border-0 xl:px-13.5 xl:py-5 transition-all duration-200 ${
                currentTab === "tabTwo"
                  ? "bg-[#161B22]/50 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:bg-[#00F0FF]"
                  : "hover:bg-[#161B22]/20"
              }`}
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-sm border font-mono text-xs font-bold transition-colors ${
                currentTab === "tabTwo" ? "border-[#00F0FF] text-[#00F0FF] bg-[#00F0FF]/5" : "border-[#1F262E] text-slate-500"
              }`}>
                02
              </div>
              <div className="md:w-3/5 lg:w-auto">
                <button className={`font-mono text-xs font-bold uppercase tracking-wider text-left transition-colors ${
                  currentTab === "tabTwo" ? "text-white" : "text-slate-400"
                }`}>
                  Secure Manifests
                </button>
              </div>
            </div>

            {/* Tab 03 */}
            <div
              onClick={() => setCurrentTab("tabThree")}
              className={`relative flex w-full cursor-pointer items-center gap-4 border-b border-[#1F262E] px-6 py-4 last:border-0 md:w-auto md:border-0 xl:px-13.5 xl:py-5 transition-all duration-200 ${
                currentTab === "tabThree"
                  ? "bg-[#161B22]/50 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:bg-[#00F0FF]"
                  : "hover:bg-[#161B22]/20"
              }`}
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-sm border font-mono text-xs font-bold transition-colors ${
                currentTab === "tabThree" ? "border-[#00F0FF] text-[#00F0FF] bg-[#00F0FF]/5" : "border-[#1F262E] text-slate-500"
              }`}>
                03
              </div>
              <div className="md:w-3/5 lg:w-auto">
                <button className={`font-mono text-xs font-bold uppercase tracking-wider text-left transition-colors ${
                  currentTab === "tabThree" ? "text-white" : "text-slate-400"
                }`}>
                  Encrypted Hardware
                </button>
              </div>
            </div>
          </motion.div>
          {/* <!-- Tab Menus End --> */}

          {/* <!-- Tab Content Start --> */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: -10 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="animate_top mx-auto max-w-c-1154"
          >
            {featuresTabData.map((feature, key) => (
              <div
                className={feature.id === currentTab ? "block" : "hidden"}
                key={key}
              >
                <FeaturesTabItem featureTab={feature} />
              </div>
            ))}
          </motion.div>
          {/* <!-- Tab Content End --> */}
        </div>
      </section>
      {/* <!-- ===== Features Tab End ===== --> */}
    </>
  );
};

export default FeaturesTab;