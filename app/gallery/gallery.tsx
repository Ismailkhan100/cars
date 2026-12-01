
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronRight,
  Expand,
  Images,
  Sparkles,
  X,
} from "lucide-react";

const categories = [
  "All Work",
  "Ceramic Coating",
  "Paint Correction",
  "Exterior Detailing",
  "Interior Detailing",
];

const galleryItems = [
  {
    id: 1,
    title: "The Gloss Finish",
    category: "Ceramic Coating",
    image: "/images/service-ceramic.jpg",
    description: "A refined finish with enhanced paint gloss.",
    size: "large",
  },
  {
    id: 2,
    title: "Precision in Every Detail",
    category: "Paint Correction",
    image: "/images/service-paint-correction.jpg",
    description: "Careful paint refinement and surface correction.",
    size: "normal",
  },
  {
    id: 3,
    title: "Exterior Perfection",
    category: "Exterior Detailing",
    image: "/images/service-exterior.jpg",
    description: "Detailed exterior cleaning and finishing.",
    size: "normal",
  },
  {
    id: 4,
    title: "The Luxury Cabin",
    category: "Interior Detailing",
    image: "/images/service-interior.jpg",
    description: "A clean, fresh and carefully maintained interior.",
    size: "normal",
  },
  {
    id: 5,
    title: "Paint Protection",
    category: "Ceramic Coating",
    image: "/images/service-ppf.jpg",
    description: "A protective treatment for a beautiful finish.",
    size: "normal",
  },
  {
    id: 6,
    title: "The Art of Polishing",
    category: "Paint Correction",
    image: "/images/service-polishing.jpg",
    description: "Attention to paint clarity and surface appearance.",
    size: "large",
  },
  {
    id: 7,
    title: "Every Corner Matters",
    category: "Exterior Detailing",
    image: "/images/service-wheel.jpg",
    description: "Detailed care for exterior surfaces.",
    size: "normal",
  },
  {
    id: 8,
    title: "Interior Refresh",
    category: "Interior Detailing",
    image: "/images/service-leather.jpg",
    description: "Focused care for the cabin and its surfaces.",
    size: "normal",
  },
  {
    id: 9,
    title: "A Perfect Reflection",
    category: "Ceramic Coating",
    image: "/images/service-headlight.jpg",
    description: "A refined look with a glossy finish.",
    size: "normal",
  },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All Work");
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryItems)[number] | null
  >(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All Work") return galleryItems;

    return galleryItems.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className="overflow-hidden bg-[#080909] text-white">

      {/* HERO */}
      <section className="relative flex min-h-[72vh] items-end overflow-hidden">
        <Image
          src="/images/hero-car.jpg"
          alt="Luxury car detailing portfolio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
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
                Our Gallery
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] md:text-7xl lg:text-8xl"
            >
              Our work.
              <br />
              <span className="text-[#A3F52A]">Our signature.</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-sm leading-8 text-white/65 md:text-base"
            >
              Take a closer look at our approach to automotive care. Every
              finish, every surface and every detail reflects our passion for
              exceptional results.
            </motion.p>

            <motion.div variants={reveal} className="mt-9">
              <a
                href="#gallery-collection"
                className="group inline-flex items-center gap-4 bg-[#A3F52A] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all hover:bg-white"
              >
                Explore Our Work
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-20 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2 md:items-end">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              Beyond the Ordinary
            </span>
            <h2 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-[-0.05em] md:text-6xl">
              A closer look at
              <br />
              <span className="text-white/35">our craftsmanship.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-sm leading-8 text-white/55 md:text-base">
              Great car care is all about the details. Explore our collection
              of automotive detailing, paint enhancement, interior care and
              protection work.
            </p>
            <div className="mt-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-white/40">
              <Camera size={16} className="text-[#A3F52A]" />
              A showcase of automotive care
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      <section className="px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto aspect-[16/8] max-w-[1400px] overflow-hidden bg-[#151817]"
        >
          <Image
            src="/images/service-ceramic.jpg"
            alt="Featured luxury automotive detailing"
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-1000 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-5 md:bottom-10 md:left-10 md:right-10 md:flex-row md:items-end">
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                Featured Work
              </span>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                The art of perfection.
              </h3>
            </div>

            <span className="flex items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-white/70">
              Syed Adil Car Care Studio
              <Sparkles size={17} className="text-[#A3F52A]" />
            </span>
          </div>
        </motion.div>
      </section>

      {/* GALLERY COLLECTION */}
      <section
        id="gallery-collection"
        className="px-6 py-24 md:px-12 md:py-32 lg:px-20"
      >
        <div className="mx-auto max-w-[1400px]">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end"
          >
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-9 bg-[#A3F52A]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                  The Collection
                </span>
              </div>

              <h2 className="text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
                Work worth seeing.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              Browse our work by category and discover the details behind
              every finish.
            </p>
          </motion.div>

          {/* FILTERS */}
          <div className="mb-10 flex gap-3 overflow-x-auto border-b border-white/10 pb-5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 border px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.17em] transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#A3F52A] bg-[#A3F52A] text-black"
                    : "border-white/15 text-white/55 hover:border-[#A3F52A]/60 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* IMAGE GRID */}
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.button
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, delay: index * 0.035 }}
                  onClick={() => setSelectedImage(item)}
                  className={`group relative block w-full overflow-hidden bg-[#151817] text-left ${
                    item.size === "large" && activeCategory === "All Work"
                      ? "lg:col-span-2"
                      : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      item.size === "large" && activeCategory === "All Work"
                        ? "aspect-[16/9]"
                        : "aspect-[4/5]"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

                    <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-white/30 bg-black/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                      <Expand size={17} />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A3F52A]">
                        {item.category}
                      </span>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 max-w-sm text-xs leading-6 text-white/60">
                        {item.description}
                      </p>

                      <div className="mt-5 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-all group-hover:gap-5 group-hover:text-[#A3F52A]">
                        View Image <ArrowUpRight size={15} />
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="py-20 text-center text-sm text-white/50">
              No images available in this category.
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5 backdrop-blur-xl md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#A3F52A] hover:text-[#A3F52A]"
            >
              <X size={21} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#151817]">
                <Image
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A3F52A]">
                    {selectedImage.category}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold">
                    {selectedImage.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/50">
                    {selectedImage.description}
                  </p>
                </div>

                <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                  Syed Adil Car Care Studio
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#101211] px-6 py-28 md:px-12 md:py-36 lg:px-20">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#A3F52A]/[0.06] blur-[100px]" />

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
                Make Your Car Stand Out
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] md:text-7xl">
              Let's create
              <br />
              <span className="text-[#A3F52A]">something exceptional.</span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-7 text-white/55 md:text-base">
              Ready to give your vehicle the attention it deserves? Get in
              touch with our team and explore the right care for your car.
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
