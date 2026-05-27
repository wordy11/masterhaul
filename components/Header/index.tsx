"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";

const Header = () => {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [dropdownToggler, setDropdownToggler] = useState(false);
  const [stickyMenu, setStickyMenu] = useState(false);

  const pathUrl = usePathname();

  // Sticky menu scroll tracking
  useEffect(() => {
    const handleStickyMenu = () => {
      if (window.scrollY >= 80) {
        setStickyMenu(true);
      } else {
        setStickyMenu(false);
      }
    };

    window.addEventListener("scroll", handleStickyMenu);
    return () => {
      window.removeEventListener("scroll", handleStickyMenu);
    };
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-99999 w-full border-b transition-all duration-300 font-mono ${
        stickyMenu
          ? "bg-[#07090C]/95 backdrop-blur-md py-4 border-[#1F262E] shadow-xl shadow-black/40"
          : "bg-transparent py-7 border-transparent"
      }`}
    >
      <div className="relative mx-auto max-w-c-1390 items-center justify-between px-4 md:px-8 xl:flex 2xl:px-0">
        <div className="flex w-full items-center justify-between xl:w-1/4">
          <Link href="/" className="relative block">
            {/* Unified high-contrast layout for secure tactical profile */}
            <Image
              src="/images/logo/masterhaul-logo-dark.svg"
              alt="Master Haul Logo"
              width={145}
              height={32}
              className="w-full filter brightness-100"
              priority
            />
          </Link>

          {/* <!-- Hamburger Toggle BTN --> */}
          <button
            aria-label="hamburger Toggler"
            className="block xl:hidden text-white hover:text-[#00F0FF] transition-colors"
            onClick={() => setNavigationOpen(!navigationOpen)}
          >
            <span className="relative block h-5.5 w-5.5 cursor-pointer">
              <span className="absolute right-0 block h-full w-full">
                <span
                  className={`relative left-0 top-0 my-1 block h-0.5 rounded-xs bg-white delay-0 duration-200 ease-in-out ${
                    !navigationOpen ? "w-full! delay-300" : "w-0"
                  }`}
                ></span>
                <span
                  className={`relative left-0 top-0 my-1 block h-0.5 rounded-xs bg-white delay-150 duration-200 ease-in-out ${
                    !navigationOpen ? "delay-400 w-full!" : "w-0"
                  }`}
                ></span>
                <span
                  className={`relative left-0 top-0 my-1 block h-0.5 rounded-xs bg-white delay-200 duration-200 ease-in-out ${
                    !navigationOpen ? "w-full! delay-500" : "w-0"
                  }`}
                ></span>
              </span>
              <span className="du-block absolute right-0 h-full w-full rotate-45">
                <span
                  className={`absolute left-2.5 top-0 block h-full w-0.5 rounded-xs bg-white delay-300 duration-200 ease-in-out ${
                    !navigationOpen ? "h-0! delay-0" : "h-full"
                  }`}
                ></span>
                <span
                  className={`delay-400 absolute left-0 top-2.5 block h-0.5 w-full rounded-xs bg-white duration-200 ease-in-out ${
                    !navigationOpen ? "h-0! delay-200" : "h-0.5"
                  }`}
                ></span>
              </span>
            </span>
          </button>
        </div>

        {/* Nav Menu Start   */}
        <div
          className={`invisible h-0 w-full items-center justify-between xl:visible xl:flex xl:h-auto xl:w-full ${
            navigationOpen &&
            "navbar visible! mt-4 h-auto max-h-[400px] rounded-sm border border-[#1F262E] bg-[#0D0F12] p-7.5 shadow-2xl xl:h-auto xl:p-0 xl:shadow-none xl:border-none xl:bg-transparent"
          }`}
        >
          <nav className="xl:ml-12">
            <ul className="flex flex-col gap-5 xl:flex-row xl:items-center xl:gap-8 text-xs font-bold tracking-wider uppercase">
              {menuData.map((menuItem, key) => (
                <li key={key} className={menuItem.submenu && "group relative"}>
                  {menuItem.submenu ? (
                    <>
                      <button
                        onClick={() => setDropdownToggler(!dropdownToggler)}
                        className="flex cursor-pointer items-center justify-between gap-2 text-slate-300 hover:text-[#00F0FF] transition-colors duration-200"
                      >
                        {menuItem.title}
                        <span>
                          <svg
                            className="h-2.5 w-2.5 cursor-pointer fill-slate-400 group-hover:fill-[#00F0FF] transition-colors duration-200"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512"
                          >
                            <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" />
                          </svg>
                        </span>
                      </button>

                      <ul
                        className={`dropdown border border-[#1F262E] bg-[#0D0F12] rounded-sm min-w-[200px] ${dropdownToggler ? "flex flex-col p-4 gap-3 mt-2 absolute top-full left-0" : "hidden group-hover:flex flex-col p-4 gap-3 absolute top-full left-0"}`}
                      >
                        {menuItem.submenu.map((item, key) => (
                          <li key={key} className="text-[11px] text-slate-400 hover:text-[#00F0FF] transition-colors duration-200 normal-case">
                            <Link href={item.path || "#"}>
                              :: {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      href={`${menuItem.path}`}
                      className={
                        pathUrl === menuItem.path
                          ? "text-[#00F0FF] font-bold"
                          : "text-slate-300 hover:text-[#00F0FF] transition-colors duration-200"
                      }
                    >
                      {pathUrl === menuItem.path && <span className="text-[#00F0FF]/60 mr-1">📂</span>}
                      {menuItem.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-7 flex items-center gap-6 xl:mt-0">
            <ThemeToggler />

            <Link
              href="/tracking"
              className={`text-xs font-bold tracking-wider uppercase transition-colors duration-200 ${
                pathUrl === "/track" ? "text-[#00F0FF]" : "text-slate-400 hover:text-white"
              }`}
            >
              [ Track Node ]
            </Link>

            <Link
              href="/booking"
              className="flex items-center justify-center rounded-sm bg-[#00F0FF] px-6 py-2.5 text-xs font-black uppercase tracking-widest text-black duration-300 ease-in-out hover:bg-[#00D8E6] shadow-lg shadow-cyan-500/10"
            >
              Initialize Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;