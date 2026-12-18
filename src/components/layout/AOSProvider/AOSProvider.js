"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import { useApp } from "@/context/AppContext";
import styles from "./AOSProvider.module.scss";

const MIN_PRELOADER_MS = 400;
const VIDEO_PRELOAD_SAFETY_MS = 25000;

export default function AOSProvider({ children }) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const {
    isVideoLoaded,
    videoLoadError,
    preloadHeroVideo,
    setPreloaderDone,
  } = useApp();

  const [minTimePassed, setMinTimePassed] = useState(false);
  const [safetyTimeout, setSafetyTimeout] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const isLoading =
    !minTimePassed ||
    (isHomePage && !isVideoLoaded && !videoLoadError && !safetyTimeout);

  // Initialize AOS and start full hero video preload on home route
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 50,
      delay: 50,
    });

    if (isHomePage) {
      preloadHeroVideo();
    }

    const minTimer = setTimeout(() => {
      setMinTimePassed(true);
    }, MIN_PRELOADER_MS);

    const safetyTimer = isHomePage
      ? setTimeout(() => {
          setSafetyTimeout(true);
        }, VIDEO_PRELOAD_SAFETY_MS)
      : null;

    return () => {
      clearTimeout(minTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, [isHomePage, preloadHeroVideo]);

  // Dismiss preloader overlay once loading conditions are satisfied
  useEffect(() => {
    if (isLoading) return;

    const revealTimer = setTimeout(() => {
      setPreloaderDone(true);
    }, 50);

    const removeTimer = setTimeout(() => {
      setIsHidden(true);
      if (typeof AOS.refreshHard === "function") {
        AOS.refreshHard();
      } else {
        AOS.refresh();
      }
    }, 550);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(removeTimer);
    };
  }, [isLoading, setPreloaderDone]);

  // Re-trigger AOS refresh whenever the route changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof AOS.refreshHard === "function") {
        AOS.refreshHard();
      } else {
        AOS.refresh();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {!isHidden && (
        <div
          className={`${styles.preloader} ${!isLoading ? styles.hide : ""}`}
          role="status"
          aria-live="polite"
          aria-label="Loading RS Consulting"
        >
          <div className={styles.loaderWrapper}>
            <div className={styles.spinner} aria-hidden="true" />
            <Image
              src="/logo/logo-shield.png"
              alt="RS Consulting"
              width={48}
              height={62}
              priority
              className={styles.logoImg}
            />
          </div>
        </div>
      )}

      {children}
    </>
  );
}
