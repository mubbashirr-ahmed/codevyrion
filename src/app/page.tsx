"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const stats = [
  { value: "80+", label: "Projects Delivered" },
  { value: "40+", label: "Global Clients" },
  { value: "6+", label: "Years of Excellence" },
  { value: "99%", label: "Client Satisfaction" },
];

const services = [
  {
    number: "01",
    title: "Mobile App Development",
    desc: "Native and cross-platform apps built for performance, elegance, and scale. From concept to App Store.",
    tags: ["Flutter", "Swift", "Kotlin", "KMP"],
  },
  {
    number: "02",
    title: "Web Application Development",
    desc: "Full-stack web platforms engineered to handle real-world complexity with refined user experiences.",
    tags: ["Next.js", "React", "Node.js", "TypeScript"],
  },
  {
    number: "03",
    title: "Artificial Intelligence & ML",
    desc: "Intelligent systems that learn, predict, and automate — transforming data into business advantage.",
    tags: ["LLMs", "PyTorch", "TensorFlow", "OpenAI"],
  },
  {
    number: "04",
    title: "Autonomous AI Agents",
    desc: "Purpose-built agents that operate, reason, and act on your behalf — continuously and reliably.",
    tags: ["LangChain", "RAG", "AutoGPT", "Custom"],
  },
  {
    number: "05",
    title: "Websites & Branding",
    desc: "Bespoke digital presences crafted with meticulous attention to aesthetic and conversion.",
    tags: ["Next.js", "Webflow", "Framer", "CMS"],
  },
];

const process = [
  { step: "01", title: "Discovery", desc: "Deep understanding of your goals, constraints, and opportunities." },
  { step: "02", title: "Architecture", desc: "System design that balances elegance with pragmatic engineering." },
  { step: "03", title: "Execution", desc: "Iterative, transparent development with constant client alignment." },
  { step: "04", title: "Launch & Scale", desc: "Smooth deployments followed by ongoing optimization and growth." },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      const orb = heroRef.current.querySelector(".hero-orb") as HTMLElement;
      if (orb) {
        orb.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          padding: "120px 48px 80px",
        }}
      >
        {/* Background orb */}
        <div
          className="hero-orb"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "700px",
            height: "700px",
            background:
              "radial-gradient(circle, rgba(200, 169, 126, 0.08) 0%, transparent 70%)",
            pointerEvents: "none",
            transition: "transform 0.5s ease",
          }}
        />

        {/* Dot grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, #1C1C24 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.5,
            pointerEvents: "none",
          }}
        />

        {/* Corner decorations */}
        <div
          style={{
            position: "absolute",
            top: "120px",
            left: "48px",
            width: "48px",
            height: "48px",
            borderTop: "1px solid var(--accent-gold-dim)",
            borderLeft: "1px solid var(--accent-gold-dim)",
            opacity: 0.4,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "48px",
            width: "48px",
            height: "48px",
            borderBottom: "1px solid var(--accent-gold-dim)",
            borderRight: "1px solid var(--accent-gold-dim)",
            opacity: 0.4,
          }}
        />

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            maxWidth: "900px",
          }}
        >
          <p
            className="label-tag animate-fade-up"
            style={{ marginBottom: "32px", justifyContent: "center" }}
          >
            Premium Software Engineering
          </p>

          <h1
            className="animate-fade-up animate-delay-200"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(52px, 8vw, 100px)",
              fontWeight: 300,
              lineHeight: "1.05",
              letterSpacing: "-1px",
              marginBottom: "32px",
              color: "var(--text-primary)",
            }}
          >
            We Build
            <br />
            <em className="text-shimmer" style={{ fontStyle: "italic" }}>
              Digital Futures
            </em>
          </h1>

          <p
            className="animate-fade-up animate-delay-400"
            style={{
              fontSize: "18px",
              color: "var(--text-secondary)",
              lineHeight: "1.8",
              maxWidth: "560px",
              margin: "0 auto 52px",
              fontWeight: 300,
            }}
          >
            Codevyrion crafts exceptional mobile apps, web platforms, and
            AI-powered solutions that define the next generation of digital
            products.
          </p>

          <div
            className="animate-fade-up animate-delay-600"
            style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
          >
            <Link href="/services" className="btn-gold">
              Explore Services
            </Link>
            <Link href="/contact" className="btn-ghost">
              Start a Project
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="animate-fade-in animate-delay-800"
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "40px",
              background:
                "linear-gradient(to bottom, var(--accent-gold-dim), transparent)",
              animation: "floatSlow 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>

      {/* ── STATS ── */}
      <section
        style={{
          padding: "0",
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
        }}
      >
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              style={{
                padding: "56px 40px",
                borderRight: i < 3 ? "1px solid var(--border-subtle)" : "none",
                textAlign: "center",
              }}
              className="stat-item"
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "54px",
                  fontWeight: 300,
                  color: "var(--accent-gold)",
                  lineHeight: "1",
                  marginBottom: "8px",
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  fontWeight: 500,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "100px",
              alignItems: "center",
            }}
            className="about-grid"
          >
            {/* Left */}
            <div>
              <p className="label-tag" style={{ marginBottom: "28px" }}>
                About Codevyrion
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(36px, 4vw, 54px)",
                  fontWeight: 300,
                  lineHeight: "1.15",
                  marginBottom: "32px",
                }}
              >
                Engineering Excellence,
                <br />
                <em style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
                  Delivered Precisely
                </em>
              </h2>

              <div className="gold-line" style={{ marginBottom: "32px" }} />

              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "16px",
                  lineHeight: "1.9",
                  marginBottom: "24px",
                  fontWeight: 300,
                }}
              >
                Codevyrion is a premium software engineering firm that fuses
                technical mastery with a refined aesthetic sensibility. We
                partner with founders, enterprises, and visionaries to build
                products that don't just function — they impress.
              </p>

              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "16px",
                  lineHeight: "1.9",
                  fontWeight: 300,
                }}
              >
                From high-performance cross-platform mobile apps to AI-driven
                automation systems, our work is defined by precision, elegance,
                and an uncompromising commitment to quality.
              </p>

              <Link
                href="/services"
                className="btn-gold"
                style={{ marginTop: "40px", display: "inline-flex" }}
              >
                View Our Work
              </Link>
            </div>

            {/* Right — Visual */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  padding: "60px",
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-card)",
                }}
              >
                {/* Decorative corner */}
                <div
                  style={{
                    position: "absolute",
                    top: "-1px",
                    right: "-1px",
                    width: "60px",
                    height: "60px",
                    borderTop: "2px solid var(--accent-gold)",
                    borderRight: "2px solid var(--accent-gold)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    left: "-1px",
                    width: "60px",
                    height: "60px",
                    borderBottom: "2px solid var(--accent-gold)",
                    borderLeft: "2px solid var(--accent-gold)",
                  }}
                />

                {/* Core competencies */}
                <p className="label-tag" style={{ marginBottom: "36px" }}>
                  Core Competencies
                </p>

                {[
                  "Cross-Platform Mobile Engineering",
                  "Full-Stack Web Development",
                  "Artificial Intelligence & ML",
                  "Autonomous Agent Systems",
                  "UI/UX & Digital Design",
                  "Cloud Infrastructure & DevOps",
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      paddingBottom: "16px",
                      marginBottom: "16px",
                      borderBottom:
                        i < 5 ? "1px solid var(--border-subtle)" : "none",
                    }}
                  >
                    <div
                      style={{
                        width: "6px",
                        height: "6px",
                        background: "var(--accent-gold)",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontSize: "15px",
                        color: "var(--text-secondary)",
                        fontWeight: 300,
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section
        className="section"
        style={{ background: "var(--bg-secondary)", paddingBottom: "120px" }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "80px",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <p className="label-tag" style={{ marginBottom: "20px" }}>
                What We Do
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(34px, 4vw, 52px)",
                  fontWeight: 300,
                  lineHeight: "1.15",
                }}
              >
                Capabilities Built
                <br />
                <em style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
                  for Impact
                </em>
              </h2>
            </div>
            <Link href="/services" className="btn-ghost">
              All Services →
            </Link>
          </div>

          {/* Service list */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {services.map((s, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr auto",
                  alignItems: "center",
                  gap: "40px",
                  padding: "36px 0",
                  borderBottom: "1px solid var(--border-subtle)",
                  cursor: "default",
                  transition: "all 0.3s ease",
                }}
                className="service-row"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.paddingLeft = "20px";
                  (e.currentTarget as HTMLElement).style.borderBottomColor =
                    "var(--accent-gold-dim)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                  (e.currentTarget as HTMLElement).style.borderBottomColor =
                    "var(--border-subtle)";
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "13px",
                    color: "var(--accent-gold)",
                    letterSpacing: "2px",
                  }}
                >
                  {s.number}
                </span>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "24px",
                      fontWeight: 400,
                      marginBottom: "8px",
                      color: "var(--text-primary)",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--text-muted)",
                      fontWeight: 300,
                      lineHeight: "1.6",
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                    justifyContent: "flex-end",
                    maxWidth: "240px",
                  }}
                >
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "11px",
                        letterSpacing: "1px",
                        padding: "4px 12px",
                        border: "1px solid var(--border-subtle)",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <p className="label-tag" style={{ marginBottom: "20px", justifyContent: "center" }}>
              How We Work
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(34px, 4vw, 52px)",
                fontWeight: 300,
                lineHeight: "1.15",
              }}
            >
              Our Process
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "2px",
            }}
            className="process-grid"
          >
            {process.map((p, i) => (
              <div
                key={i}
                style={{
                  padding: "48px 32px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  position: "relative",
                  transition: "border-color 0.3s ease",
                }}
                className="luxury-card"
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "72px",
                    fontWeight: 300,
                    color: "var(--border-subtle)",
                    lineHeight: "1",
                    marginBottom: "24px",
                    position: "absolute",
                    top: "24px",
                    right: "24px",
                    opacity: 0.6,
                  }}
                >
                  {p.step}
                </div>
                <div
                  style={{
                    width: "32px",
                    height: "2px",
                    background: "var(--accent-gold)",
                    marginBottom: "24px",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "26px",
                    fontWeight: 400,
                    marginBottom: "16px",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    lineHeight: "1.7",
                    fontWeight: 300,
                  }}
                >
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: "120px 48px",
          background: "var(--bg-secondary)",
          borderTop: "1px solid var(--border-subtle)",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(200, 169, 126, 0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <p className="label-tag" style={{ marginBottom: "24px", justifyContent: "center" }}>
            Ready to Begin?
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(42px, 6vw, 80px)",
              fontWeight: 300,
              lineHeight: "1.1",
              marginBottom: "24px",
            }}
          >
            Let's Build Something
            <br />
            <em className="text-shimmer" style={{ fontStyle: "italic" }}>
              Extraordinary
            </em>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "17px",
              maxWidth: "480px",
              margin: "0 auto 52px",
              lineHeight: "1.8",
              fontWeight: 300,
            }}
          >
            Share your vision with us. We'll craft a tailored strategy and
            deliver results that exceed expectations.
          </p>
          <Link href="/contact" className="btn-gold" style={{ fontSize: "12px" }}>
            Start a Conversation
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          .process-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .process-grid { grid-template-columns: 1fr !important; }
          .stat-item { border-right: none !important; border-bottom: 1px solid var(--border-subtle); }
          .service-row { grid-template-columns: 60px 1fr !important; }
          .service-row > div:last-child { display: none; }
        }
        @media (max-width: 768px) {
          [style*="grid-template-columns: repeat(4, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </>
  );
}