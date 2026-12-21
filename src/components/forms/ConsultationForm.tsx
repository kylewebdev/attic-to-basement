"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { capture, captureException } from "@/lib/analytics";
import Button from "@/components/ui/Button";
import PhoneLink from "@/components/ui/PhoneLink";

type RequiredField = "name" | "phone" | "email" | "description";
type FieldErrors = Partial<Record<RequiredField, string>>;

const REQUIRED_FIELDS: RequiredField[] = ["name", "phone", "email", "description"];

const MISSING_MESSAGES: Record<RequiredField, string> = {
  name: "Please enter your name.",
  phone: "Please enter a phone number, or choose email below.",
  email: "Please enter your email address.",
  description: "Please tell us briefly how we can help.",
};

function getFieldErrors(form: HTMLFormElement): FieldErrors {
  const errors: FieldErrors = {};
  for (const name of REQUIRED_FIELDS) {
    const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
    if (field.validity.valueMissing) {
      errors[name] = MISSING_MESSAGES[name];
    } else if (!field.validity.valid) {
      errors[name] = "Please enter a valid email address, like you@example.com.";
    }
  }
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-text-error">
      {message}
    </p>
  );
}

export default function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [contactMethod, setContactMethod] = useState<"phone" | "email">("email");
  const [errors, setErrors] = useState<FieldErrors>({});
  const submissionId = useRef<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // The form is replaced by a much shorter message, so bring it into view
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function clearError(name: RequiredField) {
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const fieldErrors = getFieldErrors(form);
    setErrors(fieldErrors);
    const firstInvalid = REQUIRED_FIELDS.find((name) => fieldErrors[name]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }

    setStatus("submitting");

    const data = new FormData(form);
    submissionId.current ??= crypto.randomUUID();
    data.set("submission_id", submissionId.current);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        capture("conversion", {
          send_to: "AW-18304303495/-6ccCN337docEIeDlphE",
        });
        capture("consultation_form_submitted", {
          situation: data.get("situation") as string | null,
          contact_method: data.get("contact_method") as string | null,
          has_city: Boolean(data.get("city")),
          has_phone: Boolean(data.get("phone")),
        });
        submissionId.current = null;
        form.reset();
      } else {
        setStatus("error");
        capture("consultation_form_errored", {
          error_type: "server_error",
          status_code: response.status,
        });
      }
    } catch (err) {
      setStatus("error");
      captureException(err);
      capture("consultation_form_errored", {
        error_type: "network_error",
      });
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-xl bg-bg-alt border border-sage-200 p-8 text-center">
        <p className="font-serif text-2xl text-text-heading mb-2">Thank you!</p>
        <p className="text-text-secondary">
          We&apos;ve received your message and will be in touch within 24 hours.
        </p>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot — hidden from humans, catches bots */}
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <fieldset disabled={isSubmitting} className="space-y-5">

      <p className="text-text-secondary">
        Fields marked with <span className="text-sage-300">*</span> are required.
      </p>

      <div>
        <label htmlFor="name" className="block font-semibold text-text-body mb-1">
          Name <span className="text-sage-300">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="form-input"
          placeholder="Your full name"
          autoComplete="name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          onChange={() => clearError("name")}
        />
        <FieldError id="name-error" message={errors.name} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block font-semibold text-text-body mb-1">
            Phone{contactMethod === "phone" && <span className="text-sage-300"> *</span>}
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="form-input"
            placeholder="(555) 555-5555"
            autoComplete="tel"
            required={contactMethod === "phone"}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onChange={() => clearError("phone")}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>
        <div>
          <label htmlFor="email" className="block font-semibold text-text-body mb-1">
            Email <span className="text-sage-300">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="form-input"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearError("email")}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div>
        <label htmlFor="property_address" className="block font-semibold text-text-body mb-1">
          Property address
        </label>
        <input
          type="text"
          id="property_address"
          name="property_address"
          className="form-input"
          placeholder="123 Main Street"
          autoComplete="street-address"
        />
      </div>

      <div>
        <label htmlFor="city" className="block font-semibold text-text-body mb-1">
          City or Zip Code
        </label>
        <input
          type="text"
          id="city"
          name="city"
          className="form-input"
          placeholder="Sacramento, 95821, etc."
          autoComplete="postal-code"
        />
      </div>

      <div>
        <label htmlFor="situation" className="block font-semibold text-text-body mb-1">
          What best describes your situation?
        </label>
        <select
          id="situation"
          name="situation"
          className="form-input"
          defaultValue=""
        >
          <option value="" disabled>Select one...</option>
          <option value="settling">Settling an estate</option>
          <option value="downsizing">Downsizing</option>
          <option value="cleanout">Property cleanout</option>
          <option value="appraisal">Appraisal needed</option>
          <option value="buying">Buying at a sale</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block font-semibold text-text-body mb-1">
          How can we help? <span className="text-sage-300">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          className="form-input resize-y"
          placeholder="Tell us briefly about your situation..."
          aria-invalid={errors.description ? true : undefined}
          aria-describedby={errors.description ? "description-error" : undefined}
          onChange={() => clearError("description")}
        />
        <FieldError id="description-error" message={errors.description} />
      </div>

      <fieldset>
        <legend className="block font-semibold text-text-body">
          Preferred contact method
        </legend>
        <div className="flex gap-6">
          <label className="flex min-h-11 items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="contact_method"
              value="phone"
              checked={contactMethod === "phone"}
              onChange={() => setContactMethod("phone")}
              className="h-5 w-5 accent-sage-500"
            />
            <span className="text-text-body">Phone</span>
          </label>
          <label className="flex min-h-11 items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="contact_method"
              value="email"
              checked={contactMethod === "email"}
              onChange={() => {
                setContactMethod("email");
                clearError("phone");
              }}
              className="h-5 w-5 accent-sage-500"
            />
            <span className="text-text-body">Email</span>
          </label>
        </div>
      </fieldset>
      </fieldset>

      {status === "error" && (
        <p role="alert" aria-live="assertive" className="text-text-error">
          Something went wrong. Please try again or call us at{" "}
          <PhoneLink className="underline" location="consultation_form_error" />.
        </p>
      )}

      <Button type="submit" variant="primary" className="w-full sm:w-auto" aria-disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Schedule a Free Consultation"}
      </Button>
    </form>
  );
}
