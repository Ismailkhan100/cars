
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = (href: string) => {
    setMenuOpen(false);
    setActiveLink(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">

      <motion.nav
        initial={{ opacity: 0, y: -35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`relative mx-auto max-w-[1480px] border transition-all duration-500 ${
          scrolled
            ? "border-white/[0.12] bg-[#080A09]/95 shadow-[0_15px_60px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
            : "border-white/[0.08] bg-[#080A09]/80 backdrop-blur-xl"
        }`}
      >

        {/* TOP ACCENT LINE */}
        <div className="absolute left-0 top-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#A3F52A]/60 to-transparent" />

        <div
          className={`mx-auto flex items-center justify-between px-5 transition-all duration-500 md:px-9 ${
            scrolled ? "h-[72px]" : "h-[84px]"
          }`}
        >

          {/* BRAND */}
          <Link
            href="/"
            onClick={() => closeMenu("/")}
            className="group relative flex shrink-0 items-center gap-3"
          >
            <motion.div
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.4 }}
              className="relative h-[58px] w-[58px] shrink-0"
            >
              <Image
                src="/logo/syed-adil-logo.png"
                alt="Syed Adil Car Care Studio"
                fill
                priority
                sizes="58px"
                className="object-contain"
              />
            </motion.div>

            <div className="flex flex-col">
              <span className="text-[17px] font-semibold tracking-[0.14em] text-white md:text-[19px]">
                SYED <span className="text-[#A3F52A]">ADIL</span>
              </span>

              <div className="mt-[5px] flex items-center gap-2">
                <span className="h-[1px] w-5 bg-[#A3F52A]/80" />
                <span className="text-[8px] font-medium uppercase tracking-[0.28em] text-zinc-400">
                  Car Care Studio
                </span>
              </div>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + index * 0.09,
                  duration: 0.5,
                }}
              >
                <Link
                  href={link.href}
                  onClick={() => closeMenu(link.href)}
                  className={`group relative flex items-center px-4 py-4 text-[10px] font-semibold uppercase tracking-[0.19em] transition-colors duration-300 ${
                    activeLink === link.href
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.name}

                  <motion.span
                    className="absolute bottom-[7px] left-4 right-4 h-[1px] origin-left bg-[#A3F52A]"
                    initial={false}
                    animate={{
                      scaleX: activeLink === link.href ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  <span className="absolute bottom-[5px] left-4 h-[5px] w-[5px] rounded-full bg-[#A3F52A] opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* DESKTOP CTA */}
          <div className="hidden xl:block">
            <Link
              href="/contact"
              className="group relative flex items-center gap-5 overflow-hidden border border-[#A3F52A]/70 px-5 py-[14px] transition-all duration-300 hover:border-[#A3F52A] hover:bg-[#A3F52A]"
            >
              <span className="relative z-10 text-[9px] font-bold uppercase tracking-[0.19em] text-[#A3F52A] transition-colors group-hover:text-black">
                Book A Service
              </span>

              <ArrowUpRight
                size={16}
                className="relative z-10 text-[#A3F52A] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black"
              />
            </Link>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-all hover:border-[#A3F52A] hover:text-[#A3F52A] xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>

        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden border-t border-white/[0.08] bg-[#080A09] xl:hidden"
            >
              <div className="px-6 pb-7 pt-5">

                <div className="mb-6 flex items-center justify-between">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-zinc-500">
                    Navigation
                  </span>

                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#A3F52A]">
                    SA / 01
                  </span>
                </div>

                <div>
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.07, duration: 0.35 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => closeMenu(link.href)}
                        className="group flex items-center justify-between border-b border-white/[0.08] py-5"
                      >
                        <div className="flex items-center gap-5">
                          <span className="text-[9px] tracking-widest text-zinc-600">
                            0{index + 1}
                          </span>

                          <span className="text-sm font-medium uppercase tracking-[0.16em] text-zinc-300 transition-colors group-hover:text-[#A3F52A]">
                            {link.name}
                          </span>
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="text-zinc-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A3F52A]"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  onClick={() => closeMenu("/contact")}
                  className="mt-7 flex items-center justify-between bg-[#A3F52A] px-6 py-[17px] text-[10px] font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-white"
                >
                  Book Your Service
                  <ArrowUpRight size={18} />
                </Link>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                    Drive With Care
                  </span>

                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#A3F52A]">
                    Premium Automotive Care
                  </span>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.nav>
    </header>
  );
}
