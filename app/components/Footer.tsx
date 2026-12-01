
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Camera,
  MoveDownLeft,
  Clock,
  ChevronUp,
  Sparkles,
} from "lucide-react";

const footerLinks = {
  company: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Car Repairing", href: "/services" },
    { name: "Car Washing", href: "/services" },
    { name: "Interior Services", href: "/services" },
    { name: "Car Detailing", href: "/services" },
  ],
};

export default function Footer() {
  const [copyrightYear, setCopyrightYear] = useState<number | null>(null);

  useEffect(() => {
    setCopyrightYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#080A09]">

      {/* Subtle background lighting */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-[#A3F52A]/[0.035] blur-[130px]" />

      {/* Top brand banner */}
      <div className="relative border-b border-white/[0.08]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-6 py-9 md:flex-row md:items-center md:px-12 lg:px-20">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              Syed Adil Car Care Studio
            </p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-white md:text-3xl">
              Drive With Care.
              <span className="text-zinc-500"> Every Detail Matters.</span>
            </h3>
          </div>

          <Link
            href="/contact"
            className="group flex w-fit items-center gap-5 border border-[#A3F52A]/60 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition-all duration-300 hover:bg-[#A3F52A] hover:text-black"
          >
            Get In Touch
            <ArrowUpRight
              size={17}
              className="text-[#A3F52A] transition-colors group-hover:text-black"
            />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto max-w-[1440px] px-6 py-20 md:px-12 lg:px-20">

        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.1fr] lg:gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-4">
              <div className="relative h-[75px] w-[75px] shrink-0 overflow-hidden">
                <Image
                  src="/logo/syed-adil-logo.png"
                  alt="Syed Adil Car Care Studio"
                  fill
                  sizes="75px"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold uppercase tracking-[0.12em]">
                  SYED <span className="text-[#A3F52A]">ADIL</span>
                </h2>
                <p className="mt-1 text-[9px] uppercase tracking-[0.26em] text-zinc-500">
                  Car Care Studio
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-[300px] text-xs leading-7 text-zinc-500">
              Professional automotive care with attention
              to quality, precision and every detail.
              Because your vehicle deserves the best care.
            </p>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-white/10 text-zinc-400 transition-all duration-300 hover:border-[#A3F52A] hover:bg-[#A3F52A] hover:text-black"
              >
                <Camera size={17} />
              </Link>

              <Link
                href="https://www.facebook.com/"
                target="_blank"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-white/10 text-zinc-400 transition-all duration-300 hover:border-[#A3F52A] hover:bg-[#A3F52A] hover:text-black"
              >
                <MoveDownLeft size={17} />
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <div className="mb-7 mt-4 h-[2px] w-9 bg-[#A3F52A]" />

            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-xs text-zinc-500 transition-colors duration-300 hover:text-[#A3F52A]"
                  >
                    <span className="h-[1px] w-0 bg-[#A3F52A] transition-all duration-300 group-hover:w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Our Services
            </h3>

            <div className="mb-7 mt-4 h-[2px] w-9 bg-[#A3F52A]" />

            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-xs text-zinc-500 transition-colors duration-300 hover:text-[#A3F52A]"
                  >
                    <span className="h-[1px] w-0 bg-[#A3F52A] transition-all duration-300 group-hover:w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Get In Touch
            </h3>

            <div className="mb-7 mt-4 h-[2px] w-9 bg-[#A3F52A]" />

            <div className="space-y-6">

              <a
                href="tel:9697814071"
                className="group flex items-start gap-4"
              >
                <Phone
                  size={17}
                  className="mt-1 shrink-0 text-[#A3F52A]"
                />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                    Call Us
                  </p>
                  <p className="mt-2 text-xs text-zinc-300 transition-colors group-hover:text-[#A3F52A]">
                    9697814071
                  </p>
                </div>
              </a>

              <a
                href="mailto:info@example.com"
                className="group flex items-start gap-4"
              >
                <Mail
                  size={17}
                  className="mt-1 shrink-0 text-[#A3F52A]"
                />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                    Email Us
                  </p>
                  <p className="mt-2 text-xs text-zinc-300 transition-colors group-hover:text-[#A3F52A]">
                    Contact Us
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <Clock
                  size={17}
                  className="mt-1 shrink-0 text-[#A3F52A]"
                />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                    Working Hours
                  </p>
                  <p className="mt-2 text-xs leading-6 text-zinc-300">
                    Contact us for availability
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-6 py-6 md:flex-row md:items-center md:px-12 lg:px-20">

          <p className="text-[10px] tracking-wide text-zinc-600">
            © {copyrightYear ? `${copyrightYear} ` : ""}Syed Adil Car Care Studio.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-[10px] text-zinc-600 transition-colors hover:text-[#A3F52A]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-[10px] text-zinc-600 transition-colors hover:text-[#A3F52A]"
            >
              Terms & Conditions
            </Link>

            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center border border-white/10 text-zinc-400 transition-all hover:border-[#A3F52A] hover:bg-[#A3F52A] hover:text-black"
            >
              <ChevronUp size={18} />
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
