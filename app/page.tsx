"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

const navLinks = ["Properties", "Digital Assets", "Stake & Earn"];

const batches = [
  { label: "Batch 1", price: "$4,000" },
  { label: "Batch 2", price: "$4,250" },
  { label: "Batch 3", price: "$4,500" },
  { label: "Batch 4", price: "$4,750", active: true },
  { label: "Batch 5", price: "$5,000" },
  { label: "Batch 6", price: "$5,250" },
];

const heroWords = ["Discover", "high-growth", "property", "investments"];

function StakeCIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M16.6 5.2C15.4 4.4 13.8 4 12 4C7.6 4 4.5 6.7 4.5 10.7C4.5 14.8 7.7 17.5 12.1 17.5C13.9 17.5 15.4 17 16.7 16.2"
        stroke="#F97316"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StakeLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F97316]/15">
        <StakeCIcon />
      </div>
      <div className="text-xl font-extrabold tracking-tight">
        <span className="text-white">Sta</span>
        <span className="text-[#F97316]">k</span>
        <span className="text-white">e</span>
      </div>
    </div>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const infoRef = useRef<HTMLElement | null>(null);
  const isInfoInView = useInView(infoRef, { amount: 0.35, once: false });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeMenu = () => setMobileOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  return (
    <main className="overflow-x-hidden bg-[#0B0F1E] text-white">
      <motion.header
        animate={{
          backgroundColor: isScrolled ? "rgba(11, 15, 30, 0.92)" : "rgba(11, 15, 30, 0)",
          backdropFilter: isScrolled ? "blur(18px)" : "blur(0px)",
          borderBottomColor: isScrolled ? "rgba(30, 42, 69, 1)" : "rgba(30, 42, 69, 0)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 border-b"
      >
        <div className="section-shell mx-auto flex h-20 items-center justify-between gap-6">
          <div className="flex items-center gap-8 lg:gap-10">
            <a href="#hero" className="shrink-0">
              <StakeLogo />
            </a>

            <nav className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                className="group relative text-sm font-medium text-white hover:text-white"
                >
                  {link}
                  <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <a href="#" className="text-sm font-semibold text-white hover:text-[#F97316]">
              Login
            </a>
            <a
              href="#"
              className="rounded-full bg-[#F97316] px-5 py-3 text-sm font-semibold text-white hover:scale-[1.03] hover:brightness-110"
            >
              Sign Up
            </a>
          </div>

          <button
            type="button"
            className="text-white md:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="border-t border-[#1E2A45] bg-[#0B0F1E]/95 px-4 py-4 backdrop-blur md:hidden"
            >
              <div className="section-shell mx-auto flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-sm font-medium text-white hover:text-white"
                  >
                    {link}
                  </a>
                ))}
                <a href="#" className="text-sm font-semibold text-white hover:text-[#F97316]">
                  Login
                </a>
                <a
                  href="#"
                  className="inline-flex w-fit rounded-full bg-[#F97316] px-5 py-3 text-sm font-semibold text-white"
                >
                  Sign Up
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <section id="hero" className="relative flex min-h-screen items-center justify-center">
        <Image
          src="/assets/stake/hero-bg.png"
          alt="Luxury property exterior"
          fill
          priority
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,8,20,0.65) 0%, rgba(5,8,20,0.85) 60%, rgba(5,8,20,0.95) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-[#07101f]/30" />

        <div className="section-shell relative z-10 mx-auto flex flex-col items-center px-2 pt-16 text-center">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.09,
                },
              },
            }}
            className="max-w-5xl text-[clamp(40px,6vw,72px)] font-black leading-[0.96] tracking-[-0.04em]"
          >
            {heroWords.map((word) => (
              <motion.span
                key={word}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`mr-3 inline-block ${
                  word === "high-growth" ? "text-[#F97316] italic" : "text-white"
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
            className="mt-6 max-w-[460px] text-base leading-7 text-[#CBD5E1] sm:text-lg"
          >
            Join the CEG Equity Token batch. Start building your portfolio with
            fractional ownership of global assets.
          </motion.p>

          <motion.a
            href="#progression"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
            className="orange-glow mt-10 inline-flex items-center gap-2 rounded-full bg-[#F97316] px-7 py-4 text-base font-semibold text-white hover:scale-105 hover:brightness-110"
          >
            Start Earning Now
            <span aria-hidden="true">→</span>
          </motion.a>
        </div>
      </section>

      <section ref={infoRef} className="relative -mt-24 pb-14 md:-mt-34 md:pb-18">
        <div className="grid items-center gap-8 lg:grid-cols-[62vw_1fr] lg:gap-6">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInfoInView ? { opacity: 1, y: 0 } : { opacity: 0.65, y: 20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="hover-lift relative aspect-[16/9] w-full overflow-hidden rounded-r-[28px] lg:aspect-[1.58/1]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 56%, rgba(0,0,0,0.82) 72%, rgba(0,0,0,0) 100%)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 56%, rgba(0,0,0,0.82) 72%, rgba(0,0,0,0) 100%)",
              }}
            >
              <Image
                src="/assets/stake/puzzle-base.png"
                alt="Luxury property puzzle visualization"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent via-[#0B0F1E]/45 to-[#0B0F1E]" />
              <div className="absolute inset-y-0 left-0 w-18 bg-gradient-to-r from-[#0B0F1E]/80 to-transparent" />

              <motion.div
                animate={{
                  y: [0, -7, 0],
                  x: [0, 5, 0],
                  rotate: [10, 12, 10],
                }}
                transition={{ duration: 4.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.2 }}
                className="absolute left-[56%] top-[52%] z-20 w-[116px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[10px_14px_18px_rgba(0,0,0,0.45)] md:w-[126px]"
              >
                <Image
                  src="/assets/stake/puzzle-piece.png"
                  alt="Floating puzzle piece"
                  width={224}
                  height={224}
                  className="h-auto w-full"
                />
              </motion.div>

              <motion.div
                initial="hidden"
                animate={isInfoInView ? "visible" : "hidden"}
                variants={{
                  hidden: { opacity: 0, x: -42 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute right-[-4.6%] top-[52%] z-30 -translate-y-1/2 sm:right-[-3.8%] md:right-[-4.2%]"
              >
                <div className="flex items-center gap-1 sm:gap-1.5">
                  {[0.35, 0.55, 0.78, 1].map((opacityValue, index) => (
                    <motion.svg
                      key={opacityValue}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInfoInView ? { opacity: opacityValue, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.34, delay: index * 0.08, ease: "easeOut" }}
                      viewBox="0 0 26 26"
                      className="h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14"
                      fill="none"
                    >
                      <path
                        d="M6 4L19 13L6 22"
                        stroke="#F97316"
                        strokeOpacity={opacityValue}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            animate={isInfoInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  delayChildren: 0.45,
                  staggerChildren: 0.16,
                },
              },
            }}
            className="section-shell relative z-20 w-full max-w-[420px] justify-self-start lg:ml-0 lg:mr-12 lg:justify-self-end"
          >
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45 }}
              className="text-4xl font-black leading-tight text-white sm:text-5xl"
            >
              Access premium property ownership
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45 }}
              className="mt-3 text-4xl font-black leading-none text-[#F97316] sm:text-5xl"
            >
              for $150
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                opacity: { duration: 0.45 },
                y: { duration: 4.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
              }}
              className="hover-lift mt-8 w-full max-w-[250px] rounded-2xl border border-[#1E2A45] bg-[#141929]/90 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.28)] backdrop-blur"
            >
              <div className="flex items-center gap-2 text-sm text-[#CBD5E1]">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F97316]/15">
                  <StakeCIcon className="h-3 w-3" />
                </div>
                <span>All Time Returns</span>
              </div>
              <div className="mt-3 flex items-center gap-2 whitespace-nowrap">
                <span className="text-[1.45rem] font-extrabold text-white sm:text-[1.55rem]">
                  AED 165,000
                </span>
                <span className="text-sm font-semibold text-[#4ADE80]">+111%</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="progression" className="pb-20 pt-4">
        <div
          className="section-shell mx-auto rounded-[28px] border p-5 sm:p-7 lg:p-8"
          style={{
            borderColor: "rgba(249,115,22,0.25)",
            background:
              "radial-gradient(ellipse at bottom left, rgba(249,115,22,0.18) 0%, transparent 60%), #141929",
          }}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h3 className="text-xl font-bold text-[#F97316]">
              Price Progression (200 Tokens)
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold tracking-wide text-slate-800">
                SOLD OUT 1-3
              </span>
              <span className="rounded-full bg-[#4ADE80] px-3 py-1 text-xs font-bold tracking-wide text-[#052E16]">
                ACTIVE 4
              </span>
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.09 } },
            }}
            className="mt-6 grid gap-3 md:grid-cols-3 xl:grid-cols-6"
          >
            {batches.map((batch) => (
              <motion.div
                key={batch.label}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={`hover-lift rounded-2xl border px-5 py-5 ${
                  batch.active
                    ? "border-[#F97316] bg-[#10192d] shadow-[0_0_0_1px_rgba(249,115,22,0.18)]"
                    : "border-[#1E2A45] bg-[#10192d]"
                }`}
              >
                <div
                  className={`text-sm font-medium ${
                    batch.active ? "text-[#F97316]" : "text-white"
                  }`}
                >
                  {batch.label}
                </div>
                <div
                  className={`mt-2 text-[1.65rem] font-extrabold ${
                    batch.active ? "text-[#F97316]" : "text-white"
                  }`}
                >
                  {batch.price}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
