"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./FloatingActions.module.scss";
import Button from "@/components/ui/Button/Button";
import { COMPANY_INFO } from "@/constants/constants";

const SCROLL_THRESHOLD = 300;

export default function FloatingActions() {
  const pathname = usePathname();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setShowScrollTop(currentScrollY > SCROLL_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={styles.floatingStack} aria-label="Quick actions">
      <button
        type="button"
        onClick={handleScrollToTop}
        className={`${styles.scrollTopBtn} ${
          showScrollTop ? styles.visible : ""
        }`}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <i className="fas fa-arrow-up" aria-hidden="true" />
      </button>

      <Button
        href={COMPANY_INFO.whatsappUrl}
        variant="whatsapp"
        className={styles.whatsappBtn}
      >
        <i className={`fab fa-whatsapp ${styles.whatsappIcon}`} aria-hidden="true" />
        <span className={styles.srOnly}>Chat on WhatsApp</span>
      </Button>
    </div>
  );
}
