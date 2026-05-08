import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, service, budget, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Build transporter from env vars
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_EMAIL || "hello@codevyrion.com";

    if (!smtpHost || !smtpUser || !smtpPass) {
      // Log to console if SMTP not configured (dev fallback)
      console.log("📧 [Contact Form Submission — SMTP not configured]");
      console.log("From:", name, `<${email}>`);
      console.log("Company:", company || "N/A");
      console.log("Service:", service || "N/A");
      console.log("Budget:", budget || "N/A");
      console.log("Message:", message);
      return NextResponse.json(
        { success: true, dev: true, message: "Message logged (SMTP not configured)." },
        { status: 200 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Email to Codevyrion team
    const internalHtml = `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #07070A; color: #EDE8DF; padding: 40px; border: 1px solid #1C1C22;">
        <div style="border-bottom: 1px solid #C8A97E30; padding-bottom: 24px; margin-bottom: 32px;">
          <h1 style="font-size: 28px; font-weight: 300; color: #C8A97E; margin: 0 0 4px;">New Project Inquiry</h1>
          <p style="color: #55524E; font-size: 13px; margin: 0; letter-spacing: 1px; text-transform: uppercase;">via Codevyrion Website</p>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; color: #9A9490; font-size: 12px; letter-spacing: 1px; text-transform: uppercase; width: 130px;">Name</td><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; font-size: 15px;">${name}</td></tr>
          <tr><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; color: #9A9490; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Email</td><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; font-size: 15px;"><a href="mailto:${email}" style="color: #C8A97E;">${email}</a></td></tr>
          <tr><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; color: #9A9490; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Company</td><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; font-size: 15px;">${company || "—"}</td></tr>
          <tr><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; color: #9A9490; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Service</td><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; font-size: 15px;">${service || "—"}</td></tr>
          <tr><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; color: #9A9490; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">Budget</td><td style="padding: 12px 0; border-bottom: 1px solid #1C1C22; font-size: 15px;">${budget || "—"}</td></tr>
        </table>
        <div style="margin-top: 32px;">
          <p style="color: #9A9490; font-size: 12px; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 12px;">Message</p>
          <div style="background: #0D0D12; border: 1px solid #1C1C22; padding: 20px; font-size: 15px; line-height: 1.8; color: #EDE8DF; white-space: pre-wrap;">${message}</div>
        </div>
        <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #1C1C22; text-align: center;">
          <p style="color: #55524E; font-size: 12px; margin: 0;">Codevyrion · hello@codevyrion.com</p>
        </div>
      </div>
    `;

    // Auto-reply to the sender
    const autoReplyHtml = `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #07070A; color: #EDE8DF; padding: 40px; border: 1px solid #1C1C22;">
        <div style="text-align: center; padding-bottom: 32px; border-bottom: 1px solid #1C1C22; margin-bottom: 32px;">
          <h1 style="font-size: 32px; font-weight: 300; color: #C8A97E; margin: 0 0 8px;">Codevyrion</h1>
          <p style="color: #55524E; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin: 0;">Premium Software Engineering</p>
        </div>
        <h2 style="font-size: 24px; font-weight: 300; margin: 0 0 16px;">Thank you, ${name}.</h2>
        <p style="color: #9A9490; font-size: 15px; line-height: 1.8; margin-bottom: 24px;">We've received your project brief and will review it carefully. A member of our team will get back to you within <strong style="color: #C8A97E;">24 hours</strong> with a thoughtful, personalized response.</p>
        <div style="background: #0D0D12; border-left: 2px solid #C8A97E; padding: 20px 24px; margin: 24px 0;">
          <p style="color: #55524E; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; margin: 0 0 8px;">Your enquiry summary</p>
          <p style="color: #EDE8DF; font-size: 14px; margin: 0;"><strong>Service:</strong> ${service || "General enquiry"}</p>
          ${budget ? `<p style="color: #EDE8DF; font-size: 14px; margin: 8px 0 0;"><strong>Budget:</strong> ${budget}</p>` : ""}
        </div>
        <p style="color: #9A9490; font-size: 14px; line-height: 1.8;">In the meantime, feel free to explore our work or reach out directly at <a href="mailto:hello@codevyrion.com" style="color: #C8A97E;">hello@codevyrion.com</a>.</p>
        <div style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #1C1C22; display: flex; justify-content: space-between;">
          <div>
            <p style="color: #EDE8DF; font-size: 14px; margin: 0; font-weight: 500;">The Codevyrion Team</p>
            <p style="color: #55524E; font-size: 12px; margin: 4px 0 0;"><a href="https://codevyrion.com" style="color: #55524E;">codevyrion.com</a></p>
          </div>
        </div>
      </div>
    `;

    // Send both emails in parallel
    await Promise.all([
      transporter.sendMail({
        from: `"Codevyrion Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `New Inquiry from ${name}${company ? ` · ${company}` : ""}`,
        html: internalHtml,
      }),
      transporter.sendMail({
        from: `"Codevyrion" <${smtpUser}>`,
        to: email,
        subject: "We received your message — Codevyrion",
        html: autoReplyHtml,
      }),
    ]);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}