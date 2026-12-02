"use server";

import { executeWrite } from "./db";
import { getServices } from "./data";
import { toIsoDate } from "./format";
import { SITE } from "./site";
import { BUDGET_RANGES, CONTACT_SUBJECTS, type FormState } from "./form-config";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-.\s\d]{7,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function text(formData: FormData, key: string, max = 500): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function offlineMessage() {
  return `Our booking system is offline right now. Please call ${SITE.phone} or email ${SITE.email} and our team will help you straight away.`;
}

export async function submitVipInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = {
    service: text(formData, "service", 60),
    fullName: text(formData, "fullName", 100),
    email: text(formData, "email", 160),
    phone: text(formData, "phone", 20),
    date: text(formData, "date", 10),
    guests: text(formData, "guests", 4),
    budget: text(formData, "budget", 40),
    message: text(formData, "message", 1000),
  };

  // Honeypot: real visitors never see or fill this field.
  if (text(formData, "website")) {
    return { status: "success", message: "Thank you! Your request is in.", fieldErrors: {}, values: {}, submittedAt: Date.now() };
  }

  const fieldErrors: Record<string, string> = {};
  const services = await getServices();
  if (!services.some((s) => s.slug === values.service)) fieldErrors.service = "Please choose an experience.";
  if (values.fullName.length < 2) fieldErrors.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(values.phone)) fieldErrors.phone = "Please enter a valid phone number.";

  const today = toIsoDate(new Date());
  if (!DATE_RE.test(values.date)) fieldErrors.date = "Please pick a date.";
  else if (values.date < today) fieldErrors.date = "Please pick a date from today onwards.";

  const guests = Number.parseInt(values.guests, 10);
  if (!Number.isInteger(guests) || guests < 1 || guests > 900) fieldErrors.guests = "Guests must be between 1 and 900.";

  if (values.budget && !BUDGET_RANGES.includes(values.budget as (typeof BUDGET_RANGES)[number])) {
    fieldErrors.budget = "Please choose a budget range.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values, submittedAt: Date.now() };
  }

  const result = await executeWrite(
    `INSERT INTO vip_inquiries
       (service_slug, full_name, email, phone, event_date, guests, budget_range, message)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      values.service,
      values.fullName,
      values.email,
      values.phone,
      values.date,
      guests,
      values.budget || null,
      values.message || null,
    ],
  );

  if (!result.ok) {
    return { status: "error", message: offlineMessage(), fieldErrors: {}, values, submittedAt: Date.now() };
  }

  const serviceTitle = services.find((s) => s.slug === values.service)?.title ?? "your experience";
  return {
    status: "success",
    message: `Thank you, ${values.fullName.split(" ")[0]}. Your ${serviceTitle} request (#BC-${String(result.insertId).padStart(5, "0")}) is with our VIP host, who will confirm within 2 hours during opening hours.`,
    fieldErrors: {},
    values: {},
    submittedAt: Date.now(),
  };
}

export async function submitContactMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = {
    fullName: text(formData, "fullName", 100),
    email: text(formData, "email", 160),
    subject: text(formData, "subject", 40),
    message: text(formData, "message", 2000),
  };

  if (text(formData, "website")) {
    return { status: "success", message: "Thanks! Your message has been sent.", fieldErrors: {}, values: {}, submittedAt: Date.now() };
  }

  const fieldErrors: Record<string, string> = {};
  if (values.fullName.length < 2) fieldErrors.fullName = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!CONTACT_SUBJECTS.includes(values.subject as (typeof CONTACT_SUBJECTS)[number])) fieldErrors.subject = "Please choose a topic.";
  if (values.message.length < 10) fieldErrors.message = "Please write at least 10 characters.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values, submittedAt: Date.now() };
  }

  const result = await executeWrite(
    `INSERT INTO contact_messages (full_name, email, subject, message) VALUES (?, ?, ?, ?)`,
    [values.fullName, values.email, values.subject, values.message],
  );

  if (!result.ok) {
    return { status: "error", message: offlineMessage(), fieldErrors: {}, values, submittedAt: Date.now() };
  }

  return {
    status: "success",
    message: `Thanks, ${values.fullName.split(" ")[0]}. Your message has been sent and we usually reply within one business day.`,
    fieldErrors: {},
    values: {},
    submittedAt: Date.now(),
  };
}
