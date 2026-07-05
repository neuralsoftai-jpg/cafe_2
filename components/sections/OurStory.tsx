"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "@/components/ui/MotionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";

export default function OurStory() {
  return (
    <section
      id="story"
      style={{ padding: "100px 0", overflow: "hidden", background: "#fcf9f2" }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "80px",
          alignItems: "center",
        }}
      >
        {/* Text column */}
        <MotionWrapper variant="slideRight">
          <SectionLabel>Our Story</SectionLabel>
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: "clamp(32px, 5vw, 54px)",
              fontWeight: 700,
              color: "#002616",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "32px",
            }}
          >
            Elevated Vibes in{" "}
            <span style={{ fontStyle: "italic" }}>Jaipur&apos;s Heart.</span>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <p
              style={{
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "17px",
                fontWeight: 400,
                color: "#414943",
                lineHeight: 1.68,
              }}
            >
              BEYOND ROOFHAUS was born from a vision to redefine the Jaipur
              rooftop experience. We&apos;ve merged the timeless tranquility of a
              heritage sanctuary with modern culinary innovation and hearth-side
              dining.
            </p>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                borderLeft: "2px solid #D4AF37",
                paddingLeft: "24px",
                paddingTop: "20px",
                paddingBottom: "20px",
                paddingRight: "20px",
                background: "linear-gradient(to right, #f1eee7, transparent)",
                borderRadius: "0 12px 12px 0",
              }}
            >
              <p
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: "18px",
                  fontStyle: "italic",
                  fontWeight: 500,
                  color: "#002616",
                  lineHeight: 1.45,
                  marginBottom: "12px",
                }}
              >
                &ldquo;We didn&apos;t just build a space; we curated a sanctuary in
                the clouds where every sunset becomes a masterpiece.&rdquo;
              </p>
              <cite
                style={{
                  fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#9e422d",
                  fontStyle: "normal",
                }}
              >
                — Arjun Singh, Founder
              </cite>
            </motion.blockquote>

            <p
              style={{
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "17px",
                fontWeight: 400,
                color: "#414943",
                lineHeight: 1.68,
              }}
            >
              Every texture, recipe, and view has been meticulously crafted to
              reflect the effortless elegance of modern Rajasthan.
            </p>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px",
              marginTop: "40px",
            }}
          >
            {[
              { n: "5+", label: "Years of Craft" },
              { n: "120+", label: "Menu Items" },
              { n: "4.9★", label: "Guest Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  textAlign: "center",
                  padding: "20px 10px",
                  borderRadius: "12px",
                  background: "#f1eee7",
                  border: "1px solid #c1c9c1",
                }}
              >
                <p
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontWeight: 700,
                    fontSize: "22px",
                    color: "#002616",
                  }}
                >
                  {stat.n}
                </p>
                <p
                  style={{
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#414943",
                    marginTop: "5px",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </MotionWrapper>

        {/* Image composition */}
        <MotionWrapper variant="slideLeft" delay={0.1}>
          <div style={{ position: "relative", height: "620px" }}>
            {/* Main image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "88%",
                height: "82%",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "rgba(0,0,0,0.22) 3px 5px 30px 0px",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1000&q=85&auto=format&fit=crop"
                alt="Rooftop dining ambiance"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            {/* Floating secondary image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "54%",
                height: "42%",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 30px 60px -10px rgba(0,0,0,0.28)",
                border: "10px solid #fcf9f2",
                zIndex: 20,
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=85&auto=format&fit=crop"
                alt="Wood-fired artisan pizza"
                fill
                sizes="30vw"
                className="object-cover"
              />
            </motion.div>

            {/* Gold accent dot */}
            <div
              style={{
                position: "absolute",
                top: "83%",
                right: "8%",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "#D4AF37",
                boxShadow: "0 4px 24px rgba(212,175,55,0.4)",
              }}
            />
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
