"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "@/components/ui/MotionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=85&auto=format&fit=crop",
    alt: "Rooftop panorama at dusk",
    tall: false,
    wide: true,
  },
  {
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=85&auto=format&fit=crop",
    alt: "Craft cocktail closeup",
    tall: false,
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=85&auto=format&fit=crop",
    alt: "Artisan latte art",
    tall: false,
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=85&auto=format&fit=crop",
    alt: "Wood-fired pizza",
    tall: false,
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=85&auto=format&fit=crop",
    alt: "Cozy lounge nook",
    tall: false,
    wide: false,
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85&auto=format&fit=crop",
    alt: "Fine dining table setup",
    tall: false,
    wide: false,
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      style={{ padding: "100px 0", background: "#f6f3ec", overflow: "hidden" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <MotionWrapper variant="fadeUp">
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <SectionLabel>The Ambiance</SectionLabel>
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 700,
                color: "#002616",
                letterSpacing: "-0.02em",
              }}
            >
              Curated Moments
            </h2>
            <p
              style={{
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "16px",
                color: "#414943",
                maxWidth: "440px",
                margin: "14px auto 0",
                lineHeight: 1.65,
              }}
            >
              A window into the Beyond Roofhaus experience — every frame a
              memory waiting to be made.
            </p>
          </div>
        </MotionWrapper>

        {/* Masonry-style grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {galleryItems.map((item, i) => (
            <MotionWrapper
              key={i}
              variant="scaleIn"
              delay={i * 0.07}
              className={i === 0 ? "col-span-2" : "col-span-1"}
              style={{ gridColumn: i === 0 ? "span 2" : "span 1" }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  position: "relative",
                  height: i === 0 ? "320px" : "240px",
                  borderRadius: "18px",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "0 2px 16px rgba(14,61,41,0.06)",
                }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={i === 0 ? "66vw" : "33vw"}
                  className="object-cover"
                  style={{ transition: "transform 0.7s ease" }}
                />
                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(0,38,22,0.3)",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "20px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.9)",
                    }}
                  >
                    {item.alt}
                  </p>
                </motion.div>
              </motion.div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
