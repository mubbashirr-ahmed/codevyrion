import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Codevyrion",
  description: "Terms and conditions governing use of Codevyrion's website and services.",
};

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    content: `By accessing or using the Codevyrion website at codevyrion.com (the "Site") and any services offered by Codevyrion ("we", "us", "our"), you ("Client", "you") agree to be bound by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, you must not use our Site or services.

These Terms constitute a legally binding agreement between you and Codevyrion. We may update these Terms at any time, and continued use of our Site or services after changes are posted constitutes acceptance of the updated Terms. The "Last updated" date at the top reflects when these Terms were last revised.`,
  },
  {
    id: "services",
    title: "2. Services",
    content: `Codevyrion is a software engineering company providing services including, but not limited to:

• Mobile application development (iOS, Android, cross-platform)
• Web application and website development
• Artificial intelligence and machine learning integration
• Autonomous AI agent development
• UI/UX design and digital branding
• Technology consultation and audits

**Engagement of Services**
All service engagements require a separate written agreement, proposal, or Statement of Work (SOW) signed by both parties. These Terms apply to your general use of our Site and as a foundation for any project-specific agreements. In the event of conflict between these Terms and a specific project agreement, the project agreement shall prevail.

**No Guarantee of Availability**
We reserve the right to modify, suspend, or discontinue any portion of our services at any time without prior notice.`,
  },
  {
    id: "intellectual-property",
    title: "3. Intellectual Property",
    content: `**Website Content**
All content on this Site — including text, graphics, logos, images, and software — is the property of Codevyrion and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our prior written consent.

**Client Deliverables**
Upon full payment of all agreed fees, Codevyrion assigns to the Client all intellectual property rights in the custom deliverables created specifically for that Client under the applicable project agreement, except as otherwise stated in that agreement.

**Pre-existing IP and Tools**
Codevyrion retains all rights to pre-existing intellectual property, proprietary tools, frameworks, methodologies, and know-how used in the delivery of services. Nothing in these Terms or any project agreement grants the Client rights to such pre-existing IP.

**Third-Party Components**
Our deliverables may incorporate open-source software, third-party libraries, or licensed components. Such components remain subject to their respective licences, which will be disclosed to the Client.`,
  },
  {
    id: "payment",
    title: "4. Payment Terms",
    content: `Specific payment terms are defined in each project agreement or Statement of Work. General payment conditions are as follows:

**Invoicing:** Invoices are issued in accordance with agreed milestone schedules or monthly for retainer engagements.

**Payment Due:** Invoices are due within 14 days of issuance unless otherwise agreed in writing.

**Late Payment:** Invoices unpaid after the due date may incur interest at a rate of 1.5% per month (or the maximum rate permitted by law, whichever is lower).

**Suspension:** We reserve the right to suspend work on any project if payment is overdue by more than 14 days, without liability to the Client.

**Taxes:** All fees are exclusive of applicable taxes (including VAT/GST) unless expressly stated otherwise. The Client is responsible for all applicable taxes in their jurisdiction.

**Refunds:** Due to the nature of bespoke software development, payments made for work completed are generally non-refundable. Specific refund provisions may be set out in individual project agreements.`,
  },
  {
    id: "confidentiality",
    title: "5. Confidentiality",
    content: `Both parties acknowledge that in connection with services, each may disclose Confidential Information to the other. "Confidential Information" means any non-public information designated as confidential or that reasonably should be understood to be confidential given the nature of the information.

Each party agrees to:

• Hold the other party's Confidential Information in strict confidence
• Not disclose it to third parties without prior written consent
• Use it solely for the purpose of fulfilling obligations under the relevant project agreement
• Apply at least the same degree of protection as it applies to its own confidential information (and no less than reasonable care)

Confidentiality obligations do not apply to information that is or becomes publicly known through no breach of these Terms, was known prior to disclosure, is independently developed, or is required to be disclosed by law.

Upon written request, each party will promptly destroy or return the other's Confidential Information.`,
  },
  {
    id: "warranties",
    title: "6. Warranties & Representations",
    content: `**By Codevyrion**
We represent and warrant that:
(a) We have the legal authority to enter into agreements and perform services;
(b) Services will be performed in a professional and workmanlike manner, consistent with industry standards;
(c) To the best of our knowledge, deliverables will not infringe the intellectual property rights of any third party.

**By the Client**
You represent and warrant that:
(a) You have the authority to enter into agreements with Codevyrion;
(b) All information, materials, and assets you provide to us are accurate and do not infringe any third-party rights;
(c) You will use our deliverables in accordance with applicable laws and regulations.

**Disclaimer**
THE SITE AND ITS CONTENT ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTY OF ANY KIND. TO THE FULLEST EXTENT PERMITTED BY LAW, CODEVYRION DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.`,
  },
  {
    id: "limitation",
    title: "7. Limitation of Liability",
    content: `TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL CODEVYRION, ITS DIRECTORS, EMPLOYEES, PARTNERS, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, GOODWILL, OR OTHER INTANGIBLE LOSSES, ARISING OUT OF OR IN CONNECTION WITH THESE TERMS OR YOUR USE OF OUR SERVICES.

Our aggregate liability to you for any claim arising out of or related to these Terms or our services shall not exceed the total fees paid by you to Codevyrion in the three (3) months preceding the event giving rise to the claim.

Some jurisdictions do not allow exclusion of certain warranties or limitation of liability, so some of the above limitations may not apply to you.`,
  },
  {
    id: "indemnification",
    title: "8. Indemnification",
    content: `You agree to indemnify, defend, and hold harmless Codevyrion and its officers, directors, employees, agents, and successors from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable legal fees) arising out of or relating to:

• Your violation of these Terms
• Your use of our Site or services in a manner not authorised by these Terms
• Any content or materials you provide to us that infringe a third party's intellectual property or other rights
• Your violation of any applicable law or regulation`,
  },
  {
    id: "termination",
    title: "9. Termination",
    content: `**By You:** You may cease using our Site at any time. Termination of a project engagement is subject to the terms of the applicable project agreement.

**By Codevyrion:** We may terminate or suspend your access to our Site and services immediately, without prior notice or liability, for any reason, including if you breach these Terms.

**Effect of Termination:** Upon termination, all provisions of these Terms that by their nature should survive termination shall survive, including intellectual property provisions, warranty disclaimers, indemnification obligations, and limitations of liability.

**Project Termination:** Either party may terminate a project engagement with written notice in accordance with the provisions of the applicable project agreement. Upon termination, you agree to pay for all work completed to the date of termination.`,
  },
  {
    id: "governing-law",
    title: "10. Governing Law & Disputes",
    content: `These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Codevyrion is incorporated, without regard to its conflict of law provisions.

**Dispute Resolution:** Before initiating any formal dispute, both parties agree to attempt to resolve the matter in good faith through informal negotiation for at least 30 days.

**Arbitration:** If informal resolution fails, disputes shall be resolved through binding arbitration in accordance with the rules of a recognised arbitration body in Codevyrion's jurisdiction. Each party shall bear its own costs unless otherwise awarded by the arbitrator.

**Class Action Waiver:** You agree that any dispute resolution proceedings will be conducted on an individual basis and not in a class or representative action.`,
  },
  {
    id: "general",
    title: "11. General Provisions",
    content: `**Entire Agreement:** These Terms, together with any applicable project agreement, constitute the entire agreement between you and Codevyrion regarding their subject matter, and supersede all prior agreements and understandings.

**Severability:** If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary, and the remaining provisions will continue in full force and effect.

**Waiver:** Our failure to enforce any right or provision of these Terms shall not be considered a waiver of those rights.

**Assignment:** You may not assign or transfer your rights or obligations under these Terms without our prior written consent. Codevyrion may assign its rights under these Terms without restriction.

**Force Majeure:** Neither party shall be liable for delays or failures in performance resulting from circumstances beyond that party's reasonable control, including acts of God, pandemics, war, civil unrest, or governmental restrictions.

**No Partnership:** Nothing in these Terms creates a partnership, joint venture, agency, franchise, or employment relationship between you and Codevyrion.`,
  },
  {
    id: "contact",
    title: "12. Contact",
    content: `For questions, legal notices, or concerns about these Terms of Service, please contact:

**Codevyrion**
Email: hello@codevyrion.com
Website: codevyrion.com

We aim to respond to all legal enquiries within 5 business days.`,
  },
];

export default function TermsPage() {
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
            Terms of Service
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
            Please read these Terms carefully before using our website or engaging Codevyrion for any services. By using our Site, you agree to be bound by these Terms.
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

              {/* Actions */}
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "40px" }}>
                <Link
                  href="/"
                  className="btn-ghost"
                  style={{ display: "inline-flex", fontSize: "11px" }}
                >
                  ← Back to Home
                </Link>
                <Link
                  href="/privacy"
                  className="btn-ghost"
                  style={{ display: "inline-flex", fontSize: "11px" }}
                >
                  Privacy Policy →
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