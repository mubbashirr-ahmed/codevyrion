"use client";

import { useState } from "react";

const contactInfo = [
  {
    label: "Email",
    value: "hello@codevyrion.com",
    sub: "We respond within 24 hours",
    icon: "◈",
  },
  {
    label: "Availability",
    value: "Global · Remote",
    sub: "Mon–Fri, 9AM–6PM GMT",
    icon: "◎",
  },
  {
    label: "Projects",
    value: "Open for Partnerships",
    sub: "New projects starting monthly",
    icon: "◆",
  },
];

const services = [
  "Mobile App Development",
  "Web Application Development",
  "AI & Machine Learning",
  "Autonomous AI Agents",
  "Website & Landing Page",
  "UI/UX Design",
  "Consultation & Audit",
  "Other",
];

const budgets = [
  "Under $10K",
  "$10K – $30K",
  "$30K – $75K",
  "$75K – $150K",
  "$150K+",
  "Let's discuss",
];

type FormState = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", company: "", service: "", budget: "", message: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  const inputStyle = (name: string) => ({
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: `1px solid ${focused === name ? "var(--accent-gold)" : "var(--border-subtle)"}`,
    color: "var(--text-primary)",
    fontFamily: "var(--font-body)",
    fontSize: "16px",
    fontWeight: 300,
    padding: "16px 0",
    outline: "none",
    transition: "border-color 0.3s ease",
    display: "block",
  });

  const labelStyle = {
    fontSize: "11px",
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    color: "var(--text-muted)",
    display: "block",
    marginBottom: "4px",
  };

  return (
    <>
      {/* Hero */}
      <section
        style={{
          minHeight: "50vh",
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
            left: 0,
            width: "50%",
            height: "100%",
            background:
              "radial-gradient(ellipse at 0% 50%, rgba(200, 169, 126, 0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1, padding: 0, width: "100%" }}>
          <p className="label-tag" style={{ marginBottom: "24px" }}>
            Let's Connect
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
            Start Your
            <br />
            <em className="text-shimmer" style={{ fontStyle: "italic" }}>
              Next Chapter
            </em>
          </h1>
          <p
            style={{
              marginTop: "28px",
              color: "var(--text-secondary)",
              fontSize: "17px",
              maxWidth: "480px",
              lineHeight: "1.8",
              fontWeight: 300,
            }}
          >
            Tell us about your project and we'll get back to you within 24
            hours with a thoughtful, personalized response.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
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
            gridTemplateColumns: "repeat(3, 1fr)",
          }}
        >
          {contactInfo.map((c, i) => (
            <div
              key={i}
              style={{
                padding: "48px 40px",
                borderRight: i < 2 ? "1px solid var(--border-subtle)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
              className="contact-info-item"
            >
              <span style={{ fontSize: "20px", color: "var(--accent-gold)", opacity: 0.7 }}>
                {c.icon}
              </span>
              <span
                style={{
                  fontSize: "10px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                }}
              >
                {c.label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: 400,
                  color: "var(--text-primary)",
                  lineHeight: "1.2",
                }}
              >
                {c.value}
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "var(--text-muted)",
                  fontWeight: 300,
                }}
              >
                {c.sub}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Main form section */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.4fr",
              gap: "100px",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            {/* Left — Info */}
            <div>
              <p className="label-tag" style={{ marginBottom: "28px" }}>
                Why Codevyrion
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(30px, 3vw, 44px)",
                  fontWeight: 300,
                  lineHeight: "1.2",
                  marginBottom: "32px",
                }}
              >
                Building trust through
                <br />
                <em style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
                  radical transparency
                </em>
              </h2>

              <div className="gold-line" style={{ marginBottom: "32px" }} />

              {[
                {
                  title: "No Surprises",
                  desc: "Fixed or milestone-based pricing with detailed scopes. What we quote is what you pay.",
                },
                {
                  title: "Dedicated Team",
                  desc: "You work directly with senior engineers — not account managers or juniors.",
                },
                {
                  title: "Weekly Cadence",
                  desc: "Structured weekly check-ins with demos, progress reports, and open feedback channels.",
                },
                {
                  title: "Post-Launch Support",
                  desc: "Three months of complimentary support after every project delivery.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    paddingBottom: "24px",
                    marginBottom: "24px",
                    borderBottom: i < 3 ? "1px solid var(--border-subtle)" : "none",
                  }}
                >
                  <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: "6px",
                        height: "6px",
                        background: "var(--accent-gold)",
                        flexShrink: 0,
                        marginTop: "8px",
                      }}
                    />
                    <div>
                      <h4
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "18px",
                          fontWeight: 400,
                          marginBottom: "6px",
                        }}
                      >
                        {item.title}
                      </h4>
                      <p
                        style={{
                          fontSize: "14px",
                          color: "var(--text-muted)",
                          lineHeight: "1.7",
                          fontWeight: 300,
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Availability indicator */}
              <div
                style={{
                  marginTop: "40px",
                  padding: "24px 28px",
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-card)",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      background: "#4CAF50",
                      borderRadius: "50%",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: "-4px",
                      border: "1px solid #4CAF5040",
                      borderRadius: "50%",
                      animation: "floatSlow 2s ease-in-out infinite",
                    }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--text-primary)",
                      marginBottom: "2px",
                    }}
                  >
                    Currently accepting new projects
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "var(--text-muted)",
                    }}
                  >
                    Next project slots available from June 2026
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div>
              {status === "success" ? (
                <div
                  style={{
                    padding: "80px 64px",
                    border: "1px solid var(--border-gold)",
                    background: "var(--bg-card)",
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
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
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "64px",
                      color: "var(--accent-gold)",
                      opacity: 0.3,
                      marginBottom: "24px",
                    }}
                  >
                    ◈
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "36px",
                      fontWeight: 300,
                      marginBottom: "16px",
                    }}
                  >
                    Message Sent
                  </h3>
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "15px",
                      lineHeight: "1.8",
                      maxWidth: "340px",
                      margin: "0 auto 32px",
                      fontWeight: 300,
                    }}
                  >
                    Thank you for reaching out. We've received your brief and will respond within 24 hours. Check your inbox for a confirmation email.
                  </p>
                  <div
                    style={{
                      width: "48px",
                      height: "1px",
                      background: "var(--accent-gold)",
                      margin: "0 auto 32px",
                    }}
                  />
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-ghost"
                    style={{ fontSize: "11px" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{
                    padding: "56px 64px",
                    border: "1px solid var(--border-subtle)",
                    background: "var(--bg-card)",
                    position: "relative",
                  }}
                  className="contact-form"
                >
                  {/* Top gold accent */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "1px",
                      background:
                        "linear-gradient(90deg, transparent, var(--accent-gold-dim), transparent)",
                    }}
                  />

                  <p className="label-tag" style={{ marginBottom: "40px" }}>
                    Project Brief
                  </p>

                  {/* Name + Company */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "32px",
                      marginBottom: "40px",
                    }}
                    className="form-row"
                  >
                    <div>
                      <label style={labelStyle}>Your Name *</label>
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="John Smith"
                        value={form.name}
                        onChange={handleChange}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("name")}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Company</label>
                      <input
                        name="company"
                        type="text"
                        placeholder="Acme Inc."
                        value={form.company}
                        onChange={handleChange}
                        onFocus={() => setFocused("company")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("company")}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div style={{ marginBottom: "40px" }}>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("email")}
                    />
                  </div>

                  {/* Service */}
                  <div style={{ marginBottom: "40px" }}>
                    <label style={labelStyle}>Service Needed</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      onFocus={() => setFocused("service")}
                      onBlur={() => setFocused(null)}
                      style={{
                        ...inputStyle("service"),
                        cursor: "pointer",
                        appearance: "none" as const,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239A9490' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 8px center",
                        paddingRight: "32px",
                      }}
                    >
                      <option value="" style={{ background: "var(--bg-card)" }}>
                        Select a service...
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s} style={{ background: "#111116", color: "var(--text-primary)" }}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget */}
                  <div style={{ marginBottom: "40px" }}>
                    <label style={labelStyle}>Estimated Budget</label>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        paddingTop: "8px",
                      }}
                    >
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              budget: prev.budget === b ? "" : b,
                            }))
                          }
                          style={{
                            background:
                              form.budget === b ? "var(--accent-gold)" : "transparent",
                            border: `1px solid ${form.budget === b ? "var(--accent-gold)" : "var(--border-subtle)"}`,
                            color:
                              form.budget === b ? "var(--bg-primary)" : "var(--text-muted)",
                            padding: "8px 14px",
                            fontSize: "12px",
                            cursor: "pointer",
                            fontFamily: "var(--font-body)",
                            transition: "all 0.2s ease",
                            letterSpacing: "0.3px",
                          }}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div style={{ marginBottom: "48px" }}>
                    <label style={labelStyle}>Tell Us About Your Project *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Describe your project goals, timeline, and any specific requirements..."
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                      style={{
                        ...inputStyle("message"),
                        resize: "none",
                        paddingTop: "16px",
                        lineHeight: "1.7",
                      }}
                    />
                  </div>

                  {/* Error message */}
                  {status === "error" && (
                    <div
                      style={{
                        marginBottom: "20px",
                        padding: "14px 16px",
                        border: "1px solid #C0392B40",
                        background: "#C0392B10",
                        color: "#E57373",
                        fontSize: "13px",
                        lineHeight: "1.6",
                      }}
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-gold"
                    disabled={status === "sending"}
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      opacity: status === "sending" ? 0.7 : 1,
                      cursor: status === "sending" ? "wait" : "pointer",
                    }}
                  >
                    {status === "sending" ? "Sending…" : "Send Project Brief"}
                  </button>

                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--text-muted)",
                      textAlign: "center",
                      marginTop: "20px",
                      fontWeight: 300,
                    }}
                  >
                    We respect your privacy. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="section"
        style={{
          background: "var(--bg-secondary)",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p className="label-tag" style={{ marginBottom: "20px", justifyContent: "center" }}>
              Common Questions
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(30px, 4vw, 48px)",
                fontWeight: 300,
              }}
            >
              Frequently Asked
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "2px",
              maxWidth: "1000px",
              margin: "0 auto",
            }}
            className="faq-grid"
          >
            {[
              {
                q: "How long does a typical project take?",
                a: "It depends on scope — a focused MVP takes 8–12 weeks, a full-scale platform 16–24 weeks. We always provide a detailed timeline in the proposal phase.",
              },
              {
                q: "Do you work with early-stage startups?",
                a: "Yes. We've helped many startups go from zero to funded product. We offer phased approaches that fit early-stage budgets without compromising quality.",
              },
              {
                q: "How do you handle IP and NDAs?",
                a: "All IP is fully transferred to you upon project completion. We sign NDAs as standard practice before any discovery conversation.",
              },
              {
                q: "What does your development process look like?",
                a: "We follow a structured four-phase process: Discovery → Architecture → Execution → Launch. Weekly demos and open communication throughout.",
              },
              {
                q: "Can you take over an existing project?",
                a: "Absolutely. We regularly perform technical audits and take over legacy codebases. We'll give you an honest assessment before committing.",
              },
              {
                q: "What's included in post-launch support?",
                a: "Three months of complimentary support covering bug fixes, performance monitoring, and minor enhancements. Extended retainers available.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="luxury-card"
                style={{ padding: "40px" }}
              >
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "20px",
                    fontWeight: 400,
                    marginBottom: "16px",
                    lineHeight: "1.3",
                  }}
                >
                  {faq.q}
                </h4>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    lineHeight: "1.8",
                    fontWeight: 300,
                  }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
          .faq-grid { grid-template-columns: 1fr !important; }
          .contact-info-item { border-right: none !important; border-bottom: 1px solid var(--border-subtle); }
        }
        @media (max-width: 640px) {
          .contact-form { padding: 40px 28px !important; }
          .form-row { grid-template-columns: 1fr !important; }
          [style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}