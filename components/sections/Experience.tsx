"use client";

import Image from "next/image";
import MotionWrapper from "@/components/ui/MotionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";

const sideImages = [
  {
    label: "Cozy Nooks",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=85&auto=format&fit=crop",
    alt: "Intimate lounge seating",
  },
  {
    label: "Vertical Gardens",
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=85&auto=format&fit=crop",
    alt: "Lush vertical garden walls",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      style={{ padding: "100px 0", background: "#002616", overflow: "hidden" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "40px",
            alignItems: "flex-end",
            marginBottom: "56px",
          }}
        >
          <MotionWrapper variant="slideRight">
            <SectionLabel light>The Atmosphere</SectionLabel>
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "clamp(32px, 5vw, 60px)",
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              Rooftop Serenity
            </h2>
            <p
              style={{
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "17px",
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.68,
                maxWidth: "440px",
                marginTop: "20px",
              }}
            >
              Designed for connection. From skyline-view terraces to intimate
              garden nooks, discover why Beyond Roofhaus is Jaipur&apos;s most
              soulful destination.
            </p>
          </MotionWrapper>

          {/* 360° badge */}
          <MotionWrapper variant="slideLeft" delay={0.15}>
            <div
              className="hidden lg:flex"
              style={{ justifyContent: "flex-end" }}
            >
              <div
                style={{
                  position: "relative",
                  width: "130px",
                  height: "130px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: "1px solid rgba(212,175,55,0.2)",
                    animation: "spin 20s linear infinite",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "12px",
                    borderRadius: "50%",
                    border: "1px solid rgba(212,175,55,0.1)",
                  }}
                />
                <div style={{ textAlign: "center" }}>
                  <p
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontWeight: 700,
                      fontSize: "28px",
                      color: "#D4AF37",
                    }}
                  >
                    360°
                  </p>
                  <p
                    style={{
                      fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.45)",
                      marginTop: "3px",
                    }}
                  >
                    Views
                  </p>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>

        {/* Photo grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "16px",
          }}
        >
          {/* Large feature image */}
          <MotionWrapper
            variant="slideRight"
            className="col-span-12 md:col-span-8"
          >
            <div
              className="group"
              style={{
                position: "relative",
                height: "540px",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85&auto=format&fit=crop"
                alt="Rooftop dining at dusk with panoramic city views"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
                style={{ transition: "transform 0.9s ease" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "40px",
                  left: "40px",
                  maxWidth: "380px",
                }}
              >
                <p
                  style={{
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.45em",
                    textTransform: "uppercase",
                    color: "#D4AF37",
                    marginBottom: "12px",
                  }}
                >
                  Skyline Sanctuary
                </p>
                <h4
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: "26px",
                    fontWeight: 600,
                    color: "#ffffff",
                    marginBottom: "10px",
                  }}
                >
                  The Horizon Deck
                </h4>
                <p
                  style={{
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontSize: "15px",
                    color: "rgba(255,255,255,0.62)",
                    lineHeight: 1.6,
                  }}
                >
                  Witness the Pink City&apos;s transformation as day turns to
                  golden twilight.
                </p>
              </div>
            </div>
          </MotionWrapper>

          {/* Two stacked images */}
          <div
            className="col-span-12 md:col-span-4"
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {sideImages.map((img, i) => (
              <MotionWrapper key={img.label} variant="slideLeft" delay={0.12 + i * 0.1}>
                <div
                  style={{
                    position: "relative",
                    height: "262px",
                    borderRadius: "20px",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="33vw"
                    className="object-cover"
                    style={{ transition: "transform 0.7s ease" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,0,0,0.42)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: "24px",
                      left: "24px",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "#D4AF37",
                      }}
                    >
                      {img.label}
                    </p>
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
