"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, AtSign, Rss, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import MotionWrapper from "@/components/ui/MotionWrapper";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Explore: [
    { label: "Our Menu", href: "#menu" },
    { label: "The Experience", href: "#experience" },
    { label: "Our Story", href: "#story" },
    { label: "Gallery", href: "#gallery" },
  ],
  Visit: [
    { label: "Reserve a Table", href: "#reserve" },
    { label: "Private Events", href: "#" },
    { label: "Gift Vouchers", href: "#" },
    { label: "Feedback", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

const socials = [
  { icon: AtSign, label: "Instagram" },
  { icon: Globe, label: "Twitter / X" },
  { icon: Rss, label: "Facebook" },
];

const BODY_FONT: React.CSSProperties = {
  fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
};

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{ background: "#002616", color: "#ffffff" }}
    >
      {/* Newsletter */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "56px 40px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          <MotionWrapper variant="slideRight">
            <p
              style={{
                ...BODY_FONT,
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: "#D4AF37",
                marginBottom: "8px",
              }}
            >
              Stay in the Loop
            </p>
            <h3
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "clamp(20px, 3vw, 28px)",
                fontWeight: 600,
                color: "#ffffff",
              }}
            >
              Join the Roofhaus Circle
            </h3>
          </MotionWrapper>

          <MotionWrapper variant="slideLeft" delay={0.1}>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{
                display: "flex",
                maxWidth: "420px",
                width: "100%",
                borderRadius: "9999px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.06)",
                  border: "none",
                  outline: "none",
                  padding: "14px 20px",
                  ...BODY_FONT,
                  fontSize: "14px",
                  color: "#ffffff",
                }}
              />
              <motion.button
                whileHover={{ paddingRight: "24px" }}
                type="submit"
                style={{
                  background: "#D4AF37",
                  color: "#002616",
                  border: "none",
                  padding: "14px 22px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  ...BODY_FONT,
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  transition: "padding 0.2s",
                }}
              >
                Join <ArrowRight size={13} />
              </motion.button>
            </form>
          </MotionWrapper>
        </div>
      </div>

      {/* Main grid */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "64px 40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "48px",
        }}
      >
        {/* Brand */}
        <MotionWrapper variant="fadeUp">
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "5px", marginBottom: "20px" }}>
              <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: "18px", color: "#ffffff" }}>BEYOND</span>
              <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: "18px", color: "#D4AF37" }}>ROOFHAUS</span>
            </div>
            <p style={{ ...BODY_FONT, fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: "28px", maxWidth: "240px" }}>
              Jaipur&apos;s premier rooftop sanctuary — where heritage views meet modern artisanal hearth.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { icon: MapPin, text: "C-47, Sindhi Colony, Jaipur 302001" },
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "hello@beyondroofhaus.com" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <Icon size={14} color="#D4AF37" style={{ marginTop: "2px", flexShrink: 0 }} />
                  <span style={{ ...BODY_FONT, fontSize: "13px", color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([heading, links], i) => (
          <MotionWrapper key={heading} variant="fadeUp" delay={0.08 + i * 0.07}>
            <div>
              <h4 style={{ ...BODY_FONT, fontSize: "10px", fontWeight: 600, letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>
                {heading}
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} style={{ ...BODY_FONT, fontSize: "14px", color: "rgba(255,255,255,0.55)", textDecoration: "none", lineHeight: 1.6, transition: "color 0.2s" }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </MotionWrapper>
        ))}

        {/* Hours */}
        <MotionWrapper variant="fadeUp" delay={0.28}>
          <div>
            <h4 style={{ ...BODY_FONT, fontSize: "10px", fontWeight: 600, letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "20px" }}>
              Hours
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { days: "Mon – Thu", hours: "12 PM – 10 PM" },
                { days: "Fri – Sat", hours: "12 PM – 11 PM" },
                { days: "Sunday", hours: "11 AM – 10 PM" },
              ].map((row) => (
                <div key={row.days}>
                  <p style={{ ...BODY_FONT, fontSize: "13px", color: "rgba(255,255,255,0.45)" }}>{row.days}</p>
                  <p style={{ ...BODY_FONT, fontSize: "13px", color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>{row.hours}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionWrapper>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "24px 40px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <p style={{ ...BODY_FONT, fontSize: "12px", color: "rgba(255,255,255,0.3)" }}>
            © {new Date().getFullYear()} Beyond Roofhaus. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            {socials.map(({ icon: Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.45)",
                  transition: "border-color 0.2s, color 0.2s",
                }}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
