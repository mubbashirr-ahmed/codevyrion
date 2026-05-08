import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Codevyrion",
  description: "How Codevyrion collects, uses, and protects your personal information.",
};

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: `Codevyrion ("we", "our", or "us") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website codevyrion.com and engage with our services.

Please read this policy carefully. If you disagree with its terms, please discontinue use of our site. We reserve the right to make changes to this policy at any time, and we will notify you of material changes by updating the "Last updated" date at the top of this page.`,
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    content: `We collect information you provide directly to us, including:

**Contact and Inquiry Information**
When you fill out our contact form, we collect your name, email address, company name, the service you're enquiring about, estimated project budget, and the message you send us. This information is used solely to respond to your enquiry.

**Communication Data**
If you correspond with us via email or other channels, we retain records of that correspondence, including any personal information you choose to share.

**Usage Data (Automatically Collected)**
When you visit our website, our servers may automatically record standard log data including your IP address, browser type and version, the pages you visit, time spent on pages, referring URLs, and other diagnostic data. This information helps us understand how our website is used and improve the user experience.

**Cookies and Tracking Technologies**
We may use cookies, web beacons, and similar tracking technologies to enhance your browsing experience. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.`,
  },
  {
    id: "use-of-information",
    title: "3. How We Use Your Information",
    content: `We use the information we collect to:

• Respond to your enquiries, project briefs, and communications
• Provide, operate, and maintain our website and services
• Send you relevant updates about your project, if applicable
• Monitor and analyse usage patterns to improve our website
• Detect, prevent, and address technical issues or fraudulent activity
• Comply with legal obligations and enforce our terms
• Send periodic emails (only with your explicit consent) about relevant updates, company news, or promotions

We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.`,
  },
  {
    id: "legal-basis",
    title: "4. Legal Basis for Processing (GDPR)",
    content: `For visitors from the European Economic Area (EEA), we process your personal data under the following legal bases:

**Contractual Necessity:** Processing necessary to enter into or perform a contract with you (e.g., responding to your service enquiry).

**Legitimate Interests:** Processing necessary for our legitimate business interests, such as improving our services, website security, and analytics, where those interests are not overridden by your rights.

**Consent:** Where you have explicitly consented to receiving marketing communications or the use of non-essential cookies.

**Legal Obligation:** Where processing is necessary to comply with a legal obligation to which Codevyrion is subject.`,
  },
  {
    id: "data-sharing",
    title: "5. Data Sharing & Third Parties",
    content: `We may share your information with trusted third-party service providers who assist us in operating our website and delivering our services. These providers are contractually obligated to keep your information confidential and use it only for the purposes for which we disclose it.

**Service Providers we may use include:**
• Email delivery services (to send and receive messages)
• Analytics platforms (e.g., Vercel Analytics, Google Analytics)
• Cloud hosting and infrastructure providers

We may also disclose your information if required by law, court order, or governmental authority, or if we believe disclosure is necessary to protect our rights, your safety, or the safety of others.

In the event of a merger, acquisition, or sale of all or a portion of our assets, your personal data may be transferred as part of that transaction.`,
  },
  {
    id: "data-retention",
    title: "6. Data Retention",
    content: `We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, including satisfying any legal, accounting, or reporting requirements.

Enquiry and contact data is typically retained for up to 3 years, or longer if it relates to an active client relationship. You may request deletion of your data at any time by contacting us at hello@codevyrion.com.

Website usage logs are retained for a maximum of 12 months.`,
  },
  {
    id: "your-rights",
    title: "7. Your Rights",
    content: `Depending on your location, you may have the following rights regarding your personal data:

**Right of Access:** You may request a copy of the personal data we hold about you.

**Right to Rectification:** You may request correction of inaccurate or incomplete data.

**Right to Erasure:** You may request deletion of your personal data ("right to be forgotten"), subject to certain exceptions.

**Right to Restriction:** You may request that we restrict processing of your data in certain circumstances.

**Right to Data Portability:** You may request your data in a structured, machine-readable format.

**Right to Object:** You may object to our processing of your data based on legitimate interests, including for direct marketing.

**Right to Withdraw Consent:** Where processing is based on consent, you may withdraw consent at any time.

To exercise any of these rights, contact us at hello@codevyrion.com. We will respond within 30 days.`,
  },
  {
    id: "security",
    title: "8. Data Security",
    content: `We implement appropriate technical and organisational security measures to protect your personal information against accidental or unlawful destruction, loss, alteration, unauthorised disclosure, or access.

These measures include encrypted data transmission (HTTPS/TLS), access controls limiting who can access personal data, regular security reviews, and secure server infrastructure hosted with reputable cloud providers.

However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee absolute security.`,
  },
  {
    id: "international",
    title: "9. International Data Transfers",
    content: `Codevyrion operates globally and may transfer your data to countries outside your country of residence, including countries that may not provide the same level of data protection as your home country.

Where we transfer personal data from the EEA, UK, or Switzerland to other countries, we ensure appropriate safeguards are in place, such as Standard Contractual Clauses (SCCs) approved by the European Commission, or we rely on adequacy decisions.`,
  },
  {
    id: "children",
    title: "10. Children's Privacy",
    content: `Our website and services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected personal data from a child under 16, we will take steps to delete such information as promptly as possible.

If you are a parent or guardian and believe your child has provided us with personal information, please contact us at hello@codevyrion.com.`,
  },
  {
    id: "cookies",
    title: "11. Cookie Policy",
    content: `Our website uses cookies to enhance your experience. Cookies are small text files stored on your device when you visit a website.

**Essential Cookies:** Required for the website to function properly. These cannot be disabled.

**Analytics Cookies:** Help us understand how visitors interact with our website. We use this data in aggregated, anonymised form. You may opt out via your browser settings or cookie consent preferences.

**Functional Cookies:** Remember your preferences to personalise your experience.

You can control and manage cookies through your browser settings. Note that disabling certain cookies may affect the functionality of our website.`,
  },
  {
    id: "contact",
    title: "12. Contact Us",
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:

**Codevyrion**
Email: hello@codevyrion.com
Website: codevyrion.com

We are committed to resolving any privacy concerns promptly and transparently.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          padding: "160px 48px 80px",
          borderBottom: "1px solid var(--border-subtle)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(circle, #1C1C24 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.35,
            pointerEvents: "none",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <p className="label-tag" style={{ marginBottom: "20px" }}>Legal</p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(40px, 6vw, 72px)",
              fontWeight: 300,
              lineHeight: "1.1",
              marginBottom: "20px",
            }}
          >
            Privacy Policy
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", letterSpacing: "0.5px" }}>
            Last updated: May 2026
          </p>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "16px",
              maxWidth: "560px",
              lineHeight: "1.8",
              marginTop: "20px",
              fontWeight: 300,
            }}
          >
            Your privacy is important to us. This policy explains how Codevyrion collects, uses, and protects your personal information.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "240px 1fr",
              gap: "80px",
              alignItems: "start",
            }}
            className="legal-grid"
          >
            {/* Sticky TOC */}
            <nav
              style={{
                position: "sticky",
                top: "100px",
                padding: "32px",
                border: "1px solid var(--border-subtle)",
                background: "var(--bg-card)",
              }}
              className="legal-toc"
            >
              <p
                style={{
                  fontSize: "10px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "20px",
                }}
              >
                Contents
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="toc-link"
                  >
                    {s.title}
                  </a>
                ))}
              </div>
            </nav>

            {/* Sections */}
            <div style={{ maxWidth: "720px" }}>
              {sections.map((s, i) => (
                <div
                  key={s.id}
                  id={s.id}
                  style={{
                    paddingBottom: "56px",
                    marginBottom: "56px",
                    borderBottom: i < sections.length - 1 ? "1px solid var(--border-subtle)" : "none",
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "26px",
                      fontWeight: 400,
                      marginBottom: "20px",
                      color: "var(--text-primary)",
                    }}
                  >
                    {s.title}
                  </h2>
                  <div
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "15px",
                      lineHeight: "1.9",
                      fontWeight: 300,
                    }}
                  >
                    {s.content.split("\n\n").map((para, j) => {
                      if (para.startsWith("**") && para.endsWith("**")) {
                        return (
                          <p key={j} style={{ fontWeight: 500, color: "var(--text-primary)", marginBottom: "8px" }}>
                            {para.replace(/\*\*/g, "")}
                          </p>
                        );
                      }
                      if (para.includes("\n•")) {
                        const [intro, ...items] = para.split("\n");
                        return (
                          <div key={j} style={{ marginBottom: "16px" }}>
                            {intro && <p style={{ marginBottom: "12px" }}>{intro}</p>}
                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                              {items.map((item, k) => (
                                <li key={k} style={{ display: "flex", gap: "12px", marginBottom: "8px" }}>
                                  <span style={{ color: "var(--accent-gold)", flexShrink: 0, marginTop: "2px" }}>◈</span>
                                  <span>{item.replace("• ", "")}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      }
                      // Bold inline **text**
                      const parts = para.split(/(\*\*[^*]+\*\*)/g);
                      return (
                        <p key={j} style={{ marginBottom: "16px" }}>
                          {parts.map((part, k) =>
                            part.startsWith("**") && part.endsWith("**") ? (
                              <strong key={k} style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                                {part.replace(/\*\*/g, "")}
                              </strong>
                            ) : (
                              <span key={k}>{part}</span>
                            )
                          )}
                        </p>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Back link */}
              <div style={{ marginTop: "40px" }}>
                <Link
                  href="/"
                  className="btn-ghost"
                  style={{ display: "inline-flex", fontSize: "11px" }}
                >
                  ← Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .toc-link {
          font-size: 13px;
          color: var(--text-muted);
          text-decoration: none;
          line-height: 1.4;
          transition: color 0.2s ease;
        }
        .toc-link:hover { color: var(--accent-gold); }
        @media (max-width: 900px) {
          .legal-grid { grid-template-columns: 1fr !important; }
          .legal-toc { display: none; }
        }
      `}</style>
    </>
  );
}