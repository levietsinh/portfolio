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

  const handleScrollToSkills = () => {
    const skillsSection = document.getElementById("skills");
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToHome = () => {
    const homeSection = document.getElementById("home");
    if (homeSection) {
      homeSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 flex flex-row justify-between items-center px-6 md:px-8 py-4 md:py-6 border-b border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background/80 backdrop-blur-md">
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
              href="#home"
              className="text-xl font-medium text-text-secondary dark:text-text-secondary hover:text-text-primary dark:hover:text-text-primary transition-colors"
              onClick={handleScrollToHome}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="text-xl font-medium text-text-secondary dark:text-text-secondary hover:text-text-primary dark:hover:text-text-primary transition-colors"
              onClick={handleScrollToAbout}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className="text-xl font-medium text-text-secondary dark:text-text-secondary hover:text-text-primary dark:hover:text-text-primary transition-colors"
              onClick={handleScrollToSkills}
            >
              Skills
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
        </ul>
      </nav>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;
