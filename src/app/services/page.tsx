"use client";

import Link from "next/link";

const mobileStacks = [
  {
    name: "Flutter",
    logo: "◈",
    desc: "Google's UI toolkit for crafting natively compiled applications across mobile, web, and desktop from a single codebase.",
    tags: ["Dart", "Material 3", "Cupertino", "BLoC", "Riverpod"],
    highlight: true,
  },
  {
    name: "Jetpack Compose",
    logo: "⬡",
    desc: "Android's modern declarative UI toolkit — building fluid, performant Android experiences with Kotlin-first elegance.",
    tags: ["Kotlin", "Coroutines", "MVVM", "Hilt", "Room"],
    highlight: false,
  },
  {
    name: "Kotlin Multiplatform",
    logo: "◎",
    desc: "Share business logic across Android, iOS, and web while retaining full native UI control on every platform.",
    tags: ["KMP", "Ktor", "SQLDelight", "Compose MP", "Swift"],
    highlight: false,
  },
  {
    name: "Native iOS",
    logo: "◉",
    desc: "Pure Swift development harnessing the full Apple ecosystem — SwiftUI, UIKit, and the latest iOS frameworks.",
    tags: ["Swift", "SwiftUI", "UIKit", "CoreData", "Combine"],
    highlight: false,
  },
  {
    name: "Native Android",
    logo: "◐",
    desc: "First-class Android apps built with the latest Material Design guidelines and Jetpack suite for robustness.",
    tags: ["Kotlin", "Jetpack", "Navigation", "WorkManager", "CameraX"],
    highlight: false,
  },
];

const webStacks = [
  {
    name: "React / Next.js",
    logo: "⬟",
    desc: "The gold standard for modern web apps — server-side rendering, edge functions, and unmatched ecosystem maturity.",
    tags: ["TypeScript", "App Router", "Server Components", "Tailwind"],
    highlight: true,
  },
  {
    name: "Node.js / Express",
    logo: "⬠",
    desc: "High-performance backend services and REST/GraphQL APIs built for reliability at scale.",
    tags: ["Express", "Fastify", "GraphQL", "Prisma", "PostgreSQL"],
    highlight: false,
  },
  {
    name: "Python / FastAPI",
    logo: "◆",
    desc: "Ideal for AI-integrated backends, data pipelines, and high-throughput microservices.",
    tags: ["FastAPI", "Django", "SQLAlchemy", "Celery", "Redis"],
    highlight: false,
  },
  {
    name: "Cloud & DevOps",
    logo: "◇",
    desc: "End-to-end cloud architecture — from CI/CD pipelines to serverless deployments and container orchestration.",
    tags: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform"],
    highlight: false,
  },
];

const aiStacks = [
  {
    name: "Large Language Models",
    logo: "◈",
    desc: "Custom LLM integrations, fine-tuning, and prompt engineering for intelligent product features.",
    tags: ["GPT-4o", "Claude", "Gemini", "Llama", "RAG"],
  },
  {
    name: "ML Engineering",
    logo: "⬡",
    desc: "End-to-end ML pipelines — from data collection and model training to production deployment.",
    tags: ["PyTorch", "TensorFlow", "scikit-learn", "HuggingFace"],
  },
  {
    name: "AI Agents",
    logo: "◎",
    desc: "Autonomous agent systems that perceive, reason, and act — orchestrated with robust tool-use frameworks.",
    tags: ["LangChain", "LangGraph", "AutoGen", "CrewAI", "Custom"],
  },
];

const serviceOverview = [
  {
    id: "01",
    title: "Mobile App Development",
    tagline: "Every pixel. Every millisecond.",
    description:
      "We build mobile applications that feel native, perform flawlessly, and leave lasting impressions. Whether cross-platform or fully native, our mobile work is defined by meticulous attention to gesture, animation, and user flow.",
    features: [
      "End-to-end development from wireframe to App Store",
      "Smooth 60/120fps animations and micro-interactions",
      "Offline-first architecture with smart sync",
      "Deep platform integration (ARKit, HealthKit, Widgets, etc.)",
      "Robust CI/CD with automated testing pipelines",
    ],
  },
  {
    id: "02",
    title: "Web Application Development",
    tagline: "Architected for scale. Designed for delight.",
    description:
      "From SaaS platforms to enterprise portals, we engineer web applications that handle real-world complexity while delivering refined, accessible user experiences.",
    features: [
      "Full-stack architecture and system design",
      "Real-time features with WebSocket and SSE",
      "Authentication, authorization, and security hardening",
      "SEO optimization and Core Web Vitals excellence",
      "Scalable database design and API contracts",
    ],
  },
  {
    id: "03",
    title: "AI & Machine Learning",
    tagline: "Intelligence that transforms data into advantage.",
    description:
      "We embed AI capabilities into products that matter — from natural language interfaces and recommendation engines to computer vision and predictive analytics.",
    features: [
      "Custom LLM integration and RAG pipelines",
      "Fine-tuning and model optimization",
      "Computer vision and NLP solutions",
      "ML model deployment and monitoring",
      "AI-powered search and recommendations",
    ],
  },
  {
    id: "04",
    title: "Autonomous AI Agents",
    tagline: "Systems that work while you sleep.",
    description:
      "We architect multi-agent systems capable of autonomous reasoning, tool use, and long-horizon task execution — dramatically amplifying what your team can accomplish.",
    features: [
      "Multi-agent orchestration and coordination",
      "Custom tool and function calling systems",
      "Memory, context, and planning architectures",
      "Human-in-the-loop approval workflows",
      "Monitoring, observability, and guardrails",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          minHeight: "60vh",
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
            top: 0,
            right: 0,
            width: "50%",
            height: "100%",
            background:
              "radial-gradient(ellipse at 100% 50%, rgba(200, 169, 126, 0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1, padding: 0, width: "100%" }}>
          <p className="label-tag" style={{ marginBottom: "24px" }}>
            Our Services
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
            Capabilities That
            <br />
            <em className="text-shimmer" style={{ fontStyle: "italic" }}>
              Define the Edge
            </em>
          </h1>
          <p
            style={{
              marginTop: "28px",
              color: "var(--text-secondary)",
              fontSize: "17px",
              maxWidth: "520px",
              lineHeight: "1.8",
              fontWeight: 300,
            }}
          >
            From native mobile to intelligent AI agents, we offer a complete
            spectrum of software services — each delivered with precision and
            craft.
          </p>
        </div>
      </section>

      {/* ── SERVICE DETAILS ── */}
      {serviceOverview.map((svc, i) => (
        <section
          key={svc.id}
          className="section"
          style={{
            background: i % 2 === 0 ? "var(--bg-primary)" : "var(--bg-secondary)",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div className="container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.2fr",
                gap: "80px",
                alignItems: "start",
              }}
              className="svc-grid"
            >
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "120px",
                    fontWeight: 300,
                    color: "var(--border-subtle)",
                    lineHeight: "1",
                    display: "block",
                    marginBottom: "-20px",
                    opacity: 0.5,
                  }}
                >
                  {svc.id}
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(30px, 3.5vw, 46px)",
                    fontWeight: 400,
                    marginBottom: "12px",
                    lineHeight: "1.15",
                  }}
                >
                  {svc.title}
                </h2>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "18px",
                    fontStyle: "italic",
                    color: "var(--accent-gold)",
                    marginBottom: "28px",
                    fontWeight: 300,
                  }}
                >
                  {svc.tagline}
                </p>
                <div className="gold-line" style={{ marginBottom: "28px" }} />
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "15px",
                    lineHeight: "1.9",
                    fontWeight: 300,
                  }}
                >
                  {svc.description}
                </p>
              </div>

              <div
                style={{
                  padding: "48px",
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-card)",
                }}
              >
                <p className="label-tag" style={{ marginBottom: "32px" }}>
                  What's Included
                </p>
                {svc.features.map((f, j) => (
                  <div
                    key={j}
                    style={{
                      display: "flex",
                      gap: "16px",
                      alignItems: "flex-start",
                      paddingBottom: "20px",
                      marginBottom: "20px",
                      borderBottom:
                        j < svc.features.length - 1
                          ? "1px solid var(--border-subtle)"
                          : "none",
                    }}
                  >
                    <div
                      style={{
                        width: "20px",
                        height: "20px",
                        border: "1px solid var(--accent-gold-dim)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    >
                      <div
                        style={{
                          width: "6px",
                          height: "6px",
                          background: "var(--accent-gold)",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: "14px",
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                        fontWeight: 300,
                      }}
                    >
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── MOBILE STACKS ── */}
      <section className="section" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="container">
          <div style={{ marginBottom: "64px" }}>
            <p className="label-tag" style={{ marginBottom: "20px" }}>
              Mobile Technologies
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 4vw, 50px)",
                fontWeight: 300,
                lineHeight: "1.15",
              }}
            >
              Built for Every Platform,
              <br />
              <em style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
                Native in Every Way
              </em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2px",
            }}
            className="stack-grid"
          >
            {mobileStacks.map((s, i) => (
              <div
                key={i}
                className="luxury-card"
                style={{
                  padding: "48px 40px",
                  position: "relative",
                  overflow: "hidden",
                  gridColumn: i === 3 ? "2" : i === 4 ? "3" : "auto",
                }}
              >
                {s.highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "2px",
                      background:
                        "linear-gradient(90deg, transparent, var(--accent-gold), transparent)",
                    }}
                  />
                )}
                <div
                  style={{
                    fontSize: "32px",
                    color: "var(--accent-gold)",
                    marginBottom: "20px",
                    opacity: 0.7,
                  }}
                >
                  {s.logo}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "24px",
                    fontWeight: 400,
                    marginBottom: "12px",
                  }}
                >
                  {s.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--text-muted)",
                    lineHeight: "1.7",
                    marginBottom: "24px",
                    fontWeight: 300,
                  }}
                >
                  {s.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "10px",
                        letterSpacing: "1px",
                        padding: "4px 10px",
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

      {/* ── WEB STACKS ── */}
      <section
        className="section"
        style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--border-subtle)" }}
      >
        <div className="container">
          <div style={{ marginBottom: "64px" }}>
            <p className="label-tag" style={{ marginBottom: "20px" }}>
              Web Technologies
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 4vw, 50px)",
                fontWeight: 300,
                lineHeight: "1.15",
              }}
            >
              Modern Web, Engineered
              <br />
              <em style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
                for Performance
              </em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "2px",
            }}
            className="web-grid"
          >
            {webStacks.map((s, i) => (
              <div
                key={i}
                className="luxury-card"
                style={{ padding: "48px 40px", position: "relative" }}
              >
                {s.highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "2px",
                      background:
                        "linear-gradient(90deg, transparent, var(--accent-gold), transparent)",
                    }}
                  />
                )}
                <div
                  style={{
                    fontSize: "28px",
                    color: "var(--accent-gold)",
                    marginBottom: "20px",
                    opacity: 0.7,
                  }}
                >
                  {s.logo}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "26px",
                    fontWeight: 400,
                    marginBottom: "12px",
                  }}
                >
                  {s.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--text-muted)",
                    lineHeight: "1.7",
                    marginBottom: "24px",
                    fontWeight: 300,
                  }}
                >
                  {s.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "10px",
                        letterSpacing: "1px",
                        padding: "4px 10px",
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

      {/* ── AI STACKS ── */}
      <section className="section" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="container">
          <div style={{ marginBottom: "64px" }}>
            <p className="label-tag" style={{ marginBottom: "20px" }}>
              AI & Intelligence
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 4vw, 50px)",
                fontWeight: 300,
                lineHeight: "1.15",
              }}
            >
              Intelligence at the
              <br />
              <em style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
                Core of Everything
              </em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2px",
            }}
            className="ai-grid"
          >
            {aiStacks.map((s, i) => (
              <div
                key={i}
                className="luxury-card"
                style={{ padding: "48px 40px" }}
              >
                <div
                  style={{
                    fontSize: "28px",
                    color: "var(--accent-gold)",
                    marginBottom: "20px",
                    opacity: 0.7,
                  }}
                >
                  {s.logo}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "24px",
                    fontWeight: 400,
                    marginBottom: "12px",
                  }}
                >
                  {s.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--text-muted)",
                    lineHeight: "1.7",
                    marginBottom: "24px",
                    fontWeight: 300,
                  }}
                >
                  {s.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "10px",
                        letterSpacing: "1px",
                        padding: "4px 10px",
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

      {/* CTA */}
      <section
        style={{
          padding: "100px 48px",
          textAlign: "center",
          background: "var(--bg-secondary)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(200, 169, 126, 0.05) 0%, transparent 70%)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 300,
              lineHeight: "1.15",
              marginBottom: "20px",
            }}
          >
            Have a project in mind?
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
            Let's find the right solution together. Reach out and we'll respond
            within 24 hours.
          </p>
          <Link href="/contact" className="btn-gold">
            Get in Touch
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .svc-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .stack-grid { grid-template-columns: 1fr 1fr !important; }
          .ai-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .stack-grid { grid-template-columns: 1fr !important; }
          .web-grid { grid-template-columns: 1fr !important; }
          .ai-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}