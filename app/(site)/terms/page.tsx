"use client";

import React, { useState, useEffect } from "react";

interface Section {
  id: string;
  title: string;
}

export default function TermsAndConditionsPage() {
  const [activeSection, setActiveSection] = useState<string>("sec-1");

  const sections: Section[] = [
    { id: "sec-1", title: "1. Eligibility & Compliance" },
    { id: "sec-2", title: "2. Acceptable Use" },
    { id: "sec-3", title: "3. Fees & Payments" },
    { id: "sec-4", title: "4. Intellectual Property" },
    { id: "sec-5", title: "5. Liability & Disclaimers" },
    { id: "sec-6", title: "6. Governing Law" },
    { id: "sec-7", title: "7. Account Suspension" },
    { id: "sec-8", title: "8. Contact Information" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section.id);

        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);

    if (el) {
      window.scrollTo({
        top: el.offsetTop - 120,
        behavior: "smooth",
      });

      setActiveSection(id);
    }
  };

  return (
    <div className="bg-[#090B0E] min-h-screen text-slate-300 font-mono relative antialiased selection:bg-[#00F0FF] selection:text-black print:bg-white print:text-black">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#FF2E93] via-[#00F0FF] to-[#FF2E93] print:hidden" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12">
        <div className="mb-10 border-b border-slate-900 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 print:border-b-2 print:border-black">
          <div>
            <span className="text-[10px] tracking-widest text-[#00F0FF] font-black block mb-1 print:hidden">
              // LEGAL_COMPLIANCE_FRAMEWORK
            </span>

            <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight print:text-black print:text-2xl">
              Terms & Conditions
            </h1>

            <p className="text-xs text-slate-500 font-medium mt-1 print:text-black uppercase tracking-wide">
              MASTER HAUL LOGISTICS LLC • LAST UPDATED: MAY 24, 2026
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 bg-[#10141A] border border-slate-800 text-[10px] font-black text-slate-400 hover:border-[#00F0FF] hover:text-[#00F0FF] transition-colors active:bg-slate-950 flex items-center gap-2 rounded-sm print:hidden"
          >
            [#] PRINT_DOCUMENT
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-3 sticky top-6 space-y-2 hidden lg:block print:hidden">
            <span className="text-[9px] text-slate-600 font-black block uppercase tracking-wider mb-3">
              // DOCUMENT_INDEX
            </span>

            <div className="border-l border-slate-900 space-y-1">
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`w-full text-left text-xs block py-2 pl-4 transition-all uppercase font-bold border-l-2 -ml-[1px] ${
                    activeSection === sec.id
                      ? "text-[#00F0FF] border-l-[#00F0FF] bg-[#0A1017]"
                      : "text-slate-500 border-l-transparent hover:text-slate-300 hover:border-l-slate-700"
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </div>
          </aside>

          <main className="lg:col-span-9 bg-[#040608] border border-slate-900 rounded-sm p-6 sm:p-8 space-y-10 shadow-xl print:border-none print:bg-white print:p-0 print:shadow-none">
            <div className="text-xs sm:text-sm leading-relaxed text-slate-400 space-y-4 print:text-black">
              <p>
                Welcome to <strong className="text-white print:text-black">Master Haul Logistics LLC</strong>
                ("Company", "we", "our", or "us"). These Terms and Conditions
                ("Terms") govern your access to and use of our logistics management,
                freight coordination, shipment tracking, dispatch optimization, and
                related software services (collectively, the "Services").
              </p>

              <p>
                By accessing, registering for, or using the Services, you acknowledge
                that you have read, understood, and agreed to be legally bound by
                these Terms.
              </p>
            </div>

            <section id="sec-1" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                1. Eligibility & Regulatory Compliance
              </h2>

              <div className="text-xs sm:text-sm text-slate-400 leading-relaxed space-y-4 print:text-black">
                <p>
                  To use the Services, users must create and maintain an accurate and
                  complete account profile. Carriers, brokers, shippers, and logistics
                  operators are responsible for ensuring that all information provided
                  to the Company remains current and compliant with applicable laws.
                </p>

                <ul className="space-y-3 pl-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>
                      <strong className="text-slate-200 print:text-black">
                        Operating Authority:
                      </strong>{" "}
                      Motor carriers must maintain all licenses, permits,
                      registrations, operating authority, and insurance coverage
                      required under applicable transportation regulations,
                      including FMCSA and DOT requirements where applicable.
                    </span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>
                      <strong className="text-slate-200 print:text-black">
                        Account Security:
                      </strong>{" "}
                      Users are solely responsible for safeguarding account
                      credentials and for all activities conducted through their
                      accounts.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            <section id="sec-2" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                2. Acceptable Use
              </h2>

              <div className="text-xs sm:text-sm text-slate-400 leading-relaxed space-y-4 print:text-black">
                <p>
                  Users may not access or use the Services in any manner that is
                  unlawful, fraudulent, harmful, or intended to disrupt platform
                  operations.
                </p>

                <ul className="space-y-3 pl-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>Use automated tools, bots, crawlers, or scraping technologies to extract platform data without prior written authorization.</span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>Upload false shipment records, inaccurate tracking information, or misleading operational data.</span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>Attempt to interfere with, compromise, or gain unauthorized access to Company systems, infrastructure, or user accounts.</span>
                  </li>
                </ul>

                <p>
                  We reserve the right to suspend or terminate access to the Services
                  for violations of these Terms or any conduct that may negatively
                  impact platform integrity or security.
                </p>
              </div>
            </section>

            <section id="sec-3" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                3. Fees, Billing & Payments
              </h2>

              <div className="text-xs sm:text-sm text-slate-400 leading-relaxed space-y-4 print:text-black">
                <p>
                  Certain Services may require payment of subscription fees,
                  transaction fees, usage-based charges, or other applicable costs.
                  All fees will be disclosed through the platform or agreed upon in
                  writing.
                </p>

                <p>
                  Users agree to pay all invoices and charges within the applicable
                  payment period. Overdue balances may accrue interest at a rate of
                  <strong className="text-white print:text-black"> 1.5% per month </strong>
                  or the maximum amount permitted by law, whichever is lower.
                </p>

                <p>
                  The Company reserves the right to suspend access to the Services for
                  accounts with unpaid balances.
                </p>
              </div>
            </section>

            <section id="sec-4" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                4. Intellectual Property
              </h2>

              <div className="text-xs sm:text-sm text-slate-400 leading-relaxed space-y-4 print:text-black">
                <p>
                  The Services, including all software, source code, platform
                  architecture, workflows, graphics, trademarks, branding, and related
                  materials, are owned by or licensed to Master Haul Logistics LLC and
                  are protected under applicable intellectual property laws.
                </p>

                <p>
                  Except as expressly authorized in writing, users may not reproduce,
                  distribute, modify, reverse engineer, decompile, or create
                  derivative works based on any portion of the Services.
                </p>
              </div>
            </section>

            <section id="sec-5" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                5. Liability & Disclaimers
              </h2>

              <div className="border border-slate-900 bg-[#090B0E] p-4 text-xs leading-relaxed text-slate-400 rounded-sm print:border-2 print:border-black print:bg-white print:text-black">
                <span className="text-[#FF2E93] font-black block text-[10px] tracking-widest mb-1 print:text-black">
                  // LIABILITY_NOTICE
                </span>

                <span className="uppercase font-bold tracking-tight block text-slate-200 mb-2 print:text-black">
                  SERVICE DISCLAIMER & LIMITATION OF LIABILITY
                </span>

                THE SERVICES ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS
                WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED.
              </div>

              <div className="text-xs sm:text-sm text-slate-400 leading-relaxed space-y-4 print:text-black">
                <p>
                  Master Haul Logistics LLC does not guarantee uninterrupted
                  availability, error-free operation, or the accuracy of shipment,
                  tracking, routing, or logistics data made available through the
                  platform.
                </p>

                <p>
                  To the maximum extent permitted by law, the Company shall not be
                  liable for indirect, incidental, special, consequential, or punitive
                  damages, including loss of profits, business interruption, cargo
                  loss, cargo theft, delivery delays, or operational disruptions.
                </p>

                <p>
                  The Company’s total cumulative liability arising out of or relating
                  to the Services shall not exceed the total amount paid by the user
                  during the six (6) months preceding the event giving rise to the
                  claim.
                </p>
              </div>
            </section>

            <section id="sec-6" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                6. Governing Law & Dispute Resolution
              </h2>

              <div className="text-xs sm:text-sm text-slate-400 leading-relaxed space-y-4 print:text-black">
                <p>
                  These Terms shall be governed by and interpreted in accordance with
                  the laws of the State of Delaware, without regard to conflict of law
                  principles.
                </p>

                <p>
                  Any dispute arising out of or relating to these Terms or the
                  Services shall first be addressed through good-faith negotiations.
                </p>

                <p>
                  If a dispute cannot be resolved informally, it shall be resolved
                  through binding arbitration in accordance with the rules of the
                  American Arbitration Association.
                </p>
              </div>
            </section>

            <section id="sec-7" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                7. Account Suspension & Termination
              </h2>

              <div className="text-xs sm:text-sm text-slate-400 leading-relaxed space-y-4 print:text-black">
                <p>
                  We reserve the right to suspend, restrict, or terminate access to
                  the Services at our discretion where:
                </p>

                <ul className="space-y-3 pl-2">
                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>The user violates these Terms;</span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>The user engages in fraudulent or unlawful activity;</span>
                  </li>

                  <li className="flex items-start gap-2">
                    <span className="text-[#00F0FF] mt-0.5 print:text-black">•</span>
                    <span>The user’s actions create security, operational, or reputational risks for the Company or other users.</span>
                  </li>
                </ul>

                <p>
                  Termination of access does not relieve users of outstanding payment
                  obligations or liabilities incurred prior to termination.
                </p>
              </div>
            </section>

            <section id="sec-8" className="scroll-mt-28 space-y-4">
              <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 print:text-black print:text-base print:border-b print:border-slate-300">
                <span className="text-[#FF2E93] print:hidden">//</span>
                8. Contact Information
              </h2>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed print:text-black">
                For legal inquiries, compliance requests, or operational support,
                please contact:
              </p>

              <div className="bg-[#090B0E] border border-slate-900 p-4 space-y-2 text-xs text-slate-400 rounded-sm print:border-none print:bg-white print:text-black">
                <div>
                  <span className="text-slate-600 font-bold print:text-black">
                    ENTITY:
                  </span>{" "}
                  Master Haul Logistics LLC
                </div>

                <div>
                  <span className="text-slate-600 font-bold print:text-black">
                    EMAIL:
                  </span>{" "}
                  legal@masterhaul.site
                </div>

                {/* <div>
                  <span className="text-slate-600 font-bold print:text-black">
                    ADDRESS:
                  </span>{" "}
                  [Insert Business Address]
                </div> */}
              </div>
            </section>
          </main>
        </div>

        <div className="mt-6 bg-[#040608] border border-slate-900 p-3 text-[10px] text-slate-600 rounded-xs flex justify-between items-center print:hidden">
          <span>// LEGAL_STATUS: ACTIVE</span>
          <span>DOCUMENT_HASH_VERIFIED</span>
        </div>
      </div>
    </div>
  );
}
