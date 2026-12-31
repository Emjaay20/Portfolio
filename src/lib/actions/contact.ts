"use server";

import { db } from "@/lib/db";
import { contacts } from "@/lib/schema";
import { logEvent } from "@/lib/analytics";
import { Resend } from "resend";
import { headers } from "next/headers";
import { and, eq, gt } from "drizzle-orm";

const sender = "Yusuf Saka <portfolio@yusufsaka.dev>";

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContact(_prevState: { success: boolean; error?: string }, formData: FormData) {
  if (formData.get("_gotcha")) return { success: true };

  const name = field(formData, "name").replace(/[\r\n]+/g, " ") || "Anonymous";
  const email = field(formData, "email");
  const message = field(formData, "message");
  const owner = process.env.CONTACT_EMAIL?.trim();

  if (!/^[^\s,;<>@]+@[^\s,;<>@]+\.[^\s,;<>@]+$/.test(email) || email.length > 254 || !message) {
    return { success: false, error: "Please enter a valid email address and a message." };
  }
  if (name.length > 100 || message.length > 12000) {
    return {
      success: false,
      error: "Please use at most 100 characters for your name and 12,000 for your message.",
    };
  }
  if (!process.env.RESEND_API_KEY || !owner) {
    console.error("Portfolio contact email is not configured.");
    return { success: false, error: "Email is temporarily unavailable. Please try again later." };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  let contactId: number;
  try {
    const [recent] = await db
      .select({ id: contacts.id })
      .from(contacts)
      .where(and(eq(contacts.ipAddress, ip), gt(contacts.createdAt, new Date(Date.now() - 60_000))))
      .limit(1);
    if (recent) return { success: false, error: "Please wait a minute before sending another message." };

    const [saved] = await db
      .insert(contacts)
      .values({ name, email, message, ipAddress: ip })
      .returning({ id: contacts.id });
    contactId = saved.id;
  } catch {
    return { success: false, error: "Your message couldn’t be saved. Please try again." };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const { data, error } = await resend.emails.send(
      {
        from: sender,
        to: owner,
        replyTo: email,
        subject: `New portfolio message from ${name}`,
        text: `From ${name} <${email}>\n\n${message}`,
      },
      { idempotencyKey: `portfolio-contact-${contactId}` },
    );
    if (error || !data?.id) throw new Error(error?.name ?? "Missing email ID");
  } catch (error) {
    console.error(
      "Portfolio notification failed",
      contactId,
      error instanceof Error ? error.message : "unknown",
    );
    return {
      success: false,
      error:
        "Your message was saved, but the email notification failed. You can also reach me on LinkedIn.",
    };
  }

  // The visitor receipt is optional and must never invalidate an accepted notification.
  if (email.toLowerCase() !== owner.toLowerCase()) {
    try {
      const { error } = await resend.emails.send({
        from: sender,
        to: email,
        subject: "Thanks for reaching out",
        text: "Thanks for reaching out. I’ve received your message and I’ll get back to you shortly.\n\n— Yusuf",
      });
      if (error) console.warn("Portfolio receipt failed", contactId, error.name);
    } catch {
      console.warn("Portfolio receipt failed", contactId);
    }
  }

  await logEvent("contact_submit", "/contact");
  return { success: true };
}
