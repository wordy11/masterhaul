"use client";
import React from "react";

type FaqData = {
  activeFaq: number;
  id: number;
  handleFaqToggle: (id: number) => void;
  quest: string;
  ans: string;
};

const FAQItem = ({ faqData }: { faqData: FaqData }) => {
  const { activeFaq, id, handleFaqToggle, quest, ans } = faqData;
  const isOpen = activeFaq === id;

  return (
    <>
      <div className="flex flex-col border-b border-[#1F262E] last-of-type:border-none bg-[#0D0F12]">
        <button
          onClick={() => handleFaqToggle(id)}
          className="flex cursor-pointer items-center justify-between px-6 py-5 text-left transition-all group lg:px-9 lg:py-6"
        >
          <span className={`font-mono text-sm font-bold uppercase tracking-wide transition-colors duration-200 ${
            isOpen ? "text-[#00F0FF]" : "text-white group-hover:text-slate-300"
          }`}>
            {quest}
          </span>

          <span className={`ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border transition-all duration-200 ${
            isOpen ? "border-[#00F0FF] bg-[#00F0FF]/10 text-[#00F0FF]" : "border-[#1F262E] text-slate-500 group-hover:border-slate-600"
          }`}>
            {isOpen ? (
              <svg
                width="12"
                height="2"
                viewBox="0 0 18 4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.1666 0.833374H10.1666H7.83331H0.833313V3.16671H7.83331H10.1666H17.1666V0.833374Z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg
                width="12"
                height="12"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.83331 7.83337V0.833374H10.1666V7.83337H17.1666V10.1667H10.1666V17.1667H7.83331V10.1667H0.833313V7.83337H7.83331Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </span>
        </button>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-[300px] border-t border-[#1F262E]/50" : "max-h-0"
          }`}
        >
          <p className="px-6 py-5 font-sans text-sm leading-relaxed text-slate-400 bg-[#0A0C0E]/40 lg:px-9 lg:py-6">
            {ans}
          </p>
        </div>
      </div>
    </>
  );
};

export default FAQItem;