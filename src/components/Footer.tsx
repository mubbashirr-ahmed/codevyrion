"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--bg-primary)",
        borderTop: "1px solid var(--border-subtle)",
        padding: "80px 0 40px",
      }}
    >
      <div className="container">
        {/* Top */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
            gap: "60px",
            marginBottom: "80px",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  border: "1px solid #C8A97E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: "rotate(45deg)",
                  flexShrink: 0,
                }}
              >
                <div style={{ width: "8px", height: "8px", background: "#C8A97E" }} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "20px",
                  fontWeight: 500,
                  color: "var(--text-primary)",
                }}
              >
                Codevyrion
              </span>
            </div>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "14px",
                lineHeight: "1.8",
                maxWidth: "280px",
              }}
            >
              Crafting premium digital experiences through elegant engineering and intelligent design.
            </p>
            <div style={{ display: "flex", gap: "16px", marginTop: "28px" }}>
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/company/codevyrion/" },
                { label: "X", href: "https://x.com/codevyrion" },
                { label: "GitHub", href: "https://www.github.com/codevyrion" },
                { label: "Dribbble", href: "https://dribbble.com/codevyrion" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "11px",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--accent-gold)")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="label-tag" style={{ marginBottom: "24px" }}>
              Navigation
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/reviews", label: "Clients" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "14px",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text-primary)")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="label-tag" style={{ marginBottom: "24px" }}>
              Services
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {["Mobile Development", "Web Applications", "AI & ML", "Intelligent Agents", "UI/UX Design"].map(
                (s) => (
                  <span
                    key={s}
                    style={{ color: "var(--text-muted)", fontSize: "14px" }}
                  >
                    {s}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="label-tag" style={{ marginBottom: "24px" }}>
              Contact
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <a
                href="mailto:hello@codevyrion.com"
                style={{
                  color: "var(--text-muted)",
                  fontSize: "14px",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--accent-gold)")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
              >
                hello@codevyrion.com
              </a>
              <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                Available worldwide
              </span>
              <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                Mon–Fri, 9AM–6PM GMT
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-line" style={{ marginBottom: "32px" }} />

        {/* Bottom */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <span
            style={{
              color: "var(--text-muted)",
              fontSize: "13px",
              fontFamily: "var(--font-body)",
            }}
          >
            © {year} Codevyrion. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "32px" }}>
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
            ].map((t) => (
              <Link
                key={t.label}
                href={t.href}
                style={{
                  color: "var(--text-muted)",
                  fontSize: "12px",
                  letterSpacing: "0.5px",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text-secondary)")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
              >
                {t.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 48px !important;
          }
        }
        @media (max-width: 560px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </footer>
  );
}