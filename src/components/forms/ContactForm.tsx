"use client";

import { useActionState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { submitContactMessage } from "@/lib/actions";
import { CONTACT_SUBJECTS, initialFormState } from "@/lib/form-config";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FormField, Honeypot } from "./FormField";
import { FormStatus } from "./FormStatus";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactMessage, initialFormState);
  const v = state.values;
  const e = state.fieldErrors;

  return (
    <form key={state.submittedAt} action={formAction} className="relative space-y-5" noValidate>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Name" error={e.fullName}>
          <input
            id="contact-name"
            name="fullName"
            className="field"
            autoComplete="name"
            placeholder="Your name"
            defaultValue={v.fullName}
            aria-invalid={Boolean(e.fullName)}
            aria-describedby={e.fullName ? "contact-name-error" : undefined}
            required
            maxLength={100}
          />
        </FormField>
        <FormField id="contact-email" label="Email" error={e.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            className="field"
            autoComplete="email"
            placeholder="you@email.com"
            defaultValue={v.email}
            aria-invalid={Boolean(e.email)}
            aria-describedby={e.email ? "contact-email-error" : undefined}
            required
            maxLength={160}
          />
        </FormField>
      </div>
      <FormField id="contact-subject" label="Topic" error={e.subject}>
        <select
          id="contact-subject"
          name="subject"
          className="field"
          defaultValue={v.subject ?? "General"}
          aria-invalid={Boolean(e.subject)}
          aria-describedby={e.subject ? "contact-subject-error" : undefined}
        >
          {CONTACT_SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </FormField>
      <FormField id="contact-message" label="Message" error={e.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={2000}
          className="field resize-none"
          placeholder="How can we help?"
          defaultValue={v.message}
          aria-invalid={Boolean(e.message)}
          aria-describedby={e.message ? "contact-message-error" : undefined}
          required
        />
      </FormField>

      <FormStatus state={state} />

      <MagneticButton type="submit" disabled={pending} className="w-full sm:w-auto" wrapperClassName="w-full sm:w-auto">
        {pending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send Message <Send className="size-4" />
          </>
        )}
      </MagneticButton>
    </form>
  );
}
