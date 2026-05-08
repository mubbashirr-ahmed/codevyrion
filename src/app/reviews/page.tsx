"use client";

import Link from "next/link";
import { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Marcus Aldridge",
    role: "CEO",
    company: "Nexara Health",
    industry: "HealthTech",
    rating: 5,
    project: "Cross-Platform Health Tracking App",
    quote:
      "Codevyrion delivered a Flutter app that our entire medical team relies on daily. The attention to UX detail, the performance optimization, and the sheer polish of the final product exceeded every expectation. They felt like a true extension of our team — not just a vendor.",
    result: "4.9★ App Store rating · 120K+ active users",
    avatar: "MA",
    color: "#C8A97E",
  },
  {
    id: 2,
    name: "Priya Shankar",
    role: "Founder & CTO",
    company: "Velox AI",
    industry: "Artificial Intelligence",
    rating: 5,
    project: "Autonomous AI Research Agent Platform",
    quote:
      "We came to Codevyrion with a complex multi-agent system requirement. What impressed us most was their deep understanding of LLM orchestration patterns — they proposed architectural approaches we hadn't even considered. The resulting platform processes 50K+ agent tasks per day without a hiccup.",
    result: "50K+ tasks/day · 40% cost reduction vs prior solution",
    avatar: "PS",
    color: "#9A7D5A",
  },
  {
    id: 3,
    name: "Johan Steinhoff",
    role: "VP Product",
    company: "Storefront Labs",
    industry: "E-Commerce",
    rating: 5,
    project: "Next.js E-Commerce Platform Rebuild",
    quote:
      "Our previous platform was costing us conversions due to load time issues. Codevyrion rebuilt it from scratch in Next.js with a focus on Core Web Vitals and mobile UX. Within three months of launch, our conversion rate went up 34% and bounce rate dropped by half.",
    result: "+34% conversion rate · Lighthouse score 98/100",
    avatar: "JS",
    color: "#C8A97E",
  },
  {
    id: 4,
    name: "Amara Osei",
    role: "Product Manager",
    company: "Finbridge",
    industry: "FinTech",
    rating: 5,
    project: "Native iOS & Android Banking App",
    quote:
      "Building a fintech app requires trust, security expertise, and an absolute zero-compromise mindset. Codevyrion brought all three. Their native iOS and Android implementations passed our security audit on the first attempt — something that rarely happens. Exceptional team.",
    result: "ISO 27001 compliant · Passed security audit first attempt",
    avatar: "AO",
    color: "#9A7D5A",
  },
  {
    id: 5,
    name: "Lena Kovács",
    role: "Head of Innovation",
    company: "Meridian Logistics",
    industry: "Logistics & Supply Chain",
    rating: 5,
    project: "KMP Fleet Management System",
    quote:
      "We needed a single codebase that could serve our field teams on iOS and Android while sharing business logic with our web dashboard. The KMP solution Codevyrion built is nothing short of brilliant — it cut our mobile development costs by 60% while improving quality.",
    result: "60% dev cost reduction · Deployed to 1,200+ drivers",
    avatar: "LK",
    color: "#C8A97E",
  },
  {
    id: 6,
    name: "Daniel Reeves",
    role: "Co-Founder",
    company: "Clearpath Education",
    industry: "EdTech",
    rating: 5,
    project: "AI-Powered Learning Platform",
    quote:
      "Codevyrion integrated a custom RAG system with our curriculum data that genuinely personalizes learning paths for each student. The AI doesn't just feel bolted on — it's deeply embedded in the product experience. Our student completion rates improved by 28% in the first quarter.",
    result: "+28% course completion · 15K+ students enrolled",
    avatar: "DR",
    color: "#9A7D5A",
  },
];

const companies = [
  "Nexara Health",
  "Velox AI",
  "Storefront Labs",
  "Finbridge",
  "Meridian Logistics",
  "Clearpath Education",
  "Arkon Systems",
  "Lumina Studio",
  "PeakFlow Analytics",
  "Tessera Digital",
];

const metrics = [
  { value: "40+", label: "Clients Worldwide" },
  { value: "4.9", label: "Average Project Rating" },
  { value: "96%", label: "Client Retention Rate" },
  { value: "100%", label: "On-Time Delivery" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          style={{
            color: i < count ? "var(--accent-gold)" : "var(--border-subtle)",
            fontSize: "14px",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const industries = ["All", "HealthTech", "Artificial Intelligence", "E-Commerce", "FinTech", "Logistics & Supply Chain", "EdTech"];

  const filtered =
    activeFilter === "All"
      ? reviews
      : reviews.filter((r) => r.industry === activeFilter);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          minHeight: "55vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "160px 48px 80px",
          position: "relative",
          borderBottom: "1px solid var(--border-subtle)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, #1C1C24 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "800px",
            height: "300px",
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(200, 169, 126, 0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1, padding: 0, width: "100%" }}>
          <p className="label-tag" style={{ marginBottom: "24px" }}>
            Client Testimonials
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 7vw, 90px)",
              fontWeight: 300,
              lineHeight: "1.05",
              maxWidth: "700px",
            }}
          >
            Trusted by
            <br />
            <em className="text-shimmer" style={{ fontStyle: "italic" }}>
              Industry Leaders
            </em>
          </h1>
          <p
            style={{
              marginTop: "28px",
              color: "var(--text-secondary)",
              fontSize: "17px",
              maxWidth: "500px",
              lineHeight: "1.8",
              fontWeight: 300,
            }}
          >
            The measure of our work is the success of our clients. Here's what
            they have to say.
          </p>
        </div>
      </section>

      {/* Metrics */}
      <section
        style={{
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
        }}
      >
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
          }}
        >
          {metrics.map((m, i) => (
            <div
              key={i}
              style={{
                padding: "56px 40px",
                borderRight: i < 3 ? "1px solid var(--border-subtle)" : "none",
                textAlign: "center",
              }}
              className="metric-item"
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "56px",
                  fontWeight: 300,
                  color: "var(--accent-gold)",
                  lineHeight: "1",
                  marginBottom: "8px",
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  fontWeight: 500,
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter */}
      <section
        style={{
          padding: "48px 0",
          borderBottom: "1px solid var(--border-subtle)",
          position: "sticky",
          top: "73px",
          background: "rgba(7, 7, 10, 0.95)",
          backdropFilter: "blur(20px)",
          zIndex: 10,
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginRight: "8px",
              }}
            >
              Filter:
            </span>
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveFilter(ind)}
                style={{
                  background: activeFilter === ind ? "var(--accent-gold)" : "transparent",
                  border: `1px solid ${activeFilter === ind ? "var(--accent-gold)" : "var(--border-subtle)"}`,
                  color: activeFilter === ind ? "var(--bg-primary)" : "var(--text-muted)",
                  padding: "8px 16px",
                  fontSize: "11px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  transition: "all 0.2s ease",
                  fontWeight: activeFilter === ind ? 600 : 400,
                }}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "2px",
            }}
            className="reviews-grid"
          >
            {filtered.map((review) => (
              <div
                key={review.id}
                className="luxury-card"
                style={{
                  padding: "56px 48px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Top gold accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "60px",
                    height: "2px",
                    background: review.color,
                    opacity: 0.8,
                  }}
                />

                {/* Industry tag */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "32px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      border: "1px solid var(--border-subtle)",
                      padding: "4px 12px",
                    }}
                  >
                    {review.industry}
                  </span>
                  <StarRating count={review.rating} />
                </div>

                {/* Quote mark */}
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "80px",
                    lineHeight: "0.6",
                    color: review.color,
                    opacity: 0.15,
                    marginBottom: "8px",
                    userSelect: "none",
                  }}
                >
                  "
                </div>

                {/* Quote */}
                <blockquote
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "18px",
                    fontWeight: 300,
                    lineHeight: "1.7",
                    color: "var(--text-primary)",
                    fontStyle: "italic",
                    marginBottom: "32px",
                    borderLeft: `2px solid ${review.color}30`,
                    paddingLeft: "20px",
                  }}
                >
                  "{review.quote}"
                </blockquote>

                {/* Project */}
                <div
                  style={{
                    fontSize: "12px",
                    letterSpacing: "0.5px",
                    color: review.color,
                    opacity: 0.8,
                    marginBottom: "24px",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  ↳ {review.project}
                </div>

                {/* Result badge */}
                <div
                  style={{
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-subtle)",
                    padding: "12px 16px",
                    marginBottom: "32px",
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.3px",
                  }}
                >
                  <span style={{ color: "var(--accent-gold)", marginRight: "8px" }}>◈</span>
                  {review.result}
                </div>

                {/* Divider */}
                <div className="gold-line" style={{ marginBottom: "24px", opacity: 0.3 }} />

                {/* Author */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: `${review.color}20`,
                      border: `1px solid ${review.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-display)",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: review.color,
                      flexShrink: 0,
                    }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "17px",
                        fontWeight: 500,
                        color: "var(--text-primary)",
                        marginBottom: "2px",
                      }}
                    >
                      {review.name}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        letterSpacing: "0.3px",
                      }}
                    >
                      {review.role} · {review.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "80px 0",
                color: "var(--text-muted)",
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: 300,
                fontStyle: "italic",
              }}
            >
              No reviews for this filter yet.
            </div>
          )}
        </div>
      </section>

      {/* Clients ticker */}
      <section
        style={{
          padding: "60px 0",
          borderTop: "1px solid var(--border-subtle)",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
          overflow: "hidden",
        }}
      >
        <div className="container">
          <p
            className="label-tag"
            style={{ justifyContent: "center", marginBottom: "48px" }}
          >
            Companies We've Worked With
          </p>
          <div
            style={{
              display: "flex",
              gap: "48px",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {companies.map((c, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "20px",
                  fontWeight: 300,
                  color: "var(--text-muted)",
                  fontStyle: "italic",
                  letterSpacing: "0.5px",
                  transition: "color 0.2s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--accent-gold)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--text-muted)")
                }
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "100px 48px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(200, 169, 126, 0.05) 0%, transparent 70%)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <p className="label-tag" style={{ marginBottom: "24px", justifyContent: "center" }}>
            Join Our Clients
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 300,
              lineHeight: "1.15",
              marginBottom: "20px",
            }}
          >
            Your success story
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
              starts here
            </em>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "16px",
              maxWidth: "400px",
              margin: "0 auto 48px",
              lineHeight: "1.8",
              fontWeight: 300,
            }}
          >
            Let's craft something together that you'll be proud to talk about.
          </p>
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/contact" className="btn-gold">
              Start a Project
            </Link>
            <Link href="/services" className="btn-ghost">
              View Services
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .reviews-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .metric-item { border-right: none !important; border-bottom: 1px solid var(--border-subtle); }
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