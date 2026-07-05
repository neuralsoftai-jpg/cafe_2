"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, ChevronDown } from "lucide-react";
import MotionWrapper from "@/components/ui/MotionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";

const FIELD_STYLE: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: "12px",
  fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
  fontSize: "15px",
  fontWeight: 400,
  color: "#ffffff",
  padding: "14px 16px",
  outline: "none",
  transition: "border-color 0.2s, background 0.2s",
  boxSizing: "border-box",
  appearance: "none" as const,
  WebkitAppearance: "none" as const,
};

const LABEL_STYLE: React.CSSProperties = {
  display: "block",
  fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "rgba(255,255,255,0.5)",
  marginBottom: "6px",
};

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="reserve"
      style={{ position: "relative", padding: "100px 0", overflow: "hidden" }}
    >
      {/* Full-bleed atmospheric background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85&auto=format&fit=crop"
          alt="Reservation background"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,38,22,0.72), rgba(0,20,10,0.88))",
          }}
        />
      </div>

      {/* Ambient orbs */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(212,175,55,0.05)",
          filter: "blur(80px)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "80px",
          alignItems: "center",
        }}
      >
        {/* Left: copy */}
        <MotionWrapper variant="slideRight">
          <SectionLabel light>Reserve Your Evening</SectionLabel>
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: "clamp(32px, 5vw, 54px)",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "24px",
            }}
          >
            Claim Your Seat{" "}
            <span style={{ fontStyle: "italic", color: "#D4AF37" }}>
              Above the City.
            </span>
          </h2>
          <p
            style={{
              fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
              fontSize: "17px",
              color: "rgba(255,255,255,0.62)",
              lineHeight: 1.68,
              maxWidth: "400px",
              marginBottom: "36px",
            }}
          >
            Secure your table at Jaipur&apos;s most coveted rooftop. Private
            terrace dining, bespoke menus for special occasions, and a sunset
            reserved just for you.
          </p>

          {/* Info chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {[
              "Open Daily 12 PM – 11 PM",
              "+91 98765 43210",
              "Sindhi Colony, Jaipur",
            ].map((info) => (
              <span
                key={info}
                style={{
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.14)",
                  fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.6)",
                  backdropFilter: "blur(8px)",
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                {info}
              </span>
            ))}
          </div>
        </MotionWrapper>

        {/* Right: glass form */}
        <MotionWrapper variant="slideLeft" delay={0.1}>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: "rgba(14,61,41,0.5)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "24px",
              padding: "40px",
              boxShadow: "0 32px 80px rgba(0,0,0,0.4)",
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: "center", padding: "32px 0" }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "50%",
                    background: "rgba(212,175,55,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                    fontSize: "28px",
                    color: "#D4AF37",
                  }}
                >
                  ✓
                </div>
                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "#ffffff",
                    marginBottom: "10px",
                  }}
                >
                  Reservation Confirmed!
                </h3>
                <p
                  style={{
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontSize: "15px",
                    color: "rgba(255,255,255,0.55)",
                    lineHeight: 1.6,
                  }}
                >
                  We&apos;ll send confirmation shortly. We look forward to
                  welcoming you.
                </p>
              </motion.div>
            ) : (
              <>
                <h3
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "#ffffff",
                    marginBottom: "28px",
                  }}
                >
                  Make a Reservation
                </h3>
                <form
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                >
                  {/* Name + Email */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <label style={LABEL_STYLE}>Full Name</label>
                      <input type="text" placeholder="Arjun Singh" required style={FIELD_STYLE} />
                    </div>
                    <div>
                      <label style={LABEL_STYLE}>Email</label>
                      <input type="email" placeholder="hello@example.com" required style={FIELD_STYLE} />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label style={LABEL_STYLE}>Phone</label>
                    <input type="tel" placeholder="+91 98765 43210" required style={FIELD_STYLE} />
                  </div>

                  {/* Date + Time */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    <div>
                      <label style={LABEL_STYLE}>Date</label>
                      <input type="date" required style={FIELD_STYLE} />
                    </div>
                    <div style={{ position: "relative" }}>
                      <label style={LABEL_STYLE}>Time</label>
                      <select required style={{ ...FIELD_STYLE, paddingRight: "36px" }}>
                        {["12:00 PM","1:00 PM","2:00 PM","6:00 PM","7:00 PM","8:00 PM","9:00 PM","10:00 PM"].map(t => (
                          <option key={t} value={t} style={{ background: "#0e3d29" }}>{t}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} style={{ position: "absolute", right: "14px", top: "62%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)", pointerEvents: "none" }} />
                    </div>
                  </div>

                  {/* Guests */}
                  <div style={{ position: "relative" }}>
                    <label style={LABEL_STYLE}>Guests</label>
                    <select style={{ ...FIELD_STYLE, paddingRight: "36px" }}>
                      {["1 Guest","2 Guests","3 Guests","4 Guests","5+ Guests"].map(g => (
                        <option key={g} value={g} style={{ background: "#0e3d29" }}>{g}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} style={{ position: "absolute", right: "14px", top: "64%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)", pointerEvents: "none" }} />
                  </div>

                  {/* Occasion */}
                  <div>
                    <label style={LABEL_STYLE}>Special Occasion (optional)</label>
                    <input type="text" placeholder="Birthday, Anniversary..." style={FIELD_STYLE} />
                  </div>

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    style={{
                      marginTop: "8px",
                      width: "100%",
                      padding: "16px",
                      borderRadius: "9999px",
                      background: "#D4AF37",
                      color: "#002616",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                      fontSize: "13px",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      boxShadow: "0 8px 40px rgba(212,175,55,0.35)",
                      transition: "box-shadow 0.3s",
                    }}
                  >
                    Reserve My Table
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>
        </MotionWrapper>
      </div>
    </section>
  );
}
