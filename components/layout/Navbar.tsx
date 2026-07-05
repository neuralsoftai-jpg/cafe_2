"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Coffee } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Coffee", href: "#menu" },
  { label: "Ambiance", href: "#experience" },
  { label: "Story", href: "#story" },
  { label: "Visit Us", href: "#contact" },
];

const NAV_FONT: React.CSSProperties = {
  fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
  fontSize: "14px",
  fontWeight: 600,
  letterSpacing: "0.02em",
  textDecoration: "none",
};

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      // Active section detection
      const sections = ["home", "menu", "experience", "story", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* ════════════════════════════════════════
          FLOATING DASHBOARD-STYLE NAVBAR
      ════════════════════════════════════════ */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "16px",
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none", // Let clicks pass through the wrapper
        }}
      >
        <div
          style={{
            pointerEvents: "auto", // Re-enable clicks for the navbar itself
            width: "100%",
            maxWidth: "1440px",
            background: "#FCF9F2", // Cream background from website theme
            borderRadius: "16px", // Dashboard rounded-xl style
            boxShadow: scrolled 
              ? "0 10px 40px rgba(0, 38, 22, 0.12)" 
              : "0 4px 20px rgba(0, 0, 0, 0.1)",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            border: "1px solid rgba(212,175,55,0.15)", // Subtle gold border
          }}
        >
          {/* ── LOGO (Left) ── */}
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <Link
              href="#home"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px", // Squircle shape like dashboard icons
                  background: "linear-gradient(135deg, #D4AF37 0%, #b8941f 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(212,175,55,0.3)",
                }}
              >
                <Coffee size={18} color="#ffffff" strokeWidth={2.5} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                  <span
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontWeight: 700,
                      fontSize: "18px",
                      lineHeight: "1.2",
                      color: "#002616", // Deep green
                    }}
                  >
                    BEYOND
                  </span>
                  <span
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontWeight: 700,
                      fontSize: "18px",
                      lineHeight: "1.2",
                      color: "#D4AF37", // Gold
                    }}
                  >
                    ROOFHAUS
                  </span>
                </div>
                {/* Subtitle matching the "See all your notifications" style */}
                <span style={{ 
                  fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                  fontSize: "11px", 
                  color: "#717973",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginTop: "2px"
                }}>
                  Premium Café Experience
                </span>
              </div>
            </Link>
          </motion.div>

          {/* ── CENTER NAV LINKS (Desktop) ── */}
          <div
            className="hidden lg:flex"
            style={{
              alignItems: "center",
              gap: "4px",
              background: "rgba(0,38,22,0.03)",
              padding: "4px",
              borderRadius: "12px",
            }}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    ...NAV_FONT,
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    padding: "8px 16px",
                    color: isActive ? "#002616" : "#717973",
                    transition: "color 0.3s",
                    borderRadius: "8px",
                    background: isActive ? "#ffffff" : "transparent",
                    boxShadow: isActive ? "0 2px 8px rgba(0,0,0,0.04)" : "none",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* ── RIGHT CTAs (Desktop) ── */}
          <div
            className="hidden lg:flex"
            style={{ alignItems: "center", gap: "12px" }}
          >
            {/* Secondary CTA — Our Menu */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="#menu"
                style={{
                  ...NAV_FONT,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "42px",
                  padding: "0 20px",
                  borderRadius: "10px",
                  color: "#002616",
                  background: "#ffffff",
                  border: "1px solid rgba(0,38,22,0.1)",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
                  transition: "all 0.3s ease",
                }}
              >
                Our Menu
              </Link>
            </motion.div>

            {/* Primary CTA — Reserve Table (Gold Pill) */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="#reserve"
                style={{
                  ...NAV_FONT,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "42px",
                  padding: "0 24px",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #D4AF37 0%, #b8941f 100%)",
                  color: "#ffffff",
                  boxShadow: "0 4px 12px rgba(212,175,55,0.3)",
                  transition: "all 0.3s ease",
                }}
              >
                Reserve Table
              </Link>
            </motion.div>
          </div>

          {/* ── MOBILE HAMBURGER ── */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="#reserve"
              className="text-xs font-bold uppercase tracking-wider text-white"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #b8941f 100%)",
                padding: "8px 14px",
                borderRadius: "8px",
                textDecoration: "none",
              }}
            >
              Reserve
            </Link>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(true)}
              aria-label="Toggle menu"
              style={{
                background: "rgba(0,38,22,0.04)",
                border: "1px solid rgba(0,38,22,0.1)",
                borderRadius: "8px",
                cursor: "pointer",
                color: "#002616",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                transition: "all 0.3s",
              }}
            >
              <Menu size={20} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* ════════════════════════════════════════
          MOBILE SIDE DRAWER (slides from right)
      ════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 60,
            }}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0, 38, 22, 0.4)",
                backdropFilter: "blur(4px)",
              }}
            />

            {/* Side panel */}
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.4,
                ease: [0.32, 0.72, 0, 1],
              }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                width: "85%",
                maxWidth: "380px",
                padding: "24px",
                background: "#FCF9F2",
                boxShadow: "-8px 0 40px rgba(0,0,0,0.1)",
                overflowY: "auto",
              }}
            >
              {/* Top: Logo + Close */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "32px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: "linear-gradient(135deg, #D4AF37 0%, #b8941f 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Coffee size={16} color="#ffffff" strokeWidth={2.5} />
                  </div>
                  <span
                    style={{
                      fontFamily: '"Playfair Display", Georgia, serif',
                      fontWeight: 700,
                      fontSize: "18px",
                      color: "#002616",
                    }}
                  >
                    ROOFHAUS
                  </span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    background: "rgba(0,38,22,0.04)",
                    border: "none",
                    borderRadius: "8px",
                    padding: "6px",
                    color: "#002616",
                    cursor: "pointer",
                  }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Nav links */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        style={{
                          display: "block",
                          padding: "14px 16px",
                          fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                          fontSize: "15px",
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? "#002616" : "#414943",
                          textDecoration: "none",
                          borderRadius: "10px",
                          background: isActive ? "#ffffff" : "transparent",
                          boxShadow: isActive ? "0 2px 8px rgba(0,0,0,0.04)" : "none",
                        }}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                style={{ marginTop: "auto", paddingTop: "24px" }}
              >
                <Link
                  href="#menu"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "48px",
                    borderRadius: "10px",
                    background: "#ffffff",
                    color: "#002616",
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontWeight: 600,
                    textDecoration: "none",
                    border: "1px solid rgba(0,38,22,0.1)",
                    marginBottom: "12px",
                  }}
                >
                  Our Menu
                </Link>
                <Link
                  href="#reserve"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "48px",
                    borderRadius: "10px",
                    background: "linear-gradient(135deg, #D4AF37 0%, #b8941f 100%)",
                    color: "#ffffff",
                    fontFamily: '"Hanken Grotesk", system-ui, sans-serif',
                    fontWeight: 700,
                    textDecoration: "none",
                    boxShadow: "0 4px 12px rgba(212,175,55,0.3)",
                  }}
                >
                  Reserve Table
                </Link>
              </motion.div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
