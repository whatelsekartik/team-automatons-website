"use client";

import { useId, useState } from "react";
import { CircleCheck, LoaderCircle, Send, TriangleExclamationPoint } from "lucide-react";
import { cn } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: "", email: "", message: "" };

export function validateContact(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  else if (name.length > 100) errors.name = "Name must be 100 characters or fewer.";

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    errors.email = "Enter a valid email address, for example name@example.com.";
  }

  if (message.length < 10) errors.message = "Your message needs at least 10 characters.";
  else if (message.length > 3000) errors.message = "Messages are limited to 3,000 characters.";

  return errors;
}

const FIELD_ORDER = ["name", "email", "message"];

export default function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const sending = status.state === "sending";

  function handleChange(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validateContact(next));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validateContact(values));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateContact(values);
    setTouched({ name: true, email: true, message: true });
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      setStatus({ state: "error", message: "Please correct the highlighted fields." });
      document.getElementById(`${uid}-${firstInvalid}`)?.focus();
      return;
    }

    setStatus({ state: "sending", message: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok === true) {
        setValues(EMPTY);
        setTouched({});
        setErrors({});
        setStatus({ state: "success", message: "Thanks, your message has been sent to the team." });
      } else {
        setStatus({
          state: "error",
          message: data.error || "Your message could not be sent. Please try again or email us directly.",
        });
      }
    } catch {
      setStatus({
        state: "error",
        message: "Network error. Check your connection and try again, or email us directly.",
      });
    }
  }

  const inputClass = (field) =>
    cn(
      "w-full rounded-2xl border bg-white/[0.035] px-5 py-4 text-[0.98rem] text-white placeholder:text-mist/60 outline-none transition-[border-color,background-color,box-shadow] duration-300",
      "focus:border-ice/60 focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(169,220,255,0.12)]",
      errors[field] ? "border-rose-300/60" : "border-white/10",
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-describedby={`${uid}-status`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-2 block text-sm text-silver">
            Name <span className="text-ice">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className={inputClass("name")}
            placeholder="Your full name"
            maxLength={120}
          />
          {errors.name && (
            <p id={`${uid}-name-error`} className="mt-2 text-sm text-rose-300">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="mb-2 block text-sm text-silver">
            Email <span className="text-ice">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            className={inputClass("email")}
            placeholder="you@example.com"
            maxLength={254}
          />
          {errors.email && (
            <p id={`${uid}-email-error`} className="mt-2 text-sm text-rose-300">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor={`${uid}-message`} className="block text-sm text-silver">
            Message <span className="text-ice">*</span>
          </label>
          <span className="t-meta">{values.message.length}/3000</span>
        </div>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={6}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          className={cn(inputClass("message"), "resize-y")}
          placeholder="Tell us about the project, collaboration or question."
          maxLength={3200}
        />
        {errors.message && (
          <p id={`${uid}-message-error`} className="mt-2 text-sm text-rose-300">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-meta max-w-sm">Fields marked * are required. Your message is sent directly to the team&apos;s inbox.</p>
        <button type="submit" disabled={sending} className="btn btn-primary h-13 min-w-[11rem] disabled:cursor-wait disabled:opacity-80">
          {sending ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : <Send aria-hidden="true" className="size-4" />}
          {sending ? "Sending…" : "Send message"}
        </button>
      </div>

      <div id={`${uid}-status`} role="status" aria-live="polite" className="min-h-[1.5rem]">
        {status.state === "success" && (
          <p className="flex items-start gap-3 text-sm text-emerald-200">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {status.message}
          </p>
        )}
        {status.state === "error" && (
          <p className="flex items-start gap-3 text-sm text-rose-300">
            <TriangleExclamationPoint aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {status.message}
          </p>
        )}
        {status.state === "sending" && <p className="text-sm text-silver/80">{status.message}</p>}
      </div>
    </form>
  );
}
