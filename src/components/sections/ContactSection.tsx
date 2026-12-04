"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SmokyText } from "@/components/ui/SmokyText";

interface FormState {
  name: string;
  email: string;
  enquiryType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    enquiryType: siteConfig.contact.enquiryTypes[0].id,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = "Please share a brief overview (at least 15 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      enquiryType: siteConfig.contact.enquiryTypes[0].id,
      message: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/[0.08] bg-[#030305] px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          {/* Left editorial CTA */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="font-mono-tech text-xs text-[#9297a3]">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-5"
              >
                <SmokyText
                  text={siteConfig.contact.headline}
                  appearTrigger="scroll"
                  animationMode="multiLine"
                  intensity={6}
                  appearTransition={{ type: "tween", ease: "easeOut", duration: 1.35, delay: 0 }}
                  className="font-display block text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
                />
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#9297a3] md:text-base">
                {siteConfig.contact.subtext}
              </p>
            </div>

            <div className="mt-12 space-y-6 border-t border-white/[0.08] pt-8">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5a5f6b]">
                  Direct Email Placeholder
                </p>
                <p className="mt-2 font-mono-tech text-sm text-white/90">
                  {siteConfig.contact.emailPlaceholder}
                </p>
                <p className="mt-1 text-xs text-[#5a5f6b]">
                  {siteConfig.contact.emailNotice}
                </p>
              </div>
            </div>
          </div>

          {/* Right validated form */}
          <div className="iridescent-border rounded-lg bg-[#09090d] p-6 md:p-10">
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-start justify-center">
                <CheckCircle2 className="h-8 w-8 text-[#b6ccd8]" />
                <h3 className="font-display mt-5 text-2xl font-bold text-white">
                  Enquiry recorded.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9297a3]">
                  Thank you, {form.name}. Your{" "}
                  <span className="text-white">
                    {siteConfig.contact.enquiryTypes.find((t) => t.id === form.enquiryType)?.label}
                  </span>{" "}
                  brief has been validated. Connect this form handler to your preferred mail or CRM endpoint before launch.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 border border-white/20 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Enquiry type pills */}
                <div>
                  <span className="font-mono-tech block text-[10px] uppercase tracking-[0.2em] text-[#9297a3]">
                    Enquiry Type
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {siteConfig.contact.enquiryTypes.map((type) => {
                      const active = form.enquiryType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, enquiryType: type.id }))}
                          className={`rounded-md border px-3.5 py-2 text-xs tracking-wide transition-colors ${
                            active
                              ? "border-white bg-white text-black"
                              : "border-white/15 bg-transparent text-[#9297a3] hover:border-white/35 hover:text-white"
                          }`}
                        >
                          {type.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech block text-[10px] uppercase tracking-[0.2em] text-[#9297a3]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full rounded-md border border-white/15 bg-[#030305] px-4 py-3 text-sm text-white placeholder-[#5a5f6b] transition-colors focus:border-white/50 focus:outline-none"
                    />
                    {errors.name ? (
                      <p className="mt-1.5 text-xs text-[#dfd4c8]">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech block text-[10px] uppercase tracking-[0.2em] text-[#9297a3]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 w-full rounded-md border border-white/15 bg-[#030305] px-4 py-3 text-sm text-white placeholder-[#5a5f6b] transition-colors focus:border-white/50 focus:outline-none"
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-[#dfd4c8]">{errors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech block text-[10px] uppercase tracking-[0.2em] text-[#9297a3]"
                  >
                    Project / Collaboration Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Describe the system, operational challenge, or research problem..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 w-full rounded-sm border border-white/15 bg-[#030305] px-4 py-3 text-sm text-white placeholder-[#5a5f6b] transition-colors focus:border-white/50 focus:outline-none"
                  />
                  {errors.message ? (
                    <p className="mt-1.5 text-xs text-[#dfd4c8]">{errors.message}</p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:w-auto"
                >
                  Submit Brief
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
