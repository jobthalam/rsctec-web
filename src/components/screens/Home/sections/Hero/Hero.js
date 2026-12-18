"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container/Container";
import { useApp } from "@/context/AppContext";
import styles from "./Hero.module.scss";

const HERO_FALLBACK_VIDEO = "/hero-video-1.mp4";
const GESTURE_EVENTS = ["touchstart", "touchend", "scroll", "click"];

const SLIDES = [
  {
    id: 1,
    subtitle: null,
    title: "Resilient Cybersecurity & Data Privacy for Regulated Enterprises",
    description:
      "Backed by 40+ years of leadership across business verticals including banking and finance, we engineer the technical controls that stop breaches and offer advisory services to help align with evolving regulatory requirements around information security and data privacy",
    primaryCta: {
      label: "GET STARTED",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore Solutions",
      href: "/solutions",
    },
  },
];

export default function Hero() {
  const [currentSlide] = useState(0);
  const videoRef = useRef(null);
  const {
    heroVideoUrl,
    videoLoadError,
    preloadHeroVideo,
    setVideoLoaded,
    isPreloaderDone,
    openEnquiryModal,
  } = useApp();

  const videoSrc =
    heroVideoUrl || (videoLoadError ? HERO_FALLBACK_VIDEO : undefined);

  const handleVideoReady = () => {
    if (videoSrc) {
      setVideoLoaded(true);
    }
  };

  useEffect(() => {
    preloadHeroVideo();
  }, [preloadHeroVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    // Fix iOS WebKit autoplay requirement: defaultMuted must be true
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    let cleanupUnlock = null;

    const startPlayback = () => {
      const playPromise = video.play();
      if (playPromise === undefined) return;

      playPromise.catch(() => {
        // iOS Low Power Mode / gesture restriction fallback
        const cleanup = () => {
          GESTURE_EVENTS.forEach((evt) =>
            window.removeEventListener(evt, unlock)
          );
        };
        const unlock = () => {
          video.play().catch(() => {});
          cleanup();
        };

        cleanupUnlock = cleanup;
        GESTURE_EVENTS.forEach((evt) =>
          window.addEventListener(evt, unlock, { once: true, passive: true })
        );
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && video.paused) {
        video.play().catch(() => {});
      }
    };

    if (video.readyState >= 3) {
      setVideoLoaded(true);
    }

    startPlayback();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (cleanupUnlock) cleanupUnlock();
    };
  }, [videoSrc, setVideoLoaded]);

  const handleVideoEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <section className={styles.hero}>
      <video
        ref={videoRef}
        className={styles.bgVideo}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/cyberguard/bg-home5.jpg"
        onCanPlay={handleVideoReady}
        onCanPlayThrough={handleVideoReady}
        onPlaying={handleVideoReady}
        onError={handleVideoReady}
        onEnded={handleVideoEnded}
      />
      <div className={styles.videoOverlay} />
      <div className={styles.overlay} />

      <Container className={styles.container}>
        <div className={styles.fadeWrapper}>
          {SLIDES.map((slide, idx) => {
            const isActive = currentSlide === idx;
            const shouldAnimate = isActive && isPreloaderDone;
            const words = slide.title.split(" ");
            return (
              <div
                key={slide.id}
                className={`${styles.slide} ${shouldAnimate ? styles.activeSlide : ""}`}
                aria-hidden={!isActive}
              >
                <div
                  key={shouldAnimate ? `${slide.id}-active` : `${slide.id}-idle`}
                  className={styles.content}
                >
                  {slide.subtitle && (
                    <div className={styles.subtitleWrapper}>
                      <span className={styles.subtitle}>{slide.subtitle}</span>
                    </div>
                  )}

                  <h1 className={styles.title}>
                    {words.map((word, wIdx) => (
                      <React.Fragment key={wIdx}>
                        <span className={styles.word}>{word}</span>
                        {wIdx < words.length - 1 ? " " : ""}
                      </React.Fragment>
                    ))}
                  </h1>

                  <p className={styles.description}>{slide.description}</p>

                  <div className={styles.ctaRow}>
                    <button
                      type="button"
                      onClick={() => openEnquiryModal("Get Started")}
                      className={styles.primaryBtn}
                    >
                      {slide.primaryCta.label}
                    </button>
                    <Link
                      href={slide.secondaryCta.href}
                      className={styles.secondaryBtn}
                    >
                      {slide.secondaryCta.label}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
