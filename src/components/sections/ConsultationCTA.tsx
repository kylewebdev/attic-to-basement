"use client";

import { capture } from "@/lib/analytics";
import ConsultationForm from "@/components/forms/ConsultationForm";
import Button from "@/components/ui/Button";
import PhoneLink, { PHONE_NUMBER } from "@/components/ui/PhoneLink";

interface ConsultationCTAProps {
  showForm?: boolean;
}

export default function ConsultationCTA({ showForm = false }: ConsultationCTAProps) {
  return (
    <section id="consultation" className="py-16 md:py-24 bg-bg-alt">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl md:text-4xl text-text-heading">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
            Schedule a free, no-obligation consultation. We respond to inquiries
            7 days a week.
          </p>
          <PhoneLink
            className="inline-flex min-h-11 items-center mt-1 text-sage-300 hover:text-sage-400 font-semibold transition-colors"
            location="consultation_cta"
          >
            Or call us: {PHONE_NUMBER}
          </PhoneLink>
        </div>

        {showForm ? (
          <ConsultationForm />
        ) : (
          <div className="text-center" onClick={() =>
            capture("cta_clicked", {
              label: "Schedule a Free Consultation",
              location: "consultation_cta",
              destination: "/contact",
            })
          }>
            <Button href="/contact" variant="primary">
              Schedule a Free Consultation
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
