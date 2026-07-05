"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

// HD rooftop restaurant / luxury café — reliable Unsplash image
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=90&auto=format&fit=crop";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex items-center justify-center overflow-hidden"
      style={{ height: "100dvh", minHeight: "680px" }}
    >
      {/* ── Background image with parallax ── */}
      <motion.div
        style={{ y: imageY, scale: 1.12 }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={HERO_IMAGE}
          alt="Beyond Roofhaus — premium rooftop dining, Jaipur"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={95}
        />
        {/* Cinematic overlay — dark bottom, slight warm tint */}
        <div className="hero-overlay absolute inset-0" />
        {/* Side vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,38,22,0.45) 0%, transparent 45%, transparent 55%, rgba(0,38,22,0.25) 100%)",
          }}
        />
      </motion.div>

      {/* ── Decorative ambient orbs ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "18%",
          right: "8%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background: "rgba(212,175,55,0.06)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "22%",
          left: "4%",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background: "rgba(158,66,45,0.08)",
          filter: "blur(50px)",
        }}
      />

      {/* ── Content ── */}
      <motion.div
        style={{ y: contentY, opacity, paddingLeft: "20px", paddingRight: "20px" }}
        className="relative z-10 text-center w-full"
      >
        <div className="max-w-5xl mx-auto">
          {/* Pre-headline badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 mb-7"
          >
            <span
              className="block"
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(212,175,55,0.6)",
              }}
            />
            <span
              style={{
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: "#D4AF37",
              }}
            >
              Jaipur&apos;s Premier Rooftop Sanctuary
            </span>
            <span
              className="block"
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(212,175,55,0.6)",
              }}
            />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: "clamp(42px, 7.5vw, 90px)",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: "#ffffff",
              marginBottom: "28px",
            }}
          >
            Sip. Savor. Serenity.
            <br />
            <span style={{ fontStyle: "italic", color: "#D4AF37" }}>Above</span>{" "}
            the Pink City.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
              fontSize: "clamp(15px, 2vw, 18px)",
              fontWeight: 400,
              lineHeight: 1.65,
              color: "rgba(255,255,255,0.78)",
              maxWidth: "520px",
              margin: "0 auto 48px",
            }}
          >
            Jaipur&apos;s premier rooftop café. Handcrafted coffee, breathtaking
            views, and moments of pure tranquility — all under one sky.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="#menu"
              className="btn-press"
              style={{
                display: "inline-block",
                background: "#D4AF37",
                color: "#002616",
                padding: "16px 40px",
                borderRadius: "9999px",
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                boxShadow: "0 8px 40px rgba(212,175,55,0.35)",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
            >
              Explore Our Menu
            </Link>
            <Link
              href="#reserve"
              className="btn-press"
              style={{
                display: "inline-block",
                background: "rgba(255,255,255,0.08)",
                color: "#ffffff",
                padding: "16px 40px",
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.35)",
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                backdropFilter: "blur(8px)",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
            >
              Book a Table
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.2 }}
            className="flex flex-wrap justify-center"
            style={{ gap: "0", marginTop: "64px" }}
          >
            {[
              { value: "360°", label: "Panoramic Views" },
              { value: "48h", label: "Sourdough Ferment" },
              { value: "4.9★", label: "Guest Rating" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="text-center"
                style={{
                  padding: "0 32px",
                  borderRight:
                    i < 2 ? "1px solid rgba(255,255,255,0.12)" : "none",
                }}
              >
                <p
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontWeight: 700,
                    fontSize: "clamp(20px, 3vw, 26px)",
                    color: "#ffffff",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </p>
                <p
                  style={{
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.42)",
                    marginTop: "6px",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute left-1/2 z-10 flex flex-col items-center gap-2"
        style={{ bottom: "32px", transform: "translateX(-50%)" }}
      >
        <span
          style={{
            fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.45em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.38)",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.9, ease: "easeInOut" }}
        >
          <ChevronDown size={18} style={{ color: "rgba(255,255,255,0.38)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
