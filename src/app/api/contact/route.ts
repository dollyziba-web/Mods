import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  fullName?: string;
  email?: string;
  organization?: string;
  projectType?: string;
  minecraftVersion?: string;
  projectDescription?: string;
  budget?: string;
  customBudget?: string;
  timeline?: string;
  additionalRequirements?: string;
  website?: string; // honeypot
}

function sanitize(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const fullName = sanitize(body.fullName, 120);
    const email = sanitize(body.email, 160);
    const organization = sanitize(body.organization, 160);
    const projectType = sanitize(body.projectType, 100);
    const minecraftVersion = sanitize(body.minecraftVersion, 60);
    const projectDescription = sanitize(body.projectDescription, 4000);
    const budget = sanitize(body.budget, 100);
    const customBudget = sanitize(body.customBudget, 100);
    const timeline = sanitize(body.timeline, 100);
    const additionalRequirements = sanitize(body.additionalRequirements, 2000);

    if (!fullName || !email || !projectType || !projectDescription || !timeline) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const effectiveBudget =
      budget === "Custom Budget" && customBudget
        ? `Custom: ${customBudget}`
        : budget || "Not specified";

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || "587");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass) {
      const subject = encodeURIComponent(
        `[ZIBA Inquiry] ${projectType} — ${fullName}`
      );
      const mailBody = encodeURIComponent(
        [
          `Full Name: ${fullName}`,
          `Email: ${email}`,
          `Company / Server: ${organization || "N/A"}`,
          `Project Type: ${projectType}`,
          `Minecraft Version: ${minecraftVersion || "N/A"}`,
          `Estimated Budget: ${effectiveBudget}`,
          `Desired Timeline: ${timeline}`,
          "",
          "Project Description:",
          projectDescription,
          "",
          "Additional Requirements:",
          additionalRequirements || "None",
        ].join("\n")
      );

      return NextResponse.json(
        {
          configured: false,
          error:
            "Direct server email delivery is not configured yet (missing SMTP credentials). Use the direct email button below to send your prefilled inquiry.",
          mailtoFallback: `mailto:zibadigital15@gmail.com?subject=${subject}&body=${mailBody}`,
        },
        { status: 503 }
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

    await transporter.sendMail({
      from: smtpFrom,
      to: "zibadigital15@gmail.com",
      replyTo: email,
      subject: `[ZIBA Inquiry] ${projectType} — ${fullName}`,
      text: [
        `New Project Inquiry via ZIBA Website`,
        `======================================`,
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Company / Server: ${organization || "N/A"}`,
        `Project Type: ${projectType}`,
        `Minecraft Version: ${minecraftVersion || "N/A"}`,
        `Estimated Budget: ${effectiveBudget}`,
        `Desired Timeline: ${timeline}`,
        ``,
        `Project Description:`,
        projectDescription,
        ``,
        `Additional Requirements:`,
        additionalRequirements || "None",
      ].join("\n"),
    });

    return NextResponse.json({ ok: true, configured: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now. Please email zibadigital15@gmail.com directly." },
      { status: 500 }
    );
  }
}
