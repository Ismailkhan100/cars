
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Gem,
  ShieldCheck,
  Sparkles,
  Target,
  Award,
  Heart,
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

const values = [
  {
    icon: <Gem size={23} />,
    title: "Quality Without Compromise",
    description:
      "We believe every vehicle deserves careful attention, premium products and a finish that reflects our standards.",
  },
  {
    icon: <ShieldCheck size={23} />,
    title: "Protection That Matters",
    description:
      "Our focus is not just on appearance. We aim to help preserve your vehicle's beauty with the right care.",
  },
  {
    icon: <Heart size={23} />,
    title: "Passion for Perfection",
    description:
      "A genuine passion for cars drives us to approach every detail with patience, precision and dedication.",
  },
  {
    icon: <Target size={23} />,
    title: "Customer First",
    description:
      "We value your trust and work to make every interaction professional, transparent and welcoming.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#080909] text-white">

      {/* HERO */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden">
        <Image
          src="/images/about-hero.jpg"
          alt="Luxury car in a professional detailing studio"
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
                Get to Know Us
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] md:text-7xl lg:text-8xl"
            >
              Driven by passion.
              <br />
              <span className="text-[#A3F52A]">Defined by detail.</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-sm leading-8 text-white/65 md:text-base"
            >
              Discover the passion, experience and dedication behind Syed Adil
              Car Care Studio — where every vehicle receives attention that
              goes beyond the ordinary.
            </motion.p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-6 right-6 h-px bg-white/10 md:left-12 md:right-12 lg:left-20 lg:right-20" />
      </section>

      {/* EXPERIENCE INTRO */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#151817]">
              <Image
                src="/images/about-studio.jpg"
                alt="Car detailing professional working on a vehicle"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              <div className="absolute bottom-7 left-7">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3F52A]">
                  Experience you can trust
                </p>
                <p className="mt-2 text-xl font-medium">
                  Passion in every detail.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-5 flex h-40 w-40 flex-col justify-center border border-[#A3F52A]/40 bg-[#101310] p-5 md:h-48 md:w-48">
              <span className="text-5xl font-semibold tracking-[-0.06em] text-[#A3F52A] md:text-6xl">
                10+
              </span>
              <span className="mt-3 text-[9px] font-semibold uppercase leading-5 tracking-[0.2em] text-white/65">
                Years of
                <br />
                Experience
              </span>
            </div>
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
                Who We Are
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.05em] md:text-6xl">
              A decade of
              <br />
              dedication.
              <br />
              <span className="text-white/35">A passion for cars.</span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-white/55 md:text-base">
              At Syed Adil Car Care Studio, our journey is built around one
              simple belief: every car deserves exceptional care. With over
              10 years of experience in car care, we bring knowledge,
              dedication and attention to detail to every vehicle we work on.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/55 md:text-base">
              From enhancing the appearance of your vehicle to helping protect
              its finish, we focus on delivering a professional experience
              through careful workmanship and a commitment to quality.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/55 md:text-base">
              For us, car care is more than a service. It is a responsibility
              to treat every vehicle with the attention and respect it
              deserves.
            </p>

            <Link
              href="/services"
              className="group mt-9 inline-flex items-center gap-4 border-b border-[#A3F52A]/50 pb-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-[#A3F52A]"
            >
              Explore Our Services
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE BANNER */}
      <section className="relative overflow-hidden border-y border-white/[0.08] bg-[#101211] px-6 py-20 md:px-12 lg:px-20">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#A3F52A]/[0.06] blur-[100px]" />

        <div className="relative mx-auto grid max-w-[1400px] gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              Experience That Makes a Difference
            </span>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-6xl">
              10+ years.
              <br />
              One standard.
              <br />
              <span className="text-[#A3F52A]">Excellence.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-sm leading-8 text-white/55 md:text-base">
              A decade of experience has shaped our approach to automotive
              care. We understand that every vehicle is different, and every
              finish requires the right attention.
            </p>
            <p className="mt-5 text-sm leading-8 text-white/55 md:text-base">
              We continue to focus on improving our techniques, maintaining
              quality and creating a better experience for every customer who
              trusts us with their vehicle.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border border-[#A3F52A]/40 text-[#A3F52A]">
                <Award size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold">Built on Experience</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Committed to quality
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 max-w-2xl"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A3F52A]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                What Drives Us
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
              Our values.
              <br />
              <span className="text-white/35">Our commitment.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/50">
              The principles behind every service, every interaction and every
              vehicle that enters our studio.
            </p>
          </motion.div>

          <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="group bg-[#080909] px-7 py-10 transition-colors duration-500 hover:bg-[#121613]"
              >
                <div className="mb-9 flex h-12 w-12 items-center justify-center border border-[#A3F52A]/30 text-[#A3F52A] transition-all duration-500 group-hover:bg-[#A3F52A] group-hover:text-black">
                  {value.icon}
                </div>

                <h3 className="text-lg font-semibold leading-snug">
                  {value.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-white/45">
                  {value.description}
                </p>

                <div className="mt-8 h-px w-10 bg-[#A3F52A]/60 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#101211] px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A3F52A]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                Our Approach
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.1] tracking-[-0.05em] md:text-6xl">
              Every car.
              <br />
              Every detail.
              <br />
              <span className="text-white/35">Handled with care.</span>
            </h2>

            <div className="mt-10 space-y-6">
              {[
                "Understanding your vehicle and its care requirements.",
                "Choosing suitable products and detailing techniques.",
                "Working with patience and attention to detail.",
                "Focusing on a clean, refined and professional finish.",
              ].map((item, index) => (
                <div key={item} className="flex items-start gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center border border-[#A3F52A]/40 text-[#A3F52A]">
                    <Check size={13} />
                  </span>
                  <p className="text-sm leading-7 text-white/65">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[5/4] overflow-hidden"
          >
            <Image
              src="/images/studio-detailing.jpg"
              alt="Professional automotive detailing work"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-7 left-7">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3F52A]">
                Our Promise
              </p>
              <p className="mt-2 text-2xl font-semibold">
                Care in every move.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <Image
          src="/images/cta-car.jpg"
          alt="Luxury car detailing"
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
                Experience the Difference
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] md:text-7xl">
              Your car deserves
              <br />
              <span className="text-[#A3F52A]">the best care.</span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-7 text-white/60 md:text-base">
              Let our experience and passion take care of your vehicle. Get in
              touch with our studio and discover premium car care.
            </p>

            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-4 bg-[#A3F52A] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:bg-white"
            >
              Contact Our Studio
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
