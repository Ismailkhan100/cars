
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Clock3,
  Droplets,
  Gem,
  Camera,
  Menu,
  MoveUpRight,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  Zap,
} from "lucide-react";
import { motion, type Variants } from "framer-motion";

const reveal: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const services = [
  {
    number: "01",
    title: "Ceramic Coating",
    description:
      "Advanced paint protection with a deep gloss finish that keeps your car looking exceptional.",
    image: "/images/car-showcase.jpg",
    icon: <ShieldCheck size={21} />,
  },
  {
    number: "02",
    title: "Premium Detailing",
    description:
      "A meticulous exterior and interior treatment designed to restore your vehicle's beauty.",
    image: "/images/car-washing.jpg",
    icon: <Sparkles size={21} />,
  },
  {
    number: "03",
    title: "Paint Correction",
    description:
      "Refine your paintwork by reducing swirl marks, light scratches and surface imperfections.",
    image: "/images/studio-detailing.jpg",
    icon: <Gem size={21} />,
  },
  {
    number: "04",
    title: "Interior Care",
    description:
      "Deep cleaning and careful finishing for a cabin that feels fresh, clean and luxurious.",
    image: "/images/interior-care.jpg",
    icon: <Droplets size={21} />,
  },
];

const reasons = [
  {
    icon: <ShieldCheck />,
    title: "Quality First",
    text: "Every detail matters. We focus on careful workmanship and premium-quality results.",
  },
  {
    icon: <Gem />,
    title: "Premium Products",
    text: "We believe great results begin with the right products, tools and techniques.",
  },
  {
    icon: <Wrench />,
    title: "Expert Attention",
    text: "Your vehicle receives dedicated attention throughout every stage of the process.",
  },
  {
    icon: <Star />,
    title: "Customer Focus",
    text: "A professional experience built around your vehicle and your expectations.",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#080909] text-white">
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-white/[0.07]">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-car.jpg"
            alt="Luxury sports car"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080909] via-[#080909]/85 to-[#080909]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080909] via-transparent to-black/25" />
        </div>

        <div className="absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#A3F52A]/[0.07] blur-[150px]" />

        <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-12 px-6 pb-24 pt-32 md:px-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="max-w-3xl"
          >
            <motion.div variants={reveal} className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A3F52A]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#A3F52A]">
                Syed Adil Car Care Studio
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="text-[clamp(3.3rem,7vw,6.8rem)] font-semibold leading-[0.98] tracking-[-0.065em]"
            >
              Excellence
              <br />
              in every
              <br />
              <span className="text-[#A3F52A]">detail.</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-base leading-8 text-white/65 md:text-lg"
            >
              More than just car care. Experience premium detailing, advanced
              protection and exceptional attention for the vehicle you love.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/services"
                className="group inline-flex items-center gap-4 bg-[#A3F52A] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all duration-300 hover:bg-white"
              >
                Explore Services
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 border border-white/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#A3F52A] hover:text-[#A3F52A]"
              >
                Get in Touch
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="hidden lg:flex lg:justify-end"
          >
            <div className="relative w-[290px] border-l border-white/20 pl-7">
              <span className="mb-4 block text-[10px] uppercase tracking-[0.3em] text-[#A3F52A]">
                The Art of Car Care
              </span>
              <p className="text-2xl font-light leading-relaxed tracking-tight text-white/85">
                Your vehicle deserves
                <span className="font-semibold text-white"> nothing less </span>
                than exceptional care.
              </p>
              <div className="mt-7 h-px w-full bg-gradient-to-r from-[#A3F52A]/70 to-transparent" />
              <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-white/40">
                Precision · Protection · Perfection
              </p>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-white/15 pt-5 md:left-12 md:right-12 lg:left-20 lg:right-20">
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/40">
            Premium automotive care
          </span>
          <span className="flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/50">
            Scroll to explore
            <span className="h-8 w-px bg-[#A3F52A]" />
          </span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#151817]">
              <Image
                src="/images/studio-detailing.jpg"
                alt="Professional car detailing studio"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-7 left-7">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#A3F52A]">
                  Driven by perfection
                </span>
                <p className="mt-2 text-2xl font-medium tracking-tight">
                  Every finish tells a story.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-5 -z-10 h-2/3 w-2/3 border border-[#A3F52A]/25" />
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A3F52A]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                About Our Studio
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.05em] md:text-6xl">
              We care for
              <br />
              the details.
              <br />
              <span className="text-white/35">You enjoy the drive.</span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-white/55 md:text-base">
              At Syed Adil Car Care Studio, we believe your vehicle deserves
              more than an ordinary wash. Our approach combines attention to
              detail, professional techniques and a passion for automotive
              excellence.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/55 md:text-base">
              From restoring the beauty of your paintwork to protecting your
              vehicle for the road ahead, we aim to make every visit a
              premium experience.
            </p>

            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-4 border-b border-[#A3F52A]/50 pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:text-[#A3F52A]"
            >
              Discover Our Story
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#101211] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end"
          >
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-9 bg-[#A3F52A]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                  What We Do
                </span>
              </div>
              <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
                Care beyond
                <br className="hidden md:block" /> the ordinary.
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-sm leading-7 text-white/50">
                Thoughtfully selected services to maintain, enhance and protect
                the appearance of your vehicle.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#A3F52A] transition-all hover:gap-5"
              >
                View All Services <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="group"
              >
                <Link href="/services" className="block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#1a1d1b]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

                    <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center border border-white/30 bg-black/30 text-[#A3F52A] backdrop-blur-md">
                      {service.icon}
                    </div>

                    <span className="absolute right-5 top-6 text-xs tracking-[0.2em] text-white/65">
                      {service.number}
                    </span>

                    <div className="absolute inset-x-5 bottom-6">
                      <h3 className="text-xl font-semibold tracking-tight">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-h-0 overflow-hidden text-xs leading-6 text-white/65 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                        {service.description}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-4">
                        <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
                          Explore service
                        </span>
                        <ArrowUpRight
                          size={18}
                          className="text-[#A3F52A] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="relative overflow-hidden border-y border-white/[0.08] px-6 py-20 md:px-12 lg:px-20">
        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#A3F52A]/[0.06] blur-[100px]" />
        <div className="relative mx-auto grid max-w-[1400px] gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              Protection that makes a difference
            </span>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">
              Keep the shine.
              <br />
              Protect the finish.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/50">
              Give your vehicle the care it deserves with professional
              treatments that enhance its appearance and help maintain its
              finish.
            </p>
            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 bg-white px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-black transition-all hover:bg-[#A3F52A]"
            >
              Explore Protection <ArrowUpRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative aspect-[16/10] overflow-hidden"
          >
            <Image
              src="/images/studio-detailing.jpg"
              alt="Technician polishing a car's paint"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 border border-white/20 bg-black/40 px-4 py-3 backdrop-blur-md">
              <span className="text-[#A3F52A]"><CheckCircle2 size={19} /></span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white">
                Care. Protect. Preserve.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-9 bg-[#A3F52A]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                The Difference
              </span>
              <span className="h-px w-9 bg-[#A3F52A]" />
            </div>
            <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
              Why choose our studio?
            </h2>
            <p className="mt-6 text-sm leading-7 text-white/50">
              We bring together professional care, attention to detail and a
              commitment to delivering a better experience for your vehicle.
            </p>
          </motion.div>

          <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-[#080909] px-7 py-10 transition-colors duration-500 hover:bg-[#121613]"
              >
                <div className="mb-9 flex h-12 w-12 items-center justify-center border border-[#A3F52A]/30 text-[#A3F52A] transition-all duration-500 group-hover:bg-[#A3F52A] group-hover:text-black">
                  {reason.icon}
                </div>
                <h3 className="text-lg font-semibold">{reason.title}</h3>
                <p className="mt-4 text-xs leading-7 text-white/45">
                  {reason.text}
                </p>
                <div className="mt-8 h-px w-10 bg-[#A3F52A]/60 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-[#101211] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-9 bg-[#A3F52A]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                  Our Work
                </span>
              </div>
              <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
                A closer look.
              </h2>
            </motion.div>

            <Link
              href="/gallery"
              className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-[#A3F52A]"
            >
              View Full Gallery
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { src: "/images/car-washing.jpg", alt: "Car washing service" },
              { src: "/images/studio-detailing.jpg", alt: "Paint correction service" },
              { src: "/images/interior-care.jpg", alt: "Interior detailing service" },
              { src: "/images/repair-service.jpg", alt: "Automotive repair service" },
            ].map((item, index) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative overflow-hidden bg-[#1a1d1b] ${
                  index === 1 || index === 2
                    ? "aspect-[4/5] md:translate-y-10"
                    : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/30" />
                <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-white/80">
                  0{index + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="absolute inset-0">
          <Image
            src="/images/cta-car.jpg"
            alt="Luxury vehicle"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
        </div>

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
                Your Car. Our Passion.
              </span>
            </div>
            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] md:text-7xl">
              Ready to give your
              <br />
              car the <span className="text-[#A3F52A]">care it deserves?</span>
            </h2>
            <p className="mt-7 max-w-xl text-sm leading-7 text-white/60 md:text-base">
              Get in touch with Syed Adil Car Care Studio and take the first
              step towards a better-looking, better-protected vehicle.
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
