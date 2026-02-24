import { SiFacebook, SiGmail, SiLinkedin, SiZalo } from "react-icons/si";
import { HiOutlineChevronRight } from "react-icons/hi";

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

            <form className="space-y-4">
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
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-background-light dark:bg-background px-3 py-2 text-sm md:text-base text-text-secondary placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-text-primary focus:border-transparent transition"
                />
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
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-background-light dark:bg-background px-3 py-2 text-sm md:text-base text-text-secondary placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-text-primary focus:border-transparent transition"
                />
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
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-background-light dark:bg-background px-3 py-2 text-sm md:text-base text-text-secondary placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-text-primary focus:border-transparent transition resize-none"
                />
              </div>

              <button
                type="button"
                className="inline-flex items-center rounded-lg bg-text-primary text-white px-4 py-2 text-sm md:text-base font-semibold shadow-md hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-text-primary focus:ring-offset-background transition"
              >
                Send message
              </button>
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
              {CONTACT_CHANNELS.map(({ label, value, href, icon: Icon, colorClass }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                    className="group flex items-center gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-background dark:bg-background-light/5 px-4 py-3 hover:border-text-primary/40 hover:bg-text-primary/5 transition-colors"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-background dark:bg-background-light/5 group-hover:scale-105 transition-transform">
                      <Icon className={`h-5 w-5 ${colorClass}`} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate text-sm md:text-base font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                        {value}
                      </span>
                    </div>
                    <HiOutlineChevronRight className="h-4 w-4 shrink-0 text-slate-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
