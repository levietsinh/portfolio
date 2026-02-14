"use client";
import React from "react";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";
import Image from "next/image";
const Header = () => {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="flex flex-row justify-between items-center px-8 py-6 border-b border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background">
      <div className="flex flex-row items-center gap-2">
        <Image
          src="/images/logo-orange.png"
          alt="Logo"
          width={40}
          height={40}
        />
        <h1 className="text-2xl font-semibold text-text-secondary dark:text-text-primary">
          Sinh Le
        </h1>
      </div>

      <nav>
        <ul className="flex flex-row gap-32">
          <li>
            <a
              href="#about"
              className="text-xl font-medium text-text-secondary dark:text-text-secondary hover:text-text-primary dark:hover:text-text-primary transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="text-xl font-medium text-text-secondary dark:text-text-secondary hover:text-text-primary dark:hover:text-text-primary transition-colors"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-xl font-medium text-text-secondary dark:text-text-secondary hover:text-text-primary dark:hover:text-text-primary transition-colors"
              onClick={handleScrollToContact}
            >
              Contact
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="text-xl font-medium text-text-secondary dark:text-text-secondary hover:text-text-primary dark:hover:text-text-primary transition-colors"
            >
              Blog
            </a>
          </li>
        </ul>
      </nav>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;
