"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import FAQItem from "./FAQItem";
import faqData from "./faqData";

const FAQ = () => {
  const [activeFaq, setActiveFaq] = useState(1);

  const handleFaqToggle = (id: number) => {
    activeFaq === id ? setActiveFaq(0) : setActiveFaq(id);
  };

  return (
    <>
      {/* <!-- ===== FAQ Start ===== --> */}
      <section className="overflow-hidden pb-20 lg:pb-25 xl:pb-30 bg-[#07090C] border-b border-[#1F262E] pt-10">
        <div className="relative mx-auto max-w-c-1235 px-4 md:px-8 xl:px-0">
          
          {/* System Coordinate Grid Texture Overlay */}
          <div className="absolute -bottom-16 -z-1 h-full w-full opacity-10 mix-blend-screen pointer-events-none">
            <Image
              fill
              src="/images/shape/shape-dotted-dark-02.svg"
              alt="Operational Matrix Grid"
            />
          </div>

          <div className="flex flex-wrap gap-8 md:flex-nowrap md:items-start xl:gap-32.5">
            
            {/* Left Parameter Label Side */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left md:w-2/5 lg:w-1/2 md:sticky md:top-24"
            >
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF2E93] uppercase block mb-3">
                SYSTEM DOCUMENTATION
              </span>
              <h2 className="mb-6 text-2xl font-black font-mono uppercase tracking-tight text-white xl:text-4xl">
                Operational Protocols <br />
                <span className="text-slate-500">&amp; Architecture FAQ</span>
              </h2>
              
              <div className="h-[2px] w-12 bg-[#00F0FF] mb-6"></div>

              <a
                href="/docs"
                className="group inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-[#00F0FF] transition-colors"
              >
                Access Full Spec Sheets
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                  className="transform transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path
                    d="M10.4767 6.16701L6.00668 1.69701L7.18501 0.518677L13.6667 7.00034L7.18501 13.482L6.00668 12.3037L10.4767 7.83368H0.333344V6.16701H10.4767Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </motion.div>

            {/* Right Interactive Accordion Side */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="animate_right md:w-3/5 lg:w-1/2"
            >
              <div className="rounded-sm border border-[#1F262E] bg-[#0D0F12] divide-y divide-[#1F262E] shadow-2xl">
                {faqData.map((faq, key) => (
                  <FAQItem
                    key={key}
                    faqData={{ ...faq, activeFaq, handleFaqToggle }}
                  />
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      {/* <!-- ===== FAQ End ===== --> */}
    </>
  );
};

export default FAQ;