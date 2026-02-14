"use client"
import React, { useEffect, useState } from "react";

type Props = {
    phrases?: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseBeforeDelete?: number;
    pauseBetweenPhrases?: number;
    className?: string;
}
const TypingText = ({
  phrases = ["Welcome to My Portfolio", "Hello", "你好", "Bonjour", "Hola", "こんにちは", "안녕하세요", "مرحبا"],
  typingSpeed = 120,
  deletingSpeed = 60,
  pauseBeforeDelete = 1200,
  pauseBetweenPhrases = 400,
  className = "text-6xl font-bold mb-6 dark:text-text-primary",
}: Props) => {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeoutId;
    const fullText = phrases[index % phrases.length];

    if (!isDeleting && displayed === fullText) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseBeforeDelete);
    } else if (isDeleting && displayed === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, pauseBetweenPhrases);
    } else {
      const isTyping = !isDeleting;
      const speed = isTyping ? typingSpeed : deletingSpeed;
      timeoutId = setTimeout(() => {
        setDisplayed((prev) => {
          if (isTyping) return fullText.slice(0, prev.length + 1);
          return fullText.slice(0, prev.length - 1);
        });
      }, speed);
    }

    return () => clearTimeout(timeoutId);
  }, [displayed, isDeleting, index, phrases, typingSpeed, deletingSpeed, pauseBeforeDelete, pauseBetweenPhrases]);

  return (
    <div className={`inline-flex items-center ${className}`}>
      <span className="whitespace-pre">{displayed}</span>
      <span className="ml-1 h-16 border-r-2 border-current animate-pulse" aria-hidden="true"></span>
    </div>
  );
}

export default TypingText;