"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import MotionWrapper from "@/components/ui/MotionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";

const menuItems = [
  {
    id: 1,
    tag: "Barista's Choice",
    tagBg: "#002616",
    tagColor: "#ffffff",
    title: "Signature Espresso Blend",
    description:
      "Our carefully crafted house blend — notes of dark chocolate, caramel, and a hint of citrus. Roasted locally, brewed to perfection.",
    price: "₹225",
    // Reliable Unsplash — espresso shot
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=800&q=85&auto=format&fit=crop",
    alt: "Signature Espresso Blend",
  },
  {
    id: 2,
    tag: "Customer Favorite",
    tagBg: "#D4AF37",
    tagColor: "#002616",
    title: "Caramel Cloud Latte",
    description:
      "Velvety steamed milk meets our espresso, topped with house-made caramel and a cloud of foam. A sweet escape in every sip.",
    price: "₹295",
    // Reliable Unsplash — latte art
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=800&q=85&auto=format&fit=crop",
    alt: "Caramel Cloud Latte",
  },
  {
    id: 3,
    tag: "Heritage",
    tagBg: "#f1eee7",
    tagColor: "#002616",
    title: "Saffron Infused Latte",
    description:
      "Our heritage brew — silky artisanal espresso infused with real Kashmiri saffron threads, cardamom, and organic raw honey.",
    price: "₹475",
    // Reliable Unsplash — specialty latte
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85&auto=format&fit=crop",
    alt: "Saffron Gold Latte",
  },
];

function MenuCard({ item, index }: { item: (typeof menuItems)[0]; index: number }) {
  return (
    <MotionWrapper variant="fadeUp" delay={index * 0.12}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 2px 16px rgba(14,61,41,0.06), 0 8px 32px rgba(0,0,0,0.04)",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          transition: "box-shadow 0.4s",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", height: "320px", overflow: "hidden" }}>
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            style={{ transition: "transform 0.9s cubic-bezier(0.4,0,0.2,1)" }}
          />
          {/* Gradient */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(0,0,0,0.18), transparent)",
            }}
          />
          {/* Tag */}
          <span
            style={{
              position: "absolute",
              top: "18px",
              right: "18px",
              background: item.tagBg,
              color: item.tagColor,
              padding: "6px 14px",
              borderRadius: "9999px",
              fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            }}
          >
            {item.tag}
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "32px", display: "flex", flexDirection: "column", flex: 1 }}>
          <h4
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: "22px",
              fontWeight: 600,
              color: "#002616",
              marginBottom: "10px",
              lineHeight: 1.3,
            }}
          >
            {item.title}
          </h4>
          <p
            style={{
              fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
              fontSize: "15px",
              fontWeight: 400,
              color: "#414943",
              lineHeight: 1.65,
              flex: 1,
            }}
          >
            {item.description}
          </p>

          {/* Price + CTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: "24px",
              marginTop: "24px",
              borderTop: "1px solid #dcdad3",
            }}
          >
            <span
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: "24px",
                fontWeight: 700,
                color: "#3C2A21",
              }}
            >
              {item.price}
            </span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#002616",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              Order Now
              <Plus size={14} />
            </motion.button>
          </div>
        </div>
      </motion.article>
    </MotionWrapper>
  );
}

export default function Menu() {
  return (
    <section id="menu" style={{ padding: "100px 0", background: "#f6f3ec" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "60px",
            gap: "20px",
          }}
        >
          <MotionWrapper variant="slideRight">
            <SectionLabel>Handcrafted Beverages</SectionLabel>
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
              Our Signature Menu
            </h2>
          </MotionWrapper>

          <MotionWrapper variant="slideLeft" delay={0.15}>
            <Link
              href="#"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#002616",
                textDecoration: "none",
                paddingBottom: "4px",
                borderBottom: "1px solid rgba(0,38,22,0.2)",
                transition: "color 0.2s, border-color 0.2s",
              }}
            >
              View Full Menu
              <ArrowRight size={14} />
            </Link>
          </MotionWrapper>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {menuItems.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
