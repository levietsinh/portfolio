import Image from "next/image";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full mt-4 mx-auto px-12 border-t border-slate-200 dark:border-slate-800 py-8 md:py-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo-orange.png"
            alt="Sinh Le"
            width={40}
            height={40}
          />
          <div className="space-y-1">
            <p className="text-base md:text-lg font-medium text-text-primary">
              Sinh Le
            </p>
            <p className="text-sm md:text-base text-text-secondary">
              &copy; {year} All rights reserved.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <p className="text-sm font-medium tracking-wide text-text-secondary uppercase">
            Contact with me
          </p>
          <div className="grid grid-cols-2 gap-6 md:gap-6 text-sm md:text-base">
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4 md:h-5 md:w-5"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M13.5 22v-7h2.25a.75.75 0 0 0 .74-.63l.38-2.5A.75.75 0 0 0 16.13 11H13.5V9c0-.83.17-1.16 1.22-1.16h1.16a.75.75 0 0 0 .75-.75V4.9a.75.75 0 0 0-.7-.75c-.47-.03-1.3-.07-2.13-.07-2.4 0-3.98 1.46-3.98 4.14V11H7.5a.75.75 0 0 0-.75.75v2.5c0 .41.34.75.75.75h1.42v7A.75.75 0 0 0 9.67 22h3.08a.75.75 0 0 0 .75-.75Z"
                />
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4 md:h-5 md:w-5"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M6.09 6.75A2.09 2.09 0 1 1 6.1 2.57a2.09 2.09 0 0 1 0 4.18ZM4.25 8.5h3.7V21h-3.7ZM10 8.5h3.54v1.71h.05c.49-.93 1.69-1.9 3.48-1.9 3.72 0 4.4 2.45 4.4 5.64V21h-3.7v-5.43c0-1.3-.03-2.98-1.82-2.98-1.82 0-2.1 1.42-2.1 2.88V21H10Z"
                />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4 md:h-5 md:w-5"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M4 6.75A2.75 2.75 0 0 1 6.75 4h10.5A2.75 2.75 0 0 1 20 6.75v10.5A2.75 2.75 0 0 1 17.25 20H6.75A2.75 2.75 0 0 1 4 17.25Zm2.97.25a.75.75 0 0 0-.44.14l4.7 3.52a1.25 1.25 0 0 0 1.54 0l4.7-3.52a.75.75 0 0 0-.44-.14Z"
                />
              </svg>
              <span>Email</span>
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-4 w-4 md:h-5 md:w-5"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M12 2a9.77 9.77 0 0 0-3.09 19c.49.09.67-.21.67-.47v-1.65c-2.74.6-3.32-1.32-3.32-1.32a2.61 2.61 0 0 0-1.09-1.44c-.89-.61.07-.6.07-.6a2.07 2.07 0 0 1 1.51 1 2.1 2.1 0 0 0 2.86.82 2.12 2.12 0 0 1 .63-1.32C8 14.7 5.62 13.8 5.62 10.2a3.8 3.8 0 0 1 1-2.63 3.52 3.52 0 0 1 .1-2.6s.83-.27 2.73 1a9.37 9.37 0 0 1 5 0c1.9-1.29 2.73-1 2.73-1a3.52 3.52 0 0 1 .1 2.6 3.8 3.8 0 0 1 1 2.63c0 3.61-2.39 4.5-4.67 4.74a2.39 2.39 0 0 1 .68 1.86v2.76c0 .27.18.57.68.47A9.77 9.77 0 0 0 12 2Z"
                />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
