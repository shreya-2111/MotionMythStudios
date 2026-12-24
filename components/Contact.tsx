"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import { siteConfig } from "@/lib/site";
import { InstagramIcon } from "@/lib/logo";
import { useSmoothScroll } from "@/lib/scroll";
import { CONTACT_SERVICE_OPTIONS, SERVICE_CATEGORIES } from "@/lib/services-data";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Globe2,
  CheckCircle2,
  Send,
  AlertCircle,
  Loader2,
  Sparkles,
  RotateCcw,
  ChevronDown,
} from "lucide-react";

// Dropdown groups synced with the 4 MotionMyth Studio disciplines
const DROPDOWN_GROUPS = [
  ...SERVICE_CATEGORIES.map((category) => ({
    label: `${category.number} — ${category.title}`,
    options: category.services.map((service) => service.title),
  })),
  {
    label: "General",
    options: ["Other"],
  },
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  // Form State
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Handle escape key to close dropdown
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDropdownOpen) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  const handleSelectOption = (opt: string) => {
    setFormData((prev) => ({ ...prev, service: opt }));
    setErrors((prev) => ({ ...prev, service: undefined }));
    setIsDropdownOpen(false);
  };

  // Auto-select service when dispatched from service details modal or showcase
  useEffect(() => {
    const handleSelectService = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        const requested = customEvent.detail;
        const resolved = CONTACT_SERVICE_OPTIONS.includes(requested) ? requested : "Other";
        setFormData((prev) => ({ ...prev, service: resolved }));
        setErrors((prev) => ({ ...prev, service: undefined }));
      }
    };
    window.addEventListener("select-service", handleSelectService);
    return () => window.removeEventListener("select-service", handleSelectService);
  }, []);

  const validateField = (field: keyof FormData, value: string): string | undefined => {
    switch (field) {
      case "name":
        if (!value.trim()) return "Full name is required.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return undefined;

      case "email": {
        if (!value.trim()) return "Email address is required.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) return "Please enter a valid email address.";
        return undefined;
      }

      case "phone": {
        if (!value.trim()) return "Phone number is required.";
        const phoneClean = value.replace(/[\s\-().]/g, "");
        const phoneRegex = /^\+?[0-9]{7,16}$/;
        if (!phoneRegex.test(phoneClean)) {
          return "Please enter a valid phone number (e.g. +91 97258 74339).";
        }
        return undefined;
      }

      case "service":
        if (!value) return "Please select a service discipline.";
        return undefined;

      case "message":
        if (!value.trim()) return "Project description is required.";
        if (value.trim().length < 10) return "Message must be at least 10 characters.";
        return undefined;

      default:
        return undefined;
    }
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrors = {};
    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      if (key !== "honeypot") {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      service: true,
      message: true,
    });
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name as keyof FormData, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
    if (serverError) setServerError(null);
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name as keyof FormData, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const isValid = validateAll();
    if (!isValid) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
          honeypot: "",
        });
        setTouched({});
        setErrors({});
      } else {
        setServerError(
          data.error || "Unable to send your inquiry. Please try again or reach out via email."
        );
      }
    } catch {
      setServerError(
        "Network connection error. Please verify your connection or email motionmythstudios6@gmail.com directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartConversation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const formElement = document.getElementById("contact-form");
    if (formElement) {
      scrollTo(formElement, { offset: -90 });
      window.history.pushState(null, "", "#contact-form");
      const nameInput = formElement.querySelector<HTMLInputElement>("input[name='name']");
      nameInput?.focus();
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.65,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="contact"
      aria-label="MotionMyth Studios Contact and Project Inquiry"
      className="relative py-16 sm:py-24 md:py-32 bg-mm-canvas text-mm-ink overflow-hidden"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-16 sm:space-y-24">
        {/* Top Hero Banner */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 32,
            scale: shouldReduceMotion ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative p-8 sm:p-12 md:p-16 lg:p-20 rounded-3xl bg-gradient-to-br from-mm-surface via-mm-canvas to-mm-banner-to border border-mm-border shadow-elevated overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 bg-mm-gold/12 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative z-10 max-w-3xl space-y-6 sm:space-y-8"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-mm-gold-ink">
                Start A Project
              </span>
              <span className="text-mm-border hidden xs:inline">•</span>
              <span className="text-[9px] sm:text-[11px] font-mono tracking-wider text-mm-taupe uppercase hidden xs:inline">
                Open For Collaboration
              </span>
            </motion.div>

            <h2 className="font-serif text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-[5rem] font-semibold tracking-[-0.025em] leading-[1.06] text-mm-ink break-words">
              Have an idea?
              <span className="block text-mm-ink">
                Let&apos;s make it{" "}
                <span className="relative inline-block text-mm-gold">
                  move
                  <span
                    className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-[3px] sm:h-[4px] bg-mm-gold/50 rounded-full"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-mm-gold-bright">.</span>
              </span>
            </h2>

            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-mm-muted max-w-2xl leading-relaxed font-normal">
              Tell us what you&apos;re imagining and let&apos;s turn the idea into something worth remembering.
            </p>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <motion.div variants={itemVariants} className="w-full sm:w-auto">
                <a
                  href="#contact-form"
                  onClick={handleStartConversation}
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 sm:py-4.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-mm-cta-bg text-mm-cta-ink hover:bg-mm-cta-hover transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98] min-h-[48px] w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-surface"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight
                    className="w-4 h-4 text-mm-cta-arrow transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>

              <div className="flex items-center gap-2 text-xs font-mono text-mm-taupe justify-center sm:justify-start">
                <Clock className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                <span>Direct founder response within 24 hours</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Lower Two-Column Section: Studio Channels & Interactive Form (Balanced 50/50 Layout) */}
        <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Direct Studio Channels & Pledge in Matching Luxury Card */}
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 32,
              scale: shouldReduceMotion ? 1 : 0.98,
            }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="p-8 sm:p-10 md:p-12 rounded-3xl bg-mm-surface border border-mm-border shadow-card flex flex-col justify-between h-full space-y-6"
          >
            <div className="border-b border-mm-border pb-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-mm-gold-ink flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                Direct Channels
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-mm-ink mt-1">
                Connect directly with the directors
              </h3>
              <p className="text-xs sm:text-sm text-mm-muted mt-1.5 leading-relaxed">
                Prefer email or phone? Reach us directly without agency layers or intermediary delays.
              </p>
            </div>

            <div className="space-y-3.5 flex-1 flex flex-col justify-center">
              {/* Email Card */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-mm-input border border-mm-border hover:border-mm-gold/80 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-mm-pill border border-mm-border text-mm-gold shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5 min-w-0 flex-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-mm-taupe font-semibold">
                      Primary Inquiries
                    </div>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-xs sm:text-sm font-bold text-mm-ink hover:text-mm-gold-ink transition-colors break-all block truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright rounded px-0.5"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-mm-input border border-mm-border hover:border-mm-gold/80 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-mm-pill border border-mm-border text-mm-gold shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5 min-w-0 flex-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-mm-taupe font-semibold">
                      Studio Lines (Voice & WhatsApp)
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs sm:text-sm font-bold text-mm-ink">
                      <a
                        href="tel:+919725874339"
                        className="hover:text-mm-gold-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright rounded px-0.5"
                      >
                        +91 97258 74339
                      </a>
                      <span className="text-mm-border font-normal">•</span>
                      <a
                        href="tel:+919428885411"
                        className="hover:text-mm-gold-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright rounded px-0.5"
                      >
                        +91 94288 85411
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-mm-input border border-mm-border hover:border-mm-gold/80 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-mm-pill border border-mm-border text-mm-gold shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5 min-w-0 flex-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-mm-taupe font-semibold">
                      Studio Headquarters
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-mm-ink">
                      {siteConfig.location.formatted}
                    </div>
                    <div className="text-[11px] text-mm-muted flex items-center gap-1.5 pt-0.5">
                      <span>IST (UTC+5:30) • Worldwide Client Commissions</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instagram Card */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-mm-input border border-mm-border hover:border-mm-gold/80 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-mm-pill border border-mm-border text-mm-gold shrink-0">
                    <InstagramIcon className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 min-w-0 flex-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-mm-taupe font-semibold">
                      Instagram Visual Feed
                    </div>
                    <a
                      href={siteConfig.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-bold text-mm-ink hover:text-mm-gold-ink transition-colors inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright rounded px-0.5"
                      aria-label="Instagram @motion_myth (opens in a new tab)"
                    >
                      <span>@motion_myth</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Pledge Box */}
            <div className="p-4 rounded-xl bg-mm-pill/75 border border-mm-border space-y-1 text-xs text-mm-muted">
              <div className="flex items-center gap-2 font-bold text-mm-ink">
                <CheckCircle2 className="w-4 h-4 text-mm-gold" aria-hidden="true" />
                <span>The MotionMyth Studio Pledge</span>
              </div>
              <p className="leading-relaxed text-[11px] sm:text-xs">
                We review every project proposal with our technical leads and respond with initial creative thoughts and budget alignment within 24 business hours.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Inquiry Form (Matching 50% width and height) */}
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 32,
              scale: shouldReduceMotion ? 1 : 0.98,
            }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.65,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full"
          >
            <div className="p-8 sm:p-10 md:p-12 rounded-3xl bg-mm-surface border border-mm-border shadow-card h-full flex flex-col justify-between">
              {isSuccess ? (
                <div
                  className="py-12 sm:py-16 text-center space-y-6"
                  role="status"
                  aria-live="polite"
                >
                  <div className="w-16 h-16 rounded-full bg-mm-pill border border-mm-gold text-mm-gold-ink mx-auto flex items-center justify-center shadow-xs">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="text-2xl font-bold text-mm-ink">
                      Inquiry Received
                    </h3>
                    <p className="text-xs sm:text-sm text-mm-muted leading-relaxed">
                      Thank you for reaching out to MotionMyth Studios. Our directors have received your project details and will be in touch within 24 business hours.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-mm-cta-bg text-mm-cta-ink hover:bg-mm-cta-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Project Inquiry Form">
                  <div className="border-b border-mm-border pb-4">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-mm-gold-ink flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                      Direct Project Brief
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-mm-ink mt-1">
                      Tell us about your project
                    </h3>
                  </div>

                  {serverError && (
                    <div
                      className="p-4 rounded-xl bg-mm-error/15 border border-mm-error/70 text-mm-error-text text-xs flex items-start gap-3"
                      role="alert"
                      aria-live="assertive"
                    >
                      <AlertCircle className="w-4 h-4 text-mm-error-text shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-bold block">Submission Error</span>
                        <span>{serverError}</span>
                      </div>
                    </div>
                  )}

                  {/* Honeypot Field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="hp_field">Do not fill this field</label>
                    <input
                      id="hp_field"
                      type="text"
                      name="honeypot"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact_name" className="block text-xs font-bold text-mm-ink tracking-wide uppercase font-mono">
                        Your Name <span className="text-mm-gold-ink">*</span>
                      </label>
                      <input
                        id="contact_name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. Rahul Patel"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={touched.name && errors.name ? "name-error" : undefined}
                        className={`w-full px-4 py-3 rounded-xl border bg-mm-input text-sm text-mm-ink placeholder-mm-taupe transition-all focus:bg-mm-surface focus:outline-none focus:ring-2 ${
                          touched.name && errors.name
                            ? "border-mm-error focus:ring-mm-error/35"
                            : "border-mm-border focus:border-mm-gold focus:ring-mm-gold/30"
                        }`}
                      />
                      {touched.name && errors.name && (
                        <p id="name-error" className="text-[11px] text-mm-error-text flex items-center gap-1 font-medium pt-0.5">
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact_email" className="block text-xs font-bold text-mm-ink tracking-wide uppercase font-mono">
                        Email Address <span className="text-mm-gold-ink">*</span>
                      </label>
                      <input
                        id="contact_email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. name@company.com"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={touched.email && errors.email ? "email-error" : undefined}
                        className={`w-full px-4 py-3 rounded-xl border bg-mm-input text-sm text-mm-ink placeholder-mm-taupe transition-all focus:bg-mm-surface focus:outline-none focus:ring-2 ${
                          touched.email && errors.email
                            ? "border-mm-error focus:ring-mm-error/35"
                            : "border-mm-border focus:border-mm-gold focus:ring-mm-gold/30"
                        }`}
                      />
                      {touched.email && errors.email && (
                        <p id="email-error" className="text-[11px] text-mm-error-text flex items-center gap-1 font-medium pt-0.5">
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone Field */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact_phone" className="block text-xs font-bold text-mm-ink tracking-wide uppercase font-mono">
                        Phone / WhatsApp <span className="text-mm-gold-ink">*</span>
                      </label>
                      <input
                        id="contact_phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 97258 74339"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(touched.phone && errors.phone)}
                        aria-describedby={touched.phone && errors.phone ? "phone-error" : undefined}
                        className={`w-full px-4 py-3 rounded-xl border bg-mm-input text-sm text-mm-ink placeholder-mm-taupe transition-all focus:bg-mm-surface focus:outline-none focus:ring-2 ${
                          touched.phone && errors.phone
                            ? "border-mm-error focus:ring-mm-error/35"
                            : "border-mm-border focus:border-mm-gold focus:ring-mm-gold/30"
                        }`}
                      />
                      {touched.phone && errors.phone && (
                        <p id="phone-error" className="text-[11px] text-mm-error-text flex items-center gap-1 font-medium pt-0.5">
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Custom Glassmorphic Discipline Focus Dropdown */}
                    <div className="space-y-1.5 relative" ref={dropdownRef}>
                      <label
                        id="contact_service_label"
                        htmlFor="contact_service_btn"
                        className="block text-xs font-bold text-mm-ink tracking-wide uppercase font-mono"
                      >
                        Discipline Focus <span className="text-mm-gold-ink">*</span>
                      </label>

                      <button
                        id="contact_service_btn"
                        type="button"
                        role="combobox"
                        aria-haspopup="listbox"
                        aria-expanded={isDropdownOpen}
                        aria-labelledby="contact_service_label"
                        aria-controls="contact_service_listbox"
                        onClick={() => {
                          setIsDropdownOpen((prev) => !prev);
                          setTouched((prev) => ({ ...prev, service: true }));
                        }}
                        className={`w-full px-4 py-3 rounded-xl border text-sm flex items-center justify-between transition-all cursor-pointer bg-mm-input backdrop-blur-md ${
                          isDropdownOpen
                            ? "border-mm-gold ring-2 ring-mm-gold/30 shadow-xs"
                            : touched.service && errors.service
                            ? "border-mm-error focus:ring-2 focus:ring-mm-error/35"
                            : "border-mm-border hover:border-mm-gold/80 focus:border-mm-gold focus:ring-2 focus:ring-mm-gold/30"
                        }`}
                      >
                        <span className={formData.service ? "font-bold text-mm-ink" : "text-mm-taupe"}>
                          {formData.service || "Select a service..."}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-mm-taupe transition-transform duration-200 ${
                            isDropdownOpen ? "rotate-180 text-mm-gold" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {/* Hidden Native Input for standard form submission */}
                      <input
                        type="hidden"
                        id="contact_service"
                        name="service"
                        value={formData.service}
                      />

                      {/* Glassmorphic Dropdown Menu Panel */}
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            id="contact_service_listbox"
                            role="listbox"
                            aria-labelledby="contact_service_label"
                            data-lenis-prevent="true"
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute left-0 right-0 top-full mt-2 z-40 p-2 rounded-2xl bg-mm-surface/96 backdrop-blur-2xl border border-mm-border shadow-elevated max-h-72 overflow-y-auto overscroll-contain space-y-2"
                          >
                            {/* Subtle Architectural Top Highlight */}
                            <div
                              className="sticky top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-mm-gold/70 to-transparent pointer-events-none"
                              aria-hidden="true"
                            />

                            {DROPDOWN_GROUPS.map((group) => (
                              <div key={group.label} className="space-y-1">
                                <div className="px-3 pt-1.5 pb-0.5 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-mm-gold-ink">
                                  {group.label}
                                </div>
                                {group.options.map((opt) => {
                                  const isSelected = formData.service === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      role="option"
                                      aria-selected={isSelected}
                                      onClick={() => handleSelectOption(opt)}
                                      className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between transition-all cursor-pointer focus:outline-none focus-visible:bg-mm-cta-bg focus-visible:text-mm-cta-ink ${
                                        isSelected
                                          ? "bg-mm-cta-bg text-mm-cta-ink font-bold shadow-xs"
                                          : "text-mm-ink hover:bg-mm-pill hover:text-mm-gold-ink"
                                      }`}
                                    >
                                      <div className="flex items-center gap-2.5 min-w-0">
                                        <span
                                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                            isSelected ? "bg-mm-cta-ink" : "bg-mm-border"
                                          }`}
                                        />
                                        <span className="truncate">{opt}</span>
                                      </div>

                                      {isSelected && (
                                        <CheckCircle2 className="w-3.5 h-3.5 text-mm-cta-arrow shrink-0" aria-hidden="true" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {touched.service && errors.service && (
                        <p id="service-error" className="text-[11px] text-mm-error-text flex items-center gap-1 font-medium pt-0.5">
                          <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact_message" className="block text-xs font-bold text-mm-ink tracking-wide uppercase font-mono">
                      Project Scope & Timeline <span className="text-mm-gold-ink">*</span>
                    </label>
                    <textarea
                      id="contact_message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Describe what you are looking to create, any reference links, target deadlines, or budget expectations..."
                      required
                      aria-required="true"
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={touched.message && errors.message ? "message-error" : undefined}
                      className={`w-full px-4 py-3 rounded-xl border bg-mm-input text-sm text-mm-ink placeholder-mm-taupe transition-all focus:bg-mm-surface focus:outline-none focus:ring-2 resize-y ${
                        touched.message && errors.message
                          ? "border-mm-error focus:ring-mm-error/35"
                          : "border-mm-border focus:border-mm-gold focus:ring-mm-gold/30"
                      }`}
                    />
                    {touched.message && errors.message && (
                      <p id="message-error" className="text-[11px] text-mm-error-text flex items-center gap-1 font-medium pt-0.5">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[50px] py-4 px-8 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm hover:bg-mm-cta-hover transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-surface"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-mm-cta-arrow" aria-hidden="true" />
                          <span>Dispatching Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit Project Brief</span>
                          <Send className="w-4 h-4 text-mm-cta-arrow" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-center text-mm-taupe leading-relaxed">
                    By submitting, your inquiry is securely dispatched directly to the MotionMyth Studios directors in Ahmedabad.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

