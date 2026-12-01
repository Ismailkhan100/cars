
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const phoneNumber = "919697814071"; // Confirm the client's number before publishing.

const services = [
  "Ceramic Coating",
  "Paint Protection Film (PPF)",
  "Paint Correction",
  "Exterior Detailing",
  "Interior Deep Cleaning",
  "Machine Polishing",
  "Other Enquiry",
];

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 96978 14071",
    description: "Speak with our team directly",
    href: `tel:+${phoneNumber}`,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat with our team",
    description: "Quick enquiries and bookings",
    href: `https://wa.me/${phoneNumber}`,
  },
  {
    icon: Camera,
    title: "Instagram",
    value: "Connect with us",
    description: "Explore our latest work",
    href: "https://www.instagram.com/",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const updateField = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `Hello Syed Adil Car Care Studio!

I would like to enquire about your services.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Service: ${form.service}

Message:
${form.message}`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-[#090A09] text-white">
      {/* HERO */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden md:min-h-[760px]">
        <Image
          src="/images/contact-hero.jpg"
          alt="Dark luxury sports car inside a detailing studio"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A09] via-transparent to-black/20" />

        <div className="absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#A3F52A]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-24 pt-40 md:px-12 lg:px-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-4xl"
          >
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#A3F52A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#A3F52A]">
                Let's Connect
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[90px]">
              Your Car.
              <br />
              Our <span className="text-[#A3F52A]">Passion.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/65 md:text-lg">
              Ready to give your vehicle the care it deserves? Let's talk
              about your requirements and find the right detailing solution.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-4 bg-[#A3F52A] px-7 py-4 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-white"
              >
                Get In Touch
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-white/25 px-7 py-4 text-sm font-semibold uppercase tracking-wider transition hover:border-[#A3F52A] hover:text-[#A3F52A]"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#A3F52A]/40 to-transparent" />
      </section>

      {/* CONTACT INTRO */}
      <section className="relative px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              Contact Our Studio
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Let's Make Your
              <br />
              Car <span className="text-[#A3F52A]">Stand Out.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/50">
              Whether you're looking for paint protection, a complete
              detailing treatment, or simply want to know more, we're here
              to help.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid gap-4 sm:grid-cols-2"
          >
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target={item.title === "Instagram" || item.title === "WhatsApp" ? "_blank" : undefined}
                  rel="noreferrer"
                  whileHover={{ y: -7 }}
                  className={`group border border-white/10 bg-[#111310] p-7 transition duration-300 hover:border-[#A3F52A]/50 ${
                    index === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-[#A3F52A]/25 bg-[#A3F52A]/5 text-[#A3F52A]">
                      <Icon size={21} />
                    </div>
                    <ArrowUpRight
                      size={19}
                      className="text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A3F52A]"
                    />
                  </div>

                  <h3 className="mt-7 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm font-medium text-[#A3F52A]">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-white/40">
                    {item.description}
                  </p>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section
        id="contact-form"
        className="relative border-y border-white/10 bg-[#10120F] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#A3F52A]/5 blur-[130px]" />

        <div className="relative mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A3F52A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
                Start Your Enquiry
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
              Tell Us What
              <br />
              Your Car <span className="text-[#A3F52A]">Needs.</span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-8 text-white/50">
              Fill in the details and our team will receive your enquiry
              directly on WhatsApp.
            </p>

            <div className="mt-12 space-y-7">
              <div className="flex gap-4">
                <ShieldCheck className="mt-1 shrink-0 text-[#A3F52A]" size={23} />
                <div>
                  <h3 className="font-semibold">Personalised Assistance</h3>
                  <p className="mt-1 text-sm leading-6 text-white/40">
                    Get guidance based on your vehicle and requirements.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Sparkles className="mt-1 shrink-0 text-[#A3F52A]" size={23} />
                <div>
                  <h3 className="font-semibold">Right Care, Right Solution</h3>
                  <p className="mt-1 text-sm leading-6 text-white/40">
                    Discuss suitable detailing and protection options.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-white/10 bg-[#090A09] p-6 sm:p-10 lg:p-12"
          >
            <div className="mb-10 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A3F52A]">
                  Contact Form
                </p>
                <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                  Send an Enquiry
                </h3>
              </div>

              <div className="hidden h-12 w-12 items-center justify-center border border-[#A3F52A]/30 text-[#A3F52A] sm:flex">
                <Send size={20} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-white/55">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter your name"
                    className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#A3F52A]"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-white/55">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    pattern="[0-9+\-\s()]{7,20}"
                    value={form.phone}
                    onChange={updateField}
                    placeholder="Enter your phone number"
                    className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#A3F52A]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-white/55">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="Enter your email address"
                  className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#A3F52A]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-white/55">
                  Service Interested In *
                </label>
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={updateField}
                  className="w-full appearance-none border-b border-white/15 bg-[#090A09] px-0 py-4 text-sm text-white outline-none transition focus:border-[#A3F52A]"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-white/55">
                  Tell Us More *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell us about your car and what you're looking for..."
                  className="w-full resize-none border-b border-white/15 bg-transparent px-0 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-white/25 focus:border-[#A3F52A]"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between bg-[#A3F52A] px-7 py-5 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white"
              >
                Send Enquiry on WhatsApp
                <ArrowUpRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs leading-6 text-white/30">
                Your enquiry will open in WhatsApp so you can send it directly
                to our team.
              </p>
            </form>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-center gap-3 border border-[#A3F52A]/30 bg-[#A3F52A]/5 p-4 text-sm text-[#A3F52A]"
                >
                  <CheckCircle2 size={19} />
                  WhatsApp has been opened. Send your message to complete the enquiry.
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="ml-auto"
                    aria-label="Dismiss"
                  >
                    <X size={17} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* WORKING HOURS */}
      <section className="px-6 py-24 md:px-12 lg:px-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              We're Here To Help
            </span>
            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              Let's Talk About
              <br />
              Your <span className="text-[#A3F52A]">Next Detail.</span>
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-white/45">
              Have questions about our services? Reach out and let's discuss
              how we can help take care of your vehicle.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="border border-white/10 bg-[#111310] p-8 md:p-10"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border border-[#A3F52A]/25 text-[#A3F52A]">
                <Clock3 size={22} />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Studio Hours</h3>
                <p className="mt-1 text-sm text-white/40">
                  Plan your visit with us
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm leading-7 text-white/45">
                Please contact our team to confirm current opening hours
                and appointment availability.
              </p>
              <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-[#A3F52A] transition hover:text-white"
              >
                Ask About Availability
                <ArrowRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20 lg:py-36">
        <Image
          src="/images/contact-cta.jpg"
          alt="Premium black sports car under dramatic green studio lighting"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

        <div className="relative z-10 mx-auto max-w-[1400px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A3F52A]">
              Your Journey Starts Here
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
              Give Your Car
              <br />
              The <span className="text-[#A3F52A]">Attention</span>
              <br />
              It Deserves.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-white/55">
              Get in touch today and take the first step towards a cleaner,
              more refined vehicle.
            </p>

            <Link
              href="/services"
              className="group mt-9 inline-flex items-center gap-5 bg-[#A3F52A] px-8 py-5 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-white"
            >
              Explore Our Services
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
