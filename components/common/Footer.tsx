/* eslint-disable jsx-a11y/anchor-is-valid */
"use client";

import Image from "next/image";
import Button from "./Button";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full mt-10 border-t border-slate-800/80 bg-transparent px-6 py-10 md:mt-16 md:px-12 md:py-12">
      <div className="mx-auto flex w-full flex-col gap-10">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2.1fr)_minmax(0,1.2fr)_minmax(0,1.7fr)]">
          {/* Left: profile + socials */}
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <Image
                src="/images/logo-orange.png"
                alt="Logo"
                width={48}
                height={48}
                className="rounded-xl"
              />
              <div className="space-y-1.5">
                <p className="text-base font-semibold text-text-primary md:text-lg">
                  Sinh Le
                </p>
                <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
                  Building fast, scalable and beautiful web interfaces with
                  modern technologies.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-secondary">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M12 2a9.77 9.77 0 0 0-3.09 19c.49.09.67-.21.67-.47v-1.65c-2.74.6-3.32-1.32-3.32-1.32a2.61 2.61 0 0 0-1.09-1.44c-.89-.61.07-.6.07-.6a2.07 2.07 0 0 1 1.51 1 2.1 2.1 0 0 0 2.86.82 2.12 2.12 0 0 1 .63-1.32C8 14.7 5.62 13.8 5.62 10.2a3.8 3.8 0 0 1 1-2.63 3.52 3.52 0 0 1 .1-2.6s.83-.27 2.73 1a9.37 9.37 0 0 1 5 0c1.9-1.29 2.73-1 2.73-1a3.52 3.52 0 0 1 .1 2.6 3.8 3.8 0 0 1 1 2.63c0 3.61-2.39 4.5-4.67 4.74a2.39 2.39 0 0 1 .68 1.86v2.76c0 .27.18.57.68.47A9.77 9.77 0 0 0 12 2Z"
                  />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M6.09 6.75A2.09 2.09 0 1 1 6.1 2.57a2.09 2.09 0 0 1 0 4.18ZM4.25 8.5h3.7V21h-3.7ZM10 8.5h3.54v1.71h.05c.49-.93 1.69-1.9 3.48-1.9 3.72 0 4.4 2.45 4.4 5.64V21h-3.7v-5.43c0-1.3-.03-2.98-1.82-2.98-1.82 0-2.1 1.42-2.1 2.88V21H10Z"
                  />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M21.6 7.2a2.38 2.38 0 0 0-1.67-1.68C18.26 5 12 5 12 5s-6.26 0-7.93.52A2.38 2.38 0 0 0 2.4 7.2 24.85 24.85 0 0 0 2 12a24.85 24.85 0 0 0 .4 4.8 2.38 2.38 0 0 0 1.67 1.68C5.74 19 12 19 12 19s6.26 0 7.93-.52a2.38 2.38 0 0 0 1.67-1.68A24.85 24.85 0 0 0 22 12a24.85 24.85 0 0 0-.4-4.8ZM10.4 14.5v-5l4.2 2.5Z"
                  />
                </svg>
                YouTube
              </a>
            </div>
          </div>

          {/* Middle: navigation */}
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-text-secondary/80">
              Navigation
            </p>
            <nav className="flex flex-col gap-2 text-sm text-text-secondary">
              <a href="#projects" className="transition-colors hover:text-text-primary">
                Projects
              </a>
              <a href="#about" className="transition-colors hover:text-text-primary">
                About
              </a>
              <a href="#skills" className="transition-colors hover:text-text-primary">
                Skills
              </a>
              <a href="#contact" className="transition-colors hover:text-text-primary">
                Contact
              </a>
            </nav>
          </div>

          {/* Right: call to action */}
          <div className="space-y-4 md:text-right">
            <p className="text-base font-semibold text-text-primary md:text-lg">
              Let&apos;s build something
            </p>
            <p className="text-sm leading-relaxed text-text-secondary">
              Interested in working together or have a project in mind?
            </p>
            <div className="pt-1 md:justify-end md:flex">
              <Button
                label="Get in touch"
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-slate-800/70 pt-6 text-[11px] text-text-secondary/80 md:flex-row md:items-center md:justify-between">
          <p className="flex-1 text-center">
            &copy; {year} Sinh Le. Crafted with React &amp; Tailwind.
          </p>

          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-black/20 px-3 py-1 text-[11px] font-medium text-text-secondary transition-colors hover:border-text-primary hover:text-text-primary"
          >
            <span className="text-xs">↑</span>
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
