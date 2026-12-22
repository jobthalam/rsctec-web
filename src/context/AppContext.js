"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
} from "react";

const HERO_VIDEO_PATH = "/hero-video-1.mp4";

const AppContext = createContext({
  isVideoLoaded: false,
  setVideoLoaded: () => {},
  heroVideoUrl: null,
  videoLoadProgress: 0,
  videoLoadError: false,
  preloadHeroVideo: () => Promise.resolve(null),
  isPreloaderDone: false,
  setPreloaderDone: () => {},
  enquiryModal: { isOpen: false, subject: "" },
  openEnquiryModal: () => {},
  closeEnquiryModal: () => {},
  trainingModal: { isOpen: false, courseTitle: "" },
  openTrainingModal: () => {},
  closeTrainingModal: () => {},
  cookieModalView: null,
  openCookiePreferences: () => {},
  closeCookiePreferences: () => {},
});

export function AppProvider({ children }) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [heroVideoUrl, setHeroVideoUrl] = useState(null);
  const [videoLoadProgress, setVideoLoadProgress] = useState(0);
  const [videoLoadError, setVideoLoadError] = useState(false);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const preloadPromiseRef = useRef(null);
  const blobUrlRef = useRef(null);

  const [enquiryModal, setEnquiryModal] = useState({
    isOpen: false,
    subject: "",
  });
  const [trainingModal, setTrainingModal] = useState({
    isOpen: false,
    courseTitle: "",
  });
  const [cookieModalView, setCookieModalView] = useState(null);

  const setVideoLoaded = useCallback((loaded = true) => {
    setIsVideoLoaded(loaded);
  }, []);

  const setPreloaderDone = useCallback((done = true) => {
    setIsPreloaderDone(done);
  }, []);

  const preloadHeroVideo = useCallback(() => {
    if (blobUrlRef.current) {
      return Promise.resolve(blobUrlRef.current);
    }
    if (preloadPromiseRef.current) {
      return preloadPromiseRef.current;
    }

    const promise = (async () => {
      try {
        const response = await fetch(HERO_VIDEO_PATH);
        if (!response.ok) {
          throw new Error(`Failed to fetch hero video: ${response.status}`);
        }

        const contentLength = Number(
          response.headers.get("content-length") || 0
        );
        let blob;

        if (response.body && typeof response.body.getReader === "function") {
          const reader = response.body.getReader();
          const chunks = [];
          let receivedBytes = 0;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            receivedBytes += value.length;
            if (contentLength > 0) {
              setVideoLoadProgress(
                Math.min(99, Math.round((receivedBytes / contentLength) * 100))
              );
            }
          }

          blob = new Blob(chunks, {
            type: response.headers.get("content-type") || "video/mp4",
          });
        } else {
          blob = await response.blob();
        }

        const objectUrl = URL.createObjectURL(blob);
        blobUrlRef.current = objectUrl;
        setVideoLoadProgress(100);
        setHeroVideoUrl(objectUrl);
        return objectUrl;
      } catch {
        setVideoLoadError(true);
        setVideoLoadProgress(100);
        return null;
      }
    })();

    preloadPromiseRef.current = promise;
    return promise;
  }, []);

  const openEnquiryModal = useCallback((subject = "") => {
    setEnquiryModal({
      isOpen: true,
      subject: typeof subject === "string" ? subject : "",
    });
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setEnquiryModal({ isOpen: false, subject: "" });
  }, []);

  const openTrainingModal = useCallback((courseTitle = "") => {
    setTrainingModal({
      isOpen: true,
      courseTitle: typeof courseTitle === "string" ? courseTitle : "",
    });
  }, []);

  const closeTrainingModal = useCallback(() => {
    setTrainingModal({ isOpen: false, courseTitle: "" });
  }, []);

  const openCookiePreferences = useCallback((view = "preferences") => {
    setCookieModalView(view === "parental" ? "parental" : "preferences");
  }, []);

  const closeCookiePreferences = useCallback(() => {
    setCookieModalView(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isVideoLoaded,
        setVideoLoaded,
        heroVideoUrl,
        videoLoadProgress,
        videoLoadError,
        preloadHeroVideo,
        isPreloaderDone,
        setPreloaderDone,
        enquiryModal,
        openEnquiryModal,
        closeEnquiryModal,
        trainingModal,
        openTrainingModal,
        closeTrainingModal,
        cookieModalView,
        openCookiePreferences,
        closeCookiePreferences,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
