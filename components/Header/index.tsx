"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";

const Header = () => {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [stickyMenu, setStickyMenu] = useState(false);

  const pathUrl = usePathname();

  useEffect(() => {
    const handleStickyMenu = () => {
      setStickyMenu(window.scrollY >= 80);
    };

    window.addEventListener("scroll", handleStickyMenu);
    return () => window.removeEventListener("scroll", handleStickyMenu);
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = navigationOpen ? "hidden" : "auto";
  }, [navigationOpen]);

  const closeMenu = () => {
    setNavigationOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-[9999] w-full border-b transition-all duration-300 font-mono ${
        stickyMenu
          ? "bg-[#07090C]/95 backdrop-blur-md py-4 border-[#1F262E] shadow-xl shadow-black/40"
          : "bg-transparent py-7 border-transparent"
      }`}
    >
      <div className="relative mx-auto max-w-c-1390 flex items-center justify-between px-4 md:px-8 xl:px-0">
        {/* LOGO + HAMBURGER */}
        <div className="flex w-full xl:w-1/4 items-center justify-between">
          <Link href="/" className="block" onClick={closeMenu}>
            <Image
              src="/images/logo/logo.jpg"
              alt="Master Haul Logo"
              width={145}
              height={32}
              className="w-full"
              priority
            />
          </Link>

          {/* HAMBURGER */}
          <button
            className="xl:hidden text-white p-2"
            onClick={() => setNavigationOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 w-6 bg-white transition ${
                  navigationOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-white transition ${
                  navigationOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-white transition ${
                  navigationOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* NAV */}
        <div
          className={`
            fixed xl:static top-0 left-0 h-screen xl:h-auto w-full xl:w-full
            bg-[#0D0F12] xl:bg-transparent
            xl:flex items-center justify-between
            transition-transform duration-300
            ${navigationOpen ? "translate-x-0" : "-translate-x-full xl:translate-x-0"}
          `}
        >
          <div className="flex flex-col xl:flex-row xl:items-center gap-6 p-6 xl:p-0 xl:ml-12 mt-20 xl:mt-0">
            <nav>
              <ul className="flex flex-col xl:flex-row gap-6 xl:gap-8 text-xs font-bold uppercase tracking-wider">
                {menuData.map((menuItem, key) => (
                  <li key={key} className="relative">
                    {menuItem.submenu ? (
                      <>
                        <button
                          onClick={() =>
                            setOpenDropdown(openDropdown === key ? null : key)
                          }
                          className="flex items-center justify-between gap-2 text-slate-300 hover:text-[#00F0FF]"
                        >
                          {menuItem.title}
                        </button>

                        {/* DROPDOWN */}
                        <ul
                          className={`
                            xl:absolute xl:top-full xl:left-0
                            mt-2 xl:mt-2
                            bg-[#0D0F12] border border-[#1F262E]
                            rounded-sm min-w-[200px] p-4 gap-3 flex flex-col
                            ${openDropdown === key ? "block" : "hidden xl:group-hover:flex"}
                          `}
                        >
                          {menuItem.submenu.map((item, i) => (
                            <li
                              key={i}
                              className="text-[11px] text-slate-400 hover:text-[#00F0FF]"
                            >
                              <Link href={item.path || "#"} onClick={closeMenu}>
                                :: {item.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link
                        href={menuItem.path || "#"}
                        onClick={closeMenu}
                        className={
                          pathUrl === menuItem.path
                            ? "text-[#00F0FF]"
                            : "text-slate-300 hover:text-[#00F0FF]"
                        }
                      >
                        {menuItem.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* ACTIONS */}
            <div className="flex flex-col xl:flex-row gap-6 xl:items-center mt-6 xl:mt-0">
              <ThemeToggler />

              <Link
                href="/tracking"
                onClick={closeMenu}
                className="text-xs font-bold uppercase text-slate-400 hover:text-white"
              >
                Track Node
              </Link>

              <Link
                href="/booking"
                onClick={closeMenu}
                className="flex justify-center rounded-sm bg-[#00F0FF] px-6 py-3 text-xs font-black uppercase text-black hover:bg-[#00D8E6]"
              >
                Initialize Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;