"use client";

import { motion } from "framer-motion";
import MotionWrapper from "@/components/ui/MotionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import { Sunrise, Flame, Wine } from "lucide-react";

const pillars = [
  {
    Icon: Sunrise,
    title: "Rooftop Serenity",
    body: "Unrivaled 360° views of Jaipur's Pink City skyline. Sip your coffee while watching the sunrise paint the Aravalli hills in gold — a peaceful start to your day.",
    accentBg: "rgba(212,175,55,0.08)",
    iconColor: "#D4AF37",
    borderHover: "rgba(212,175,55,0.25)",
  },
  {
    Icon: Flame,
    title: "Artisan Roasting",
    body: "Our beans are hand-selected and roasted in small batches right here in Jaipur. Each cup tells a story — from farm to your table, crafted with love and precision.",
    accentBg: "rgba(158,66,45,0.07)",
    iconColor: "#9e422d",
    borderHover: "rgba(158,66,45,0.2)",
  },
  {
    Icon: Wine,
    title: "Cozy Atmosphere",
    body: "Warm lighting, plush seating, and soft jazz. Beyond Roofhaus is your sanctuary above the city — a place to unwind, connect, or simply enjoy a quiet moment.",
    accentBg: "rgba(0,38,22,0.06)",
    iconColor: "#002616",
    borderHover: "rgba(0,38,22,0.2)",
  },
];

export default function WhyUs() {
  return (
    <section style={{ padding: "100px 0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <MotionWrapper variant="fadeUp">
          <div style={{ textAlign: "center", marginBottom: "72px" }}>
            <SectionLabel>Why Choose Us</SectionLabel>
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 700,
                color: "#002616",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              The Roofhaus Experience
            </h2>
          </div>
        </MotionWrapper>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {pillars.map((pillar, i) => (
            <MotionWrapper key={pillar.title} variant="fadeUp" delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                style={{
                  position: "relative",
                  padding: "40px",
                  borderRadius: "20px",
                  background: pillar.accentBg,
                  border: "1px solid rgba(212,175,55,0.08)",
                  cursor: "default",
                  overflow: "hidden",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
              >
                {/* Icon container */}
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "16px",
                    background: "#ffffff",
                    boxShadow: "0 2px 16px rgba(14,61,41,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "28px",
                  }}
                >
                  <pillar.Icon
                    size={26}
                    strokeWidth={1.5}
                    color={pillar.iconColor}
                  />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "#002616",
                    marginBottom: "14px",
                    lineHeight: 1.3,
                  }}
                >
                  {pillar.title}
                </h3>

                {/* Body */}
                <p
                  style={{
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontSize: "15px",
                    fontWeight: 400,
                    color: "#414943",
                    lineHeight: 1.65,
                  }}
                >
                  {pillar.body}
                </p>

                {/* Bottom accent bar */}
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    height: "2px",
                    background: `linear-gradient(to right, ${pillar.iconColor}60, transparent)`,
                  }}
                />
              </motion.div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
