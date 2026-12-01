
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Droplets,
  Gem,
  Car,
  Sun,
  Wind,
  CircleDot,
  Paintbrush,
  ScanLine,
  Check,
  CheckCircle2,
  Clock3,
  ChevronRight,
  Wrench,
  Layers3,
} from "lucide-react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const services = [
  {
    number: "01",
    title: "Ceramic Coating",
    category: "PAINT PROTECTION",
    description:
      "Enhance your vehicle's gloss and help protect its paintwork with a professional ceramic coating treatment.",
    image: "/images/service-ceramic.jpg",
    icon: ShieldCheck,
    features: [
      "Enhanced paint gloss",
      "Hydrophobic surface properties",
      "Easier routine cleaning",
      "Additional paint protection",
    ],
  },
  {
    number: "02",
    title: "Paint Protection Film",
    category: "ADVANCED PROTECTION",
    description:
      "A transparent protective film designed to help guard vulnerable painted surfaces against everyday road wear.",
    image: "/images/service-ppf.jpg",
    icon: Layers3,
    features: [
      "Transparent protective layer",
      "Helps resist minor scratches",
      "Protection against road debris",
      "Preserves original paint appearance",
    ],
  },
  {
    number: "03",
    title: "Paint Correction",
    category: "PAINT RESTORATION",
    description:
      "Refine the appearance of your vehicle's paint by addressing visible swirl marks, light scratches and imperfections.",
    image: "/images/service-paint-correction.jpg",
    icon: ScanLine,
    features: [
      "Swirl mark reduction",
      "Surface refinement",
      "Improved paint clarity",
      "Enhanced reflective finish",
    ],
  },
  {
    number: "04",
    title: "Exterior Detailing",
    category: "EXTERIOR CARE",
    description:
      "A detailed exterior cleaning process that gives your vehicle a refreshed and well-maintained appearance.",
    image: "/images/service-exterior.jpg",
    icon: Car,
    features: [
      "Detailed exterior cleaning",
      "Wheel and tyre care",
      "Careful surface treatment",
      "Clean and refined finish",
    ],
  },
  {
    number: "05",
    title: "Interior Deep Cleaning",
    category: "INTERIOR CARE",
    description:
      "Give your cabin a fresh feel with detailed cleaning of seats, carpets, mats, dashboard and interior surfaces.",
    image: "/images/service-interior.jpg",
    icon: Sparkles,
    features: [
      "Seat and carpet cleaning",
      "Dashboard and console care",
      "Door panel cleaning",
      "Interior surface treatment",
    ],
  },
  {
    number: "06",
    title: "Machine Polishing",
    category: "GLOSS ENHANCEMENT",
    description:
      "Improve the appearance of your vehicle's paintwork with a carefully selected polishing process.",
    image: "/images/service-polishing.jpg",
    icon: Paintbrush,
    features: [
      "Paint gloss enhancement",
      "Surface refinement",
      "Improved colour depth",
      "Smooth visual finish",
    ],
  },
  {
    number: "07",
    title: "Engine Bay Cleaning",
    category: "DETAILED CLEANING",
    description:
      "Careful cleaning of accessible engine bay surfaces to remove accumulated dust and grime.",
    image: "/images/service-engine.jpg",
    icon: Wrench,
    features: [
      "Careful surface cleaning",
      "Dust and grime removal",
      "Attention to accessible areas",
      "Neat finishing",
    ],
  },
  {
    number: "08",
    title: "Glass Treatment",
    category: "VISIBILITY CARE",
    description:
      "Professional glass cleaning and optional water-repellent treatment for a cleaner, clearer finish.",
    image: "/images/service-glass.jpg",
    icon: Droplets,
    features: [
      "Glass surface cleaning",
      "Water-repellent treatment option",
      "Streak-conscious finishing",
      "Improved surface clarity",
    ],
  },
  {
    number: "09",
    title: "Headlight Restoration",
    category: "RESTORATION",
    description:
      "Refresh dull or hazy headlight lenses with suitable restoration techniques and finishing treatments.",
    image: "/images/service-headlight.jpg",
    icon: Sun,
    features: [
      "Lens surface assessment",
      "Haze reduction where suitable",
      "Improved lens appearance",
      "Protective finishing options",
    ],
  },
  {
    number: "10",
    title: "Wheel & Tyre Detailing",
    category: "WHEEL CARE",
    description:
      "Give your wheels and tyres focused attention with thorough cleaning and a refined final appearance.",
    image: "/images/service-wheel.jpg",
    icon: CircleDot,
    features: [
      "Wheel face cleaning",
      "Tyre cleaning",
      "Removal of surface grime",
      "Tyre dressing option",
    ],
  },
  {
    number: "11",
    title: "Leather Care",
    category: "INTERIOR PROTECTION",
    description:
      "Clean and care for suitable leather surfaces to maintain their appearance and feel.",
    image: "/images/service-leather.jpg",
    icon: Gem,
    features: [
      "Leather surface cleaning",
      "Suitable conditioning",
      "Careful application",
      "Refined interior finish",
    ],
  },
  {
    number: "12",
    title: "Maintenance Detailing",
    category: "ONGOING CAR CARE",
    description:
      "Keep your vehicle looking its best with periodic cleaning and maintenance-focused detailing.",
    image: "/images/service-maintenance.jpg",
    icon: Clock3,
    features: [
      "Routine exterior care",
      "Interior upkeep",
      "Surface condition checks",
      "Consistent vehicle appearance",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We understand your vehicle, its current condition and the results you are looking for.",
  },
  {
    number: "02",
    title: "Assessment",
    description:
      "We assess the surfaces and discuss suitable services and treatment options.",
  },
  {
    number: "03",
    title: "Professional Care",
    description:
      "The selected treatment is carried out with attention to detail and careful workmanship.",
  },
  {
    number: "04",
    title: "Final Inspection",
    description:
      "We review the completed work and walk you through the care recommendations.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-[#080909] text-white">

      {/* HERO */}
      <section className="relative flex min-h-[72vh] items-end overflow-hidden">
        <Image
          src="/images/hero-car.jpg"
          alt="Premium automotive detailing"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080909] via-transparent to-black/20" />

        <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-20 pt-40 md:px-12 lg:px-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div
              variants={reveal}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#A3F52A]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#A3F52A]">
                Our Services
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] md:text-7xl lg:text-8xl"
            >
              More than care.
              <br />
              <span className="text-[#A3F52A]">A finer standard.</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-sm leading-8 text-white/65 md:text-base"
            >
              Discover professional car care solutions designed to enhance,
              protect and maintain your vehicle. Every service receives the
              attention it deserves.
            </motion.p>

            <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 bg-[#A3F52A] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:bg-white"
              >
                Book a Consultation
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#all-services"
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#A3F52A] hover:text-[#A3F52A]"
              >
                Explore Services <ArrowRight size={16} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-2 md:items-end">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              The Art of Automotive Care
            </span>
            <h2 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-[-0.05em] md:text-6xl">
              Every surface.
              <br />
              <span className="text-white/35">Every detail.</span>
              <br />
              One destination.
            </h2>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-sm leading-8 text-white/55 md:text-base">
              From advanced paint protection to detailed interior care, our
              services are designed around the needs of your vehicle. We focus
              on suitable treatments, careful workmanship and a professional
              experience from start to finish.
            </p>
            <div className="mt-8 flex items-center gap-4 border-l border-[#A3F52A] pl-5">
              <span className="text-3xl font-semibold tracking-tight text-[#A3F52A]">
                10+
              </span>
              <span className="text-[10px] uppercase leading-5 tracking-[0.2em] text-white/55">
                Years of experience
                <br />
                in car care
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ALL SERVICES */}
      <section
        id="all-services"
        className="bg-[#101211] px-6 py-24 md:px-12 md:py-32 lg:px-20"
      >
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-9 bg-[#A3F52A]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                  Explore Our Expertise
                </span>
              </div>
              <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
                Our services.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              A complete range of automotive care treatments, thoughtfully
              presented to help you find the right service for your vehicle.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.number}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.65, delay: (index % 3) * 0.1 }}
                  className="group flex flex-col border border-white/[0.08] bg-[#090b0a] transition-all duration-500 hover:-translate-y-2 hover:border-[#A3F52A]/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1d1b]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                    <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center border border-white/30 bg-black/40 text-[#A3F52A] backdrop-blur-md">
                      <Icon size={21} />
                    </div>

                    <span className="absolute right-5 top-6 text-xs tracking-[0.2em] text-white/75">
                      {service.number}
                    </span>

                    <span className="absolute bottom-5 left-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#A3F52A]">
                      {service.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 min-h-[72px] text-xs leading-7 text-white/50">
                      {service.description}
                    </p>

                    <div className="my-6 h-px bg-white/10" />

                    <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.23em] text-white/45">
                      Service Highlights
                    </p>

                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-xs text-white/65"
                        >
                          <Check
                            size={14}
                            className="mt-0.5 shrink-0 text-[#A3F52A]"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="group/link mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-[#A3F52A]"
                    >
                      Enquire About Service
                      <ArrowUpRight
                        size={17}
                        className="text-[#A3F52A] transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROTECTION */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[5/4] overflow-hidden"
          >
            <Image
              src="/images/service-ppf.jpg"
              alt="Luxury vehicle paint protection treatment"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3 border border-white/20 bg-black/40 px-4 py-3 backdrop-blur-md">
              <ShieldCheck className="text-[#A3F52A]" size={20} />
              <span className="text-[9px] uppercase tracking-[0.2em]">
                Protection-focused care
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A3F52A]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                Premium Protection
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.05em] md:text-6xl">
              Preserve the
              <br />
              <span className="text-[#A3F52A]">beauty of your car.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-white/55">
              Your vehicle's exterior deserves attention beyond a regular
              wash. Explore suitable protection treatments that help maintain
              its appearance and make routine care easier.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Ceramic coating solutions",
                "Paint protection film options",
                "Paint correction and gloss enhancement",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={17} className="text-[#A3F52A]" />
                  <span className="text-sm text-white/70">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-4 bg-[#A3F52A] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:bg-white"
            >
              Discuss Your Requirements
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#101211] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              How We Work
            </span>
            <h2 className="mt-6 text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
              A process built
              <br />
              around your car.
            </h2>
            <p className="mt-6 text-sm leading-7 text-white/50">
              A clear and thoughtful approach from the first conversation to
              the final inspection.
            </p>
          </motion.div>

          <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-[#101211] px-7 py-9 transition-colors hover:bg-[#171c18]"
              >
                <span className="text-4xl font-light tracking-[-0.05em] text-[#A3F52A]/70">
                  {step.number}
                </span>
                <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-xs leading-7 text-white/45">
                  {step.description}
                </p>
                <div className="mt-8 h-px w-10 bg-[#A3F52A]/60 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <Image
          src="/images/cta-car.jpg"
          alt="Luxury vehicle in a detailing studio"
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/30" />

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mx-auto max-w-[1400px]"
        >
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A3F52A]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                Let's Talk About Your Car
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] md:text-7xl">
              The right care
              <br />
              starts <span className="text-[#A3F52A]">here.</span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-7 text-white/60 md:text-base">
              Not sure which service is right for your vehicle? Get in touch
              with our studio. We will help you explore suitable options.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 bg-[#A3F52A] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:bg-white"
              >
                Contact Our Studio
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/gallery"
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#A3F52A] hover:text-[#A3F52A]"
              >
                View Our Work <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
