"use client";

import { useActionState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { submitVipInquiry } from "@/lib/actions";
import { BUDGET_RANGES, initialFormState } from "@/lib/form-config";
import { toIsoDate } from "@/lib/format";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FormField, Honeypot } from "./FormField";
import { FormStatus } from "./FormStatus";

interface InquiryFormProps {
  services: { slug: string; title: string }[];
  selectedService: string;
  onServiceChange: (slug: string) => void;
}

export function InquiryForm({ services, selectedService, onServiceChange }: InquiryFormProps) {
  const [state, formAction, pending] = useActionState(submitVipInquiry, initialFormState);

  const v = state.values;
  const e = state.fieldErrors;

  return (
    <form key={state.submittedAt} action={formAction} className="relative space-y-5" noValidate>
      <Honeypot />

      <FormField id="service" label="Experience" error={e.service}>
        <select
          id="service"
          name="service"
          className="field"
          value={selectedService}
          onChange={(ev) => onServiceChange(ev.target.value)}
          aria-invalid={Boolean(e.service)}
          aria-describedby={e.service ? "service-error" : undefined}
          required
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="fullName" label="Full name" error={e.fullName}>
          <input
            id="fullName"
            name="fullName"
            className="field"
            autoComplete="name"
            placeholder="Your name"
            defaultValue={v.fullName}
            aria-invalid={Boolean(e.fullName)}
            aria-describedby={e.fullName ? "fullName-error" : undefined}
            required
            maxLength={100}
          />
        </FormField>
        <FormField id="phone" label="Phone" error={e.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="field"
            autoComplete="tel"
            placeholder="+1 213 555 0100"
            defaultValue={v.phone}
            aria-invalid={Boolean(e.phone)}
            aria-describedby={e.phone ? "phone-error" : undefined}
            required
            maxLength={20}
          />
        </FormField>
      </div>

      <FormField id="email" label="Email" error={e.email}>
        <input
          id="email"
          name="email"
          type="email"
          className="field"
          autoComplete="email"
          placeholder="you@email.com"
          defaultValue={v.email}
          aria-invalid={Boolean(e.email)}
          aria-describedby={e.email ? "email-error" : undefined}
          required
          maxLength={160}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-3">
        <FormField id="date" label="Date" error={e.date}>
          <input
            id="date"
            name="date"
            type="date"
            // Block past dates using the visitor's own local date (set after mount, so no SSR clock is needed).
            ref={(el) => {
              if (el) el.min = toIsoDate(new Date());
            }}
            className="field"
            defaultValue={v.date}
            aria-invalid={Boolean(e.date)}
            aria-describedby={e.date ? "date-error" : undefined}
            required
          />
        </FormField>
        <FormField id="guests" label="Guests" error={e.guests}>
          <input
            id="guests"
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={900}
            className="field"
            placeholder="6"
            defaultValue={v.guests}
            aria-invalid={Boolean(e.guests)}
            aria-describedby={e.guests ? "guests-error" : undefined}
            required
          />
        </FormField>
        <FormField id="budget" label="Budget" optional error={e.budget}>
          <select id="budget" name="budget" className="field" defaultValue={v.budget ?? ""} aria-invalid={Boolean(e.budget)}>
            <option value="">Select</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField id="message" label="Anything we should know?" optional>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          className="field resize-none"
          placeholder="Celebrations, preferred bottles, table location, accessibility needs…"
          defaultValue={v.message}
        />
      </FormField>

      <FormStatus state={state} />

      <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-haze">
          No payment is taken now. Your host confirms availability and the minimum spend before anything is booked.
        </p>
        <MagneticButton type="submit" disabled={pending} className="w-full sm:w-auto" wrapperClassName="w-full sm:w-auto">
          {pending ? (
            <>
              <LoaderCircle className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send Request <Send className="size-4" />
            </>
          )}
        </MagneticButton>
      </div>
    </form>
  );
}
