"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  Building2,
  Truck,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 20 },
  },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function ContactPage() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <main ref={containerRef} className="relative overflow-hidden bg-[#050505] text-white">
      {/* Premium Background Glow with Parallax */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.04),transparent_50%)]" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[20%] top-[10%] h-[300px] w-[300px] rounded-full bg-white/[0.03] blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-[40%] h-[400px] w-[400px] rounded-full bg-white/[0.02] blur-[120px]"
        />
      </motion.div>

      {/* FRAME 1: HERO + HIGHLIGHTS */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 border-b border-white/10">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-10 sm:gap-14">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-white/70 backdrop-blur-md"
            >
              Contact Niro Hardware
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-5 sm:mt-6 text-[2rem] font-bold leading-[1.05] tracking-tight sm:text-[2.5rem] md:text-5xl lg:text-[4.5rem]"
            >
              Let’s help with your
              <br />
              <span className="bg-gradient-to-br from-white to-white/30 bg-clip-text text-transparent">
                next hardware need.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-4 sm:mt-6 max-w-2xl text-[0.9rem] leading-relaxed text-white/50 sm:text-[0.95rem] md:text-base lg:text-lg"
            >
              Get in touch with Niro Hardware for product inquiries, branch
              details, delivery support, bulk orders, and general assistance.
              Our team is ready to help customers, contractors, and businesses
              with the right solutions.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            <ContactInfoCard
              icon={<Phone className="h-4 w-4 sm:h-5 sm:w-5 text-white/70" />}
              title="Call Us"
              text="Add your main contact number"
            />
            <ContactInfoCard
              icon={<Mail className="h-4 w-4 sm:h-5 sm:w-5 text-white/70" />}
              title="Email Us"
              text="Add your business email address"
            />
            <ContactInfoCard
              icon={<Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-white/70" />}
              title="2 Branches"
              text="Visit the branch most convenient for you"
            />
            <ContactInfoCard
              icon={<Truck className="h-4 w-4 sm:h-5 sm:w-5 text-white/70" />}
              title="Delivery Support"
              text="Available for selected orders and nearby areas"
            />
          </motion.div>
        </div>
      </section>

      {/* FRAME 2: FORM + DETAILS */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center py-16 md:py-20 border-b border-white/10">
        <div className="mx-auto grid w-full max-w-7xl gap-6 sm:gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
          {/* LEFT DETAILS */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4 sm:space-y-6"
          >
            <motion.div
              variants={fadeUp}
              className="rounded-[1.5rem] sm:rounded-[2rem] border border-white/5 bg-white/[0.02] p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-md"
            >
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/40">
                Get in Touch
              </p>
              <h2 className="mt-3 sm:mt-4 text-xl font-bold tracking-tight sm:text-2xl md:text-3xl text-white">
                Contact details and support information.
              </h2>
              <p className="mt-3 sm:mt-4 text-[13px] sm:text-sm leading-relaxed text-white/50">
                Whether you need help finding the right hardware item, checking
                product availability, arranging a delivery, or discussing bulk
                purchase requirements, our team is here to assist you.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col gap-2 sm:gap-3">
                <DetailRow
                  icon={<Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/60" />}
                  label="Phone"
                  value="Add your phone number"
                />
                <DetailRow
                  icon={<Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/60" />}
                  label="Email"
                  value="Add your email address"
                />
                <DetailRow
                  icon={<Clock3 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/60" />}
                  label="Business Hours"
                  value="Monday to Saturday — Add your opening hours"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="rounded-[1.5rem] sm:rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/40">
                Delivery Assistance
              </p>
              <h3 className="mt-3 sm:mt-4 text-lg sm:text-xl font-bold tracking-tight text-white">
                Need delivery support?
              </h3>
              <p className="mt-2 sm:mt-3 text-[13px] sm:text-sm leading-relaxed text-white/50">
                We support convenient delivery handling for selected product
                orders and customer requirements. Contact us to check delivery
                availability, branch coordination, and large-order handling.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-[1.5rem] sm:rounded-[2.5rem] border border-white/5 bg-white/[0.02] p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-md"
          >
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/40">
              Send a Message
            </p>
            <h2 className="mt-3 sm:mt-4 text-xl font-bold tracking-tight sm:text-2xl md:text-3xl text-white">
              We’d love to hear from you.
            </h2>
            <p className="mt-2 sm:mt-3 text-[13px] sm:text-sm leading-relaxed text-white/50">
              Fill in your details below and your team can later connect this
              form to email, WhatsApp, or backend form handling.
            </p>

            <form className="mt-8 sm:mt-10 space-y-5 sm:space-y-6">
              <div className="grid gap-5 sm:gap-6 sm:grid-cols-2">
                <FormField label="Full Name" placeholder="Enter your name" />
                <FormField label="Phone Number" placeholder="Enter your number" />
              </div>

              <FormField label="Email Address" placeholder="Enter your email" />

              <div>
                <label className="mb-2 sm:mb-2.5 block text-[12px] sm:text-[13px] font-medium text-white/70">
                  Inquiry Type
                </label>
                <div className="relative group">
                  <select className="h-11 sm:h-12 w-full appearance-none rounded-[0.75rem] sm:rounded-[1rem] border border-white/10 bg-white/[0.02] px-4 text-[13px] sm:text-sm text-white outline-none transition-colors hover:border-white/20 hover:bg-white/[0.04] focus:border-white/30 focus:bg-white/[0.05]">
                    <option className="bg-neutral-900">General Inquiry</option>
                    <option className="bg-neutral-900">Product Availability</option>
                    <option className="bg-neutral-900">Bulk Order</option>
                    <option className="bg-neutral-900">Delivery Request</option>
                    <option className="bg-neutral-900">Branch Information</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                    <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white/50 transition-colors group-hover:text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 sm:mb-2.5 block text-[12px] sm:text-[13px] font-medium text-white/70">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-[0.75rem] sm:rounded-[1rem] border border-white/10 bg-white/[0.02] px-4 py-3 sm:py-3.5 text-[13px] sm:text-sm text-white outline-none transition-colors placeholder:text-white/30 hover:border-white/20 hover:bg-white/[0.04] focus:border-white/30 focus:bg-white/[0.05]"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="group relative inline-flex h-11 sm:h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-[0.75rem] sm:rounded-[1rem] bg-white px-7 text-[13px] sm:text-sm font-semibold text-black transition-transform"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                Send Message
                <MessageSquare className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:scale-110" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FRAME 3: BRANCHES */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center py-20 border-b border-white/10 bg-white/[0.01]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/40">
              Our Branches
            </p>
            <h2 className="mt-3 sm:mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Visit one of our two branch locations.
            </h2>
            <p className="mt-2 sm:mt-3 text-[13px] sm:text-sm leading-relaxed text-white/50">
              Replace the sample details below with your actual branch names,
              addresses, phone numbers, and directions.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 sm:mt-12 grid gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-8"
          >
            <BranchCard
              title="Main Branch"
              address="Add your main branch address here"
              phone="Add branch phone number"
              hours="Add opening hours"
              desc="Our main branch serves customers with a wide selection of hardware items, tools, fittings, and project supplies."
            />

            <BranchCard
              title="Second Branch"
              address="Add your second branch address here"
              phone="Add branch phone number"
              hours="Add opening hours"
              desc="Our second branch helps us serve more customers efficiently and improve convenience across nearby areas."
            />
          </motion.div>
        </div>
      </section>

      {/* FRAME 4: MAP + CTA */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-12">
          {/* MAP */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="rounded-[1.5rem] sm:rounded-[2rem] border border-white/5 bg-white/[0.02] p-5 sm:p-6 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.1)] backdrop-blur-md"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/40">
                  Location Map
                </p>
                <h2 className="mt-2 sm:mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl">
                  Find us on the map.
                </h2>
              </div>

              <div className="inline-flex max-w-fit shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-medium text-white/60">
                <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                Embedded Map Area
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex min-h-[180px] sm:min-h-[280px] items-center justify-center rounded-[1.25rem] sm:rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.01] text-center transition-colors hover:bg-white/[0.02]">
              <div className="max-w-md px-6">
                <div className="mx-auto flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-white/[0.05]">
                  <MapPin className="h-4 w-4 sm:h-6 sm:w-6 text-white/40" />
                </div>
                <p className="mt-4 sm:mt-5 text-[15px] sm:text-base font-medium text-white/70">
                  Google Map Placeholder
                </p>
                <p className="mt-1.5 sm:mt-2 text-[12px] sm:text-[13px] leading-relaxed text-white/40">
                  Replace with an embedded Google Map iframe.
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center rounded-[1.5rem] sm:rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent px-5 sm:px-6 py-10 sm:py-16 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:px-16"
          >
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/40">
              Ready to start?
            </p>
            <h2 className="mt-4 sm:mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
              Get the tools you need today.
            </h2>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/shop"
                className="group relative inline-flex h-11 sm:h-12 w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-8 text-[13px] sm:text-sm font-semibold text-black transition-transform hover:scale-105"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                Explore Shop
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                className="inline-flex h-11 sm:h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-8 text-[13px] sm:text-sm font-medium text-white transition hover:bg-white/[0.1] hover:scale-105"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function ContactInfoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="group flex flex-col items-center sm:items-start gap-3 sm:gap-4 rounded-[1.25rem] sm:rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-4 sm:p-6 text-center sm:text-left transition-colors hover:border-white/10 hover:bg-white/[0.04]"
    >
      <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-[0.75rem] sm:rounded-[1rem] bg-white/[0.04] transition-transform group-hover:scale-110">
        {icon}
      </div>
      <div className="w-full">
        <h3 className="text-[13px] sm:text-[15px] font-semibold text-white">{title}</h3>
        <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-[13px] leading-relaxed text-white/50">{text}</p>
      </div>
    </motion.div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 rounded-[1rem] sm:rounded-[1.25rem] border border-white/5 bg-white/[0.02] px-4 py-3 sm:px-5 sm:py-4 transition-colors hover:bg-white/[0.04]">
      <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-white/[0.03]">
        {icon}
      </div>
      <div>
        <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
          {label}
        </p>
        <p className="mt-0.5 sm:mt-1 text-[12px] sm:text-[13px] font-medium text-white/80">{value}</p>
      </div>
    </div>
  );
}

function FormField({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 sm:mb-2.5 block text-[12px] sm:text-[13px] font-medium text-white/70">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="h-11 sm:h-12 w-full rounded-[0.75rem] sm:rounded-[1rem] border border-white/10 bg-white/[0.02] px-4 text-[13px] sm:text-sm text-white outline-none transition-colors placeholder:text-white/30 hover:border-white/20 hover:bg-white/[0.04] focus:border-white/30 focus:bg-white/[0.05]"
      />
    </div>
  );
}

function BranchCard({
  title,
  address,
  phone,
  hours,
  desc,
}: {
  title: string;
  address: string;
  phone: string;
  hours: string;
  desc: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className="group rounded-[1.5rem] sm:rounded-[1.75rem] border border-white/5 bg-white/[0.02] p-5 sm:p-6 lg:p-8 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white">{title}</h3>
          
          <div className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] group-hover:bg-white/[0.06] transition-colors">
                <MapPin className="h-3.5 w-3.5 text-white/60" />
              </div>
              <span className="text-[12px] sm:text-[13px] leading-relaxed text-white/60 pt-0.5 sm:pt-1">{address}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] group-hover:bg-white/[0.06] transition-colors">
                <Phone className="h-3.5 w-3.5 text-white/60" />
              </div>
              <span className="text-[12px] sm:text-[13px] text-white/60">{phone}</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] group-hover:bg-white/[0.06] transition-colors">
                <Clock3 className="h-3.5 w-3.5 text-white/60" />
              </div>
              <span className="text-[12px] sm:text-[13px] text-white/60">{hours}</span>
            </div>
          </div>
        </div>

        <span className="inline-flex max-w-fit shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
          Branch
        </span>
      </div>

      <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/5">
        <p className="text-[12px] sm:text-[13px] leading-relaxed text-white/50">{desc}</p>
      </div>
    </motion.div>
  );
}