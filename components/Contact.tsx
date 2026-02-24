"use client";

import { useState } from "react";
import { SiFacebook, SiGmail, SiLinkedin, SiZalo } from "react-icons/si";
import { HiOutlineChevronRight } from "react-icons/hi";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<FormValues>;

const CONTACT_CHANNELS = [
  {
    label: "Email",
    value: "levietsinh201194@gmail.com",
    href: "mailto:levietsinh201194@gmail.com",
    icon: SiGmail,
    colorClass: "text-[#EA4335]",
  },
  {
    label: "Facebook",
    value: "levietsinh201194",
    href: "https://www.facebook.com/levietsinh201194/",
    icon: SiFacebook,
    colorClass: "text-[#1877F2]",
  },
  {
    label: "Zalo",
    value: "+84 966 384 953",
    href: "https://zalo.me/84966384953",
    icon: SiZalo,
    colorClass: "text-[#0068FF]",
  },
  {
    label: "LinkedIn",
    value: "sinh-le-viet",
    href: "https://www.linkedin.com/in/sinh-le-viet/",
    icon: SiLinkedin,
    colorClass: "text-[#0A66C2]",
  },
];

const Contact = () => {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (formValues: FormValues): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formValues.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formValues.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formValues.message.trim()) {
      newErrors.message = "Please enter a message.";
    } else if (formValues.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters.";
    }

    return newErrors;
  };

  const handleChange =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (submitted) {
        setSubmitted(false);
      }
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    // TODO: hook up real submit (API, email service, etc.)
  };

  const inputBaseClasses =
    "w-full rounded-lg border bg-background-light dark:bg-background px-3 py-2 text-sm md:text-base text-text-secondary placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition";

  const errorClasses =
    "border-red-500 dark:border-red-500 focus:ring-red-500 focus:border-red-500";

  return (
    <div id="contact" className="w-full mt-10">
      <div className="border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background rounded-2xl shadow-md p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-8">
          {/* Left: form */}
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              Contact
            </h2>
            <p className="text-base md:text-lg text-text-secondary mb-6">
              Want to work together? Fill the form or email me directly.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div className="space-y-1">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-text-secondary"
                >
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Nguyen Van A"
                  value={values.name}
                  onChange={handleChange("name")}
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "contact-name-error" : undefined
                  }
                  className={`${inputBaseClasses} border-slate-300 dark:border-slate-700 ${
                    errors.name ? errorClasses : "focus:ring-text-primary"
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="text-xs md:text-sm text-red-500"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-secondary"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange("email")}
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={`${inputBaseClasses} border-slate-300 dark:border-slate-700 ${
                    errors.email ? errorClasses : "focus:ring-text-primary"
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="text-xs md:text-sm text-red-500"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Hello! I'm interested in..."
                  value={values.message}
                  onChange={handleChange("message")}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={`${inputBaseClasses} border-slate-300 dark:border-slate-700 resize-none ${
                    errors.message ? errorClasses : "focus:ring-text-primary"
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="text-xs md:text-sm text-red-500"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center rounded-lg bg-text-primary text-white px-4 py-2 text-sm md:text-base font-semibold shadow-md hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-text-primary focus:ring-offset-background transition cursor-pointer"
              >
                Send message
              </button>

              {submitted && (
                <p className="text-xs md:text-sm text-emerald-500">
                  Thank you for your message! I&apos;ll get back to you soon.
                </p>
              )}
            </form>
          </div>

          {/* Right: other ways */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background/80 backdrop-blur-sm p-5 md:p-6 shadow-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-text-primary/5 blur-2xl"
            />
            <h3 className="relative text-base md:text-lg font-semibold text-text-secondary mb-1">
              Other ways to reach me
            </h3>
            <p className="relative text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-5">
              Prefer direct contact? Reach out via one of these channels.
            </p>

            <ul className="relative space-y-3" role="list">
              {CONTACT_CHANNELS.map(
                ({ label, value, href, icon: Icon, colorClass }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={
                        href.startsWith("mailto:") ? undefined : "noreferrer"
                      }
                      className="group flex items-center gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-background dark:bg-background-light/5 px-4 py-3 hover:border-text-primary/40 hover:bg-text-primary/5 transition-colors"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-background dark:bg-background-light/5 group-hover:scale-105 transition-transform">
                        <Icon
                          className={`h-5 w-5 ${colorClass}`}
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          {label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm md:text-base font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                          {value}
                        </span>
                      </div>
                      <HiOutlineChevronRight
                        className="h-4 w-4 shrink-0 text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
