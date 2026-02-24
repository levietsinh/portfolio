const HIGHLIGHTS = [
  "5+ years building web apps with React and modern toolchains.",
  "Comfortable with backend basics (Node, NestJS), databases and deployment.",
  "Passionate about performance, accessibility and delightful UX.",
];

const QUICK_FACTS = [
  { label: "Location", value: "Da Nang City, Vietnam" },
  { label: "Availability", value: "Open for freelance / remote" },
  {
    label: "Email",
    value: "levietsinh201194@gmail.com",
    href: "mailto:levietsinh201194@gmail.com",
  },
];

const AboutMe = () => {
  return (
    <section id="about-me" className="w-full mt-10">
      <div className="relative overflow-hidden border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background rounded-2xl shadow-md p-6 md:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-64 w-64 rounded-full bg-text-primary/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-slate-900/5 dark:bg-white/5 blur-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-8 md:gap-10 items-start">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              About me
            </h2>

            <p className="text-base md:text-lg text-text-secondary leading-relaxed">
              I&apos;m a frontend developer who loves clean code and good UX.
              I&apos;ve worked on small startups and mid-size teams building
              production apps. I make short videos under the channel{" "}
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-text-secondary underline decoration-slate-300 dark:decoration-slate-600 underline-offset-4 hover:decoration-text-primary hover:text-text-primary transition-colors"
              >
                Sinh Le
              </a>
            </p>

            <ul className="mt-5 space-y-3" aria-label="Highlights">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="group flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-background dark:bg-background-light/5 group-hover:border-text-primary/50 group-hover:bg-text-primary/10 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className="h-4 w-4 text-text-primary"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M9.55 18.2a.75.75 0 0 1-.53-.22l-4.1-4.1a.75.75 0 1 1 1.06-1.06l3.57 3.57 8.56-8.56a.75.75 0 1 1 1.06 1.06l-9.09 9.09a.75.75 0 0 1-.53.22Z"
                      />
                    </svg>
                  </span>
                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="relative">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-background-light/70 dark:bg-background/60 backdrop-blur p-5 md:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base md:text-lg font-semibold text-text-secondary">
                  Quick facts
                </h3>
                <span className="inline-flex items-center gap-2 rounded-full border border-text-primary/25 bg-text-primary/10 px-2.5 py-1 text-xs font-semibold text-text-primary shadow-sm dark:border-text-primary/35 dark:bg-text-primary/15">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-text-primary"
                  />
                  Available
                </span>
              </div>

              <dl className="mt-4 space-y-4">
                {QUICK_FACTS.map(({ label, value, href }) => (
                  <div key={label} className="space-y-1">
                    <dt className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
                      {label}
                    </dt>
                    <dd className="text-sm md:text-base text-text-secondary">
                      {href ? (
                        <a
                          href={href}
                          className="text-slate-600 dark:text-slate-300 hover:text-text-primary transition-colors break-all"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-slate-600 dark:text-slate-300">
                          {value}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {["React", "TypeScript", "Tailwind", "Next.js"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-800 bg-background dark:bg-background-light/5 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-text-primary/50 hover:bg-text-primary/10 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
