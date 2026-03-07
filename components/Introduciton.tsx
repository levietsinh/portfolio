"use client";
import Image from "next/image";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import TypingText from "@/components/common/TypingText";
import Button from "./common/Button";

const Introduction = () => {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenCV = () => {
    window.open("https://levietsinh.github.io/cv/", "_blank", "noopener,noreferrer");
  };

  return (
    <div id="home" className="w-full mt-6">
      <div className="border border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background p-6 md:p-10 rounded-2xl shadow-lg flex flex-col md:flex-row gap-8 md:gap-12">
        <div className="flex flex-col justify-between p-10">
          <div>
            <TypingText />
            <p className="text-2xl text-text-secondary mt-4">
              Hi, I am Lê Viết Sinh, a passionate developer specializing in
              building web applications. Explore my projects and get in touch!
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button label="Get In Touch" onClick={handleScrollToContact} />
            <Button label="View my CV" onClick={handleOpenCV} />
          </div>
          <div>
            <p className="text-2xl mb-6 font-bold dark:text-white">
              @levietsinh
            </p>
            <div className="flex gap-4 items-end">
              <a
                href="https://www.facebook.com/levietsinh201194/"
                target="_blank"
                className=""
              >
                <FaFacebookF className="text-text-secondary dark:text-text-secondary hover:text-text-primary transition-colors" size={28} />
              </a>
              <a href="https://www.instagram.com/" target="_blank" className="">
                <FaInstagram className="text-text-secondary dark:text-text-secondary hover:text-text-primary transition-colors" size={28} />
              </a>
              <a href="https://www.tiktok.com" target="_blank" className="">
                <FaTiktok className="text-text-secondary dark:text-text-secondary hover:text-text-primary transition-colors" size={28} />
              </a>
              <a
                href="https://www.linkedin.com/in/sinh-le-viet/"
                className=""
                target="_blank"
              >
                <FaLinkedin className="text-text-secondary dark:text-text-secondary hover:text-text-primary transition-colors" size={28} />
              </a>
            </div>
          </div>
        </div>
        <Image
          src="/images/avatar-2.jpeg"
          alt="Avatar"
          width={500}
          height={500}
          className="ml-auto"
          style={{ borderRadius: "8px" }}
        />
      </div>
    </div>
  );
};
export default Introduction;
