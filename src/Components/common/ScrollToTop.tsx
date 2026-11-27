"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [showTopBtn, setShowTopBtn] = useState<boolean>(false);

  useEffect(() => {
    const handleShowBtn = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", handleShowBtn, { passive: true });
    return () => window.removeEventListener("scroll", handleShowBtn);
  }, []);

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Sits under the chat bubble, which moves up to make room (see ChatWidget)
  return showTopBtn ? (
    <button
      onClick={goToTop}
      className="glass fixed bottom-4 right-4 z-[5000] grid h-12 w-12 place-items-center rounded-full bg-canvas/90 text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
      aria-label="Scroll back to top"
      title="Scroll back to top"
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
    </button>
  ) : null;
};
export default ScrollToTop;
