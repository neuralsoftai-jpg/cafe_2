"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import MotionWrapper from "@/components/ui/MotionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";

const reviews = [
  {
    id: 1,
    quote:
      "The view is absolutely magical at blue hour. Pair it with their signature cocktail and burrata pizza for the perfect Jaipur night.",
    name: "Ananya Sharma",
    role: "Luxe Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80&auto=format&fit=crop",
  },
  {
    id: 2,
    quote:
      "A rare find. The attention to detail in the mixology and wood-fired hearth is world-class. Simply the best rooftop in the city.",
    name: "Rohan Kapoor",
    role: "Food Critic",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80&auto=format&fit=crop",
  },
  {
    id: 3,
    quote:
      "Incredible vibe. We came for the sunset and ended up spending the entire night. The service is as elevated as the views.",
    name: "Sarah Miller",
    role: "Creative Director",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80&auto=format&fit=crop",
  },
];

export default function Testimonials() {
  return (
    <section style={{ padding: "100px 0", background: "#ffffff", position: "relative", overflow: "hidden" }}>
      {/* Decorative background strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "38%",
          height: "100%",
          background: "rgba(241,238,231,0.4)",
          zIndex: 0,
        }}
      />
      {/* Decorative large quote mark */}
      <div
        style={{
          position: "absolute",
          top: "60px",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: "220px",
          lineHeight: 1,
          color: "#f1eee7",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <MotionWrapper variant="fadeUp">
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <SectionLabel>Kind Words</SectionLabel>
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 700,
                color: "#002616",
                letterSpacing: "-0.02em",
              }}
            >
              Guest Stories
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
          {reviews.map((review, i) => (
            <MotionWrapper key={review.id} variant="fadeUp" delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -7, transition: { duration: 0.3 } }}
                style={{
                  background: "rgba(241,238,231,0.5)",
                  borderRadius: "20px",
                  padding: "36px",
                  border: "1px solid rgba(212,175,55,0.08)",
                  transition: "box-shadow 0.3s, border-color 0.3s",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: "4px", marginBottom: "20px" }}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={15} color="#D4AF37" fill="#D4AF37" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote
                  style={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontSize: "17px",
                    fontStyle: "italic",
                    fontWeight: 400,
                    color: "#1c1c18",
                    lineHeight: 1.6,
                    flex: 1,
                    marginBottom: "28px",
                  }}
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    paddingTop: "24px",
                    borderTop: "1px solid rgba(193,201,193,0.4)",
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: "2px solid #ffffff",
                      boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                      flexShrink: 0,
                      position: "relative",
                    }}
                  >
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      sizes="52px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#002616",
                      }}
                    >
                      {review.name}
                    </p>
                    <p
                      style={{
                        fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                        fontSize: "12px",
                        fontWeight: 400,
                        color: "#414943",
                        marginTop: "2px",
                      }}
                    >
                      {review.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
