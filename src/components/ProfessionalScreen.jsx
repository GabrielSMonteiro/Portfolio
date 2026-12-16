import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  PROFILE_INFO,
  PROJECT_CATEGORIES,
  PROJECTS,
  FEATURED_PROJECTS,
} from "../constants";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const DEFAULT_THEME = {
  surface: "#f7f6f2",
  accent: "#c85226",
  softBg: "rgba(200, 82, 38, 0.09)",
  glow: "rgba(200, 82, 38, 0.11)",
};

const ARCHIVE_THEME = {
  surface: "#f6f3ec",
  accent: "#b84a20",
  softBg: "rgba(184, 74, 32, 0.09)",
  glow: "rgba(184, 74, 32, 0.10)",
};

const TRAJECTORY_THEME = {
  surface: "#f3f1eb",
  accent: "#2563a8",
  softBg: "rgba(37, 99, 168, 0.09)",
  glow: "rgba(37, 99, 168, 0.10)",
};

const RevealLine = ({ children, delay = 0, className = "" }) => (
  <span className={`block overflow-hidden ${className}`}>
    <motion.span
      className="block"
      initial={{ y: "108%", opacity: 0 }}
      animate={{ y: "0%", opacity: 1 }}
      transition={{ duration: 0.85, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.span>
  </span>
);

/* Subtle magnetic spring wrapper for primary buttons */
const MagneticAction = ({ children, className = "" }) => {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(relX * 5);
    rawY.set(relY * 4);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* ============================================================
   1. BROWSER WALKTHROUGH VIDEO MOCKUP (Playwright recordings)
   ============================================================ */
const BrowserVideoShowcase = ({ project, accent }) => {
  const { visual, name } = project;
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const shouldLoad = useInView(containerRef, { once: true, margin: "360px 0px" });
  const isInView = useInView(containerRef, { margin: "-80px" });
  const [activeTab, setActiveTab] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const mp4Src = visual.video?.endsWith(".webm")
    ? visual.video.replace(/\.webm$/, ".mp4")
    : null;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || activeTab !== 0 || !shouldLoad) return;
    if (isInView && !paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isInView, paused, activeTab, shouldLoad, videoReady]);

  const tabs = [
    { label: "Navegação", kind: "video" },
    ...(visual.extraTabs || []).map((t) => ({ ...t, kind: "image" })),
  ];

  const currentTab = tabs[activeTab] || tabs[0];

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl overflow-hidden bg-white border border-[#161614]/10 shadow-[0_24px_60px_-24px_rgba(22,22,20,0.22)] hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-22px_rgba(22,22,20,0.28)] transition-all duration-500 ease-out"
    >
      {/* Clean browser window bar */}
      <div className="h-10 px-3 sm:px-4 bg-[#f5f3ed] border-b border-[#161614]/10 flex items-center justify-between gap-2 sm:gap-3">
        <div className="hidden xs:flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e36c5b]/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#eab74f]/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#5cb874]/70" />
        </div>

        <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-md bg-white/90 border border-[#161614]/10 text-center truncate">
          <span className="font-mono-code text-[11px] text-[#5e5c55]">
            {visual.domain}
          </span>
        </div>

        <div className="shrink-0">
          {activeTab === 0 ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="font-mono-code text-[10px] uppercase tracking-wider text-[#5e5c55] hover:text-[#161614] px-2.5 py-0.5 rounded border border-[#161614]/10 bg-white/80 hover:bg-white transition-colors"
            >
              {!videoReady && shouldLoad ? "Carregando" : paused ? "Play" : "Pausar"}
            </button>
          ) : (
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#8d8a80]">
              Foto
            </span>
          )}
        </div>
      </div>

      {/* Viewport */}
      <div className="relative w-full aspect-[16/10] bg-[#f2f0ea] overflow-hidden">
        {currentTab.kind === "video" ? (
          <>
            {visual.poster && (
              <img
                src={visual.poster}
                alt={`Prévia de ${name}`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            {shouldLoad && (
              <video
                ref={videoRef}
                poster={visual.poster}
                muted
                loop
                playsInline
                preload="auto"
                onCanPlay={() => setVideoReady(true)}
                onLoadedData={() => setVideoReady(true)}
                className={`relative z-10 w-full h-full object-cover transition-opacity duration-500 ${
                  videoReady ? "opacity-100" : "opacity-0"
                }`}
              >
                <source src={visual.video} type="video/webm" />
                {mp4Src && <source src={mp4Src} type="video/mp4" />}
              </video>
            )}
          </>
        ) : (
          <motion.img
            key={currentTab.src}
            src={currentTab.src}
            alt={`${name} (${currentTab.label})`}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="w-full h-full object-contain bg-[#121210]"
          />
        )}
      </div>

      {tabs.length > 1 && (
        <div className="px-4 py-2.5 bg-white/90 border-t border-[#161614]/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {tabs.map((tab, i) => {
              const active = i === activeTab;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActiveTab(i)}
                  style={active ? { backgroundColor: accent, color: "#fff" } : undefined}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono-code transition-all duration-300 ${
                    active
                      ? "shadow-sm"
                      : "text-[#5e5c55] hover:text-[#161614] bg-[#f7f6f2] border border-[#161614]/10 hover:border-[#161614]/25"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono-code text-[10px] text-[#8d8a80]">
            {activeTab === 0 ? "Gravação do site" : "Registro real"}
          </span>
        </div>
      )}
    </div>
  );
};

/* ============================================================
   2. MULTI-PHONE ANIMATED SHOWCASE (BeeGe Mobile App)
   ============================================================ */
const PhoneReelShowcase = ({ project, accent }) => {
  const { visual, name } = project;
  const screens = visual.screens || [];
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, { margin: "-60px" });

  useEffect(() => {
    if (!autoPlay || !isInView || screens.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % screens.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [autoPlay, isInView, screens.length]);

  const prevIdx = (index - 1 + screens.length) % screens.length;
  const nextIdx = (index + 1) % screens.length;

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
      className="w-full rounded-2xl overflow-hidden border border-[#161614]/10 bg-gradient-to-br from-[#ede7f7] via-[#f6f3fb] to-[#ebe5f5] shadow-[0_24px_60px_-24px_rgba(22,22,20,0.22)] hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-22px_rgba(109,66,199,0.22)] transition-all duration-500 ease-out"
    >
      <div className="relative h-[380px] sm:h-[430px] flex items-center justify-center px-6 pt-6 pb-4 overflow-hidden">
        <button
          type="button"
          onClick={() => setIndex(prevIdx)}
          aria-label="Tela anterior"
          className="hidden sm:block absolute left-6 lg:left-8 w-[140px] lg:w-[155px] aspect-[9/19.2] rounded-[24px] p-1.5 bg-[#1e1d1b] shadow-lg opacity-60 hover:opacity-90 -rotate-6 hover:-rotate-3 scale-90 hover:scale-95 transition-all duration-500 cursor-pointer overflow-hidden"
        >
          <img
            src={screens[prevIdx]?.src}
            alt={screens[prevIdx]?.label}
            className="w-full h-full object-cover object-top rounded-[19px]"
          />
        </button>

        <button
          type="button"
          onClick={() => setIndex(nextIdx)}
          aria-label="Próxima tela"
          className="hidden sm:block absolute right-6 lg:right-8 w-[140px] lg:w-[155px] aspect-[9/19.2] rounded-[24px] p-1.5 bg-[#1e1d1b] shadow-lg opacity-60 hover:opacity-90 rotate-6 hover:rotate-3 scale-90 hover:scale-95 transition-all duration-500 cursor-pointer overflow-hidden"
        >
          <img
            src={screens[nextIdx]?.src}
            alt={screens[nextIdx]?.label}
            className="w-full h-full object-cover object-top rounded-[19px]"
          />
        </button>

        <div className="relative z-10 w-[180px] sm:w-[198px] aspect-[9/19.2] rounded-[30px] p-[7px] bg-[#161614] shadow-[0_28px_50px_-14px_rgba(22,22,20,0.45)] border border-white/10">
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-white/20 z-20" />
          <div className="relative w-full h-full rounded-[23px] overflow-hidden bg-[#faf7f2]">
            <AnimatePresence mode="wait">
              <motion.img
                key={screens[index]?.src}
                src={screens[index]?.src}
                alt={`${name} (${screens[index]?.label})`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 bg-white/80 backdrop-blur-sm border-t border-[#161614]/10 flex flex-wrap items-center justify-center gap-1.5">
        {screens.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setIndex(i)}
              style={active ? { backgroundColor: accent, color: "#fff" } : undefined}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono-code transition-all duration-300 ${
                active
                  ? "shadow-sm"
                  : "text-[#5e5c55] hover:text-[#161614] bg-white border border-[#161614]/10 hover:border-[#161614]/25"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================
   3. RESEARCH & ARCHITECTURE VIEWER (DNA Fountain TCC)
   ============================================================ */
const ResearchDeckShowcase = ({ project, accent }) => {
  const { visual, name } = project;
  const slides = visual.slides || [];
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const deckRef = useRef(null);
  const isInView = useInView(deckRef, { margin: "-60px" });

  useEffect(() => {
    if (!autoPlay || !isInView || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [autoPlay, isInView, slides.length]);

  return (
    <div
      ref={deckRef}
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
      className="w-full rounded-2xl overflow-hidden border border-[#161614]/10 bg-[#e5f0ea] shadow-[0_24px_60px_-24px_rgba(22,22,20,0.2)] hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-22px_rgba(31,122,92,0.2)] transition-all duration-500 ease-out"
    >
      <div className="px-4 py-2.5 bg-white/80 border-b border-[#161614]/10 flex items-center justify-between gap-2">
        <span className="font-mono-code text-[11px] text-[#5e5c55]">
          Figura {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </span>
        <span
          style={{ color: accent }}
          className="font-mono-code text-[11px] font-medium"
        >
          {slides[index]?.label}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="relative w-full aspect-[16/10] rounded-xl bg-white border border-[#161614]/10 shadow-sm overflow-hidden flex items-center justify-center p-3">
          <AnimatePresence mode="wait">
            <motion.img
              key={slides[index]?.src}
              src={slides[index]?.src}
              alt={`${name} (${slides[index]?.label})`}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.015 }}
              transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
              className="w-full h-full object-contain"
            />
          </AnimatePresence>
        </div>
      </div>

      <div className="px-4 py-3 bg-white/90 border-t border-[#161614]/10 flex flex-wrap items-center justify-center gap-1.5">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setIndex(i)}
              style={active ? { backgroundColor: accent, color: "#fff" } : undefined}
              className={`px-3 py-1 rounded-full text-[11px] font-mono-code transition-all duration-300 ${
                active
                  ? "shadow-sm"
                  : "text-[#5e5c55] hover:text-[#161614] bg-white border border-[#161614]/10 hover:border-[#161614]/25"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================
   4. HARDWARE & TEAM EDITORIAL GALLERY (BB8 & ESP32)
   ============================================================ */
const HardwareGalleryShowcase = ({ project, accent }) => {
  const { visual, name } = project;
  const items = visual.items || [];
  const [index, setIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInView(stageRef, { margin: "-80px" });
  const current = items[index] || items[0];
  const currentMp4 = current?.video?.endsWith(".webm")
    ? current.video.replace(/\.webm$/, ".mp4")
    : null;

  useEffect(() => {
    setVideoReady(false);
  }, [index]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || current?.kind !== "video") return;
    if (isInView) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isInView, current, videoReady]);

  return (
    <div
      ref={stageRef}
      className="w-full rounded-2xl overflow-hidden border border-[#161614]/10 bg-white shadow-[0_24px_60px_-24px_rgba(22,22,20,0.22)] hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-22px_rgba(22,22,20,0.28)] transition-all duration-500 ease-out"
    >
      <div
        className={`relative w-full aspect-[16/10] overflow-hidden ${
          current?.bg || "bg-[#161614]"
        }`}
      >
        <AnimatePresence mode="wait">
          {current?.kind === "video" ? (
            <motion.div
              key={current.video}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="relative w-full h-full"
            >
              {current.poster && (
                <img
                  src={current.poster}
                  alt={`Prévia de ${name}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <video
                ref={videoRef}
                poster={current.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onCanPlay={() => setVideoReady(true)}
                onLoadedData={() => setVideoReady(true)}
                className={`relative z-10 w-full h-full object-cover transition-opacity duration-500 ${
                  videoReady ? "opacity-100" : "opacity-0"
                }`}
              >
                <source src={current.video} type="video/webm" />
                {currentMp4 && <source src={currentMp4} type="video/mp4" />}
              </video>
            </motion.div>
          ) : (
            <motion.img
              key={current?.src}
              src={current?.src}
              alt={`${name} (${current?.label})`}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className={`w-full h-full ${
                current?.fit === "contain"
                  ? "object-contain p-2"
                  : `object-cover ${current?.position || "object-center"}`
              }`}
            />
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 py-3 bg-white/95 border-t border-[#161614]/10 space-y-2.5">
        {current?.caption && (
          <p className="text-xs text-[#5e5c55] leading-snug">
            {current.caption}
          </p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setIndex(i)}
                style={active ? { backgroundColor: accent, color: "#fff" } : undefined}
                className={`px-3 py-1 rounded-full text-[11px] font-mono-code transition-all duration-300 ${
                  active
                    ? "shadow-sm"
                    : "text-[#5e5c55] hover:text-[#161614] bg-[#f7f6f2] border border-[#161614]/10 hover:border-[#161614]/25"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const FeaturedVisual = ({ project, accent }) => {
  const type = project.visual?.type;
  if (type === "browser-video")
    return <BrowserVideoShowcase project={project} accent={accent} />;
  if (type === "phone-reel")
    return <PhoneReelShowcase project={project} accent={accent} />;
  if (type === "research-deck")
    return <ResearchDeckShowcase project={project} accent={accent} />;
  if (type === "hardware-gallery")
    return <HardwareGalleryShowcase project={project} accent={accent} />;
  return null;
};

/* ============================================================
   FEATURED PROJECT SECTION (with live scroll theme activation)
   ============================================================ */
const FeaturedRow = ({ project, index, onActivateTheme }) => {
  const rowRef = useRef(null);
  const isInFocus = useInView(rowRef, { margin: "-35% 0px -35% 0px" });
  const isReversed = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");
  const theme = project.theme || DEFAULT_THEME;
  const [hoveredTag, setHoveredTag] = useState(null);
  const [hoveredHighlight, setHoveredHighlight] = useState(null);
  const [titleHover, setTitleHover] = useState(false);

  useEffect(() => {
    if (isInFocus) {
      onActivateTheme(theme);
    }
  }, [isInFocus, theme, onActivateTheme]);

  return (
    <motion.article
      id={`projeto-${project.id}`}
      ref={rowRef}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
      className="relative py-12 sm:py-24 border-t border-[#161614]/10 scroll-mt-20"
    >
      {/* Subtle organic radial color aura behind each project */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full blur-3xl opacity-70 transition-opacity duration-700 ${
          isReversed ? "-left-24" : "-right-24"
        }`}
        style={{
          background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Text column */}
        <div
          className={`lg:col-span-5 space-y-5 ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono-code text-[#6d6a62]">
            <span className="inline-flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: theme.accent }}
              />
              {num} / {project.origin}
            </span>
            <span>{project.year}</span>
          </div>

          <div>
            <h3
              onMouseEnter={() => setTitleHover(true)}
              onMouseLeave={() => setTitleHover(false)}
              style={{ color: titleHover ? theme.accent : "#161614" }}
              className="font-serif-editorial text-3xl sm:text-[3rem] leading-[1.06] tracking-tight transition-all duration-300 ease-out hover:translate-x-1.5 cursor-default inline-block"
            >
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.name}
                </a>
              ) : (
                project.name
              )}
              <span
                className="block h-[2px] mt-1 rounded-full transition-all duration-500 ease-out"
                style={{
                  backgroundColor: theme.accent,
                  width: titleHover ? "100%" : "0%",
                  opacity: titleHover ? 0.75 : 0,
                }}
              />
            </h3>
            <p
              style={{ color: theme.accent }}
              className="text-sm font-medium mt-2"
            >
              {project.subtitle}
            </p>
          </div>

          <p className="text-[#4a4842] text-[15px] leading-relaxed">
            {project.description}
          </p>

          {/* Interactive hover-highlighted bullet items */}
          {project.highlights && (
            <ul className="space-y-1.5 pt-1 text-sm text-[#43423c]">
              {project.highlights.map((item, idx) => {
                const isHover = hoveredHighlight === idx;
                return (
                  <li
                    key={item}
                    onMouseEnter={() => setHoveredHighlight(idx)}
                    onMouseLeave={() => setHoveredHighlight(null)}
                    style={{
                      borderLeftColor: isHover
                        ? theme.accent
                        : "rgba(22, 22, 20, 0.16)",
                      backgroundColor: isHover ? theme.softBg : "transparent",
                    }}
                    className="border-l-2 pl-3.5 py-1.5 pr-2 rounded-r-lg transition-all duration-300 ease-out hover:translate-x-1 hover:text-[#161614] cursor-default"
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          )}

          {/* Tactile interactive tech tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => {
              const isTagHover = hoveredTag === tag;
              return (
                <span
                  key={tag}
                  onMouseEnter={() => setHoveredTag(tag)}
                  onMouseLeave={() => setHoveredTag(null)}
                  style={{
                    backgroundColor: isTagHover
                      ? theme.softBg
                      : "rgba(255, 255, 255, 0.65)",
                    borderColor: isTagHover
                      ? theme.accent
                      : "rgba(22, 22, 20, 0.10)",
                    color: isTagHover ? theme.accent : "#4e4c46",
                  }}
                  className="font-mono-code text-[11px] px-2.5 py-1 rounded-full border transition-all duration-300 hover:-translate-y-0.5 cursor-default"
                >
                  {tag}
                </span>
              );
            })}
          </div>

          {/* Actions with magnetic primary CTA */}
          <div className="pt-3 flex flex-wrap items-center gap-5">
            {project.liveUrl && (
              <MagneticAction>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: "#161614" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = theme.accent;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#161614";
                  }}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[#f7f6f2] text-sm font-medium transition-colors duration-300 shadow-sm"
                >
                  {project.liveLabel || "Abrir projeto"}
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </MagneticAction>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group editorial-link text-sm font-medium text-[#161614]"
              >
                {project.repoPlatform === "gitlab"
                  ? "Código no GitLab"
                  : "Código no GitHub"}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            )}
            {project.extraLinks?.map((extra) => (
              <a
                key={extra.url}
                href={extra.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs font-mono-code text-[#5e5c55] hover:text-[#161614]"
              >
                {extra.label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
          className={`lg:col-span-7 ${
            isReversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <FeaturedVisual project={project} accent={theme.accent} />
          {project.commitsLabel && (
            <p className="mt-3 text-right font-mono-code text-[11px] text-[#7a776e]">
              {project.commitsLabel}
            </p>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
};

/* ============================================================
   INTERACTIVE ARCHIVE ROW
   ============================================================ */
const ArchiveRow = ({ project, isOpen, onToggle }) => {
  const [galleryIdx, setGalleryIdx] = useState(0);

  const gallery = useMemo(() => {
    if (project.gallery?.length) return project.gallery;
    const single =
      project.thumbnail ||
      project.visual?.poster ||
      project.visual?.items?.[0]?.src ||
      project.visual?.slides?.[0]?.src ||
      project.visual?.screens?.[0]?.src;
    if (!single) return [];
    const contain =
      single.endsWith(".svg") ||
      Boolean(project.visual?.screens) ||
      Boolean(project.visual?.slides);
    return [{ label: project.name, src: single, contain }];
  }, [project]);

  const currentMedia = gallery[galleryIdx] || gallery[0];
  const hasMedia = gallery.length > 0;
  const rowAccent = project.theme?.accent || "#c85226";

  return (
    <div className="border-b border-[#161614]/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`relative w-full text-left py-4 sm:py-5 px-3 sm:px-4 sm:-mx-4 rounded-xl transition-all duration-300 grid grid-cols-12 gap-2.5 sm:gap-4 items-baseline group overflow-hidden ${
          isOpen ? "bg-white/80 shadow-sm" : "hover:bg-white/60"
        }`}
      >
        {/* Left animated accent bar */}
        <span
          style={{ backgroundColor: rowAccent }}
          className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-full transition-all duration-300 ${
            isOpen
              ? "opacity-100 scale-y-100"
              : "opacity-0 scale-y-0 group-hover:opacity-100 group-hover:scale-y-100"
          }`}
        />

        <span className="col-span-2 sm:col-span-1 font-mono-code text-xs text-[#8d8a80] group-hover:text-[#161614] transition-colors">
          {project.year}
        </span>

        <div className="col-span-8 sm:col-span-5">
          <span className="inline-block font-semibold text-base sm:text-lg text-[#161614] group-hover:translate-x-1.5 group-hover:text-[#c85226] transition-all duration-300 ease-out">
            {project.name}
          </span>
          {project.isPrivate && (
            <span className="ml-2 font-mono-code text-[10px] uppercase tracking-wider text-[#8d8a80] border border-[#161614]/20 px-1.5 py-0.5 rounded">
              Privado
            </span>
          )}
          <span className="block text-xs text-[#6f6c64] mt-0.5 sm:hidden">
            {project.origin}
          </span>
        </div>

        <span className="hidden sm:block sm:col-span-3 text-xs text-[#5e5c55] truncate group-hover:text-[#161614] transition-colors">
          {project.origin}
        </span>

        <span className="hidden md:block md:col-span-2 font-mono-code text-[11px] text-[#7c7970] truncate">
          {project.tags.slice(0, 3).join(", ")}
        </span>

        <span className="col-span-2 sm:col-span-3 md:col-span-1 text-right font-mono-code text-xs text-[#5e5c55] group-hover:text-[#161614] transition-colors flex items-center justify-end gap-1.5">
          <span className="hidden sm:inline">{isOpen ? "Fechar" : "Ver"}</span>
          <span
            className={`inline-block text-sm leading-none transition-transform duration-300 ${
              isOpen ? "rotate-45 text-[#c85226]" : "group-hover:rotate-90"
            }`}
          >
            +
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
            className="overflow-hidden"
          >
            <div className="pb-6 pt-2 px-2 sm:pl-[8.333%] grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div
                className={
                  hasMedia ? "md:col-span-7 space-y-3" : "md:col-span-11 space-y-3"
                }
              >
                <p
                  style={{ color: rowAccent }}
                  className="text-sm font-medium"
                >
                  {project.subtitle}
                </p>
                <p className="text-sm text-[#4a4842] leading-relaxed max-w-2xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code text-[11px] text-[#5e5c55] bg-white/80 border border-[#161614]/10 px-2.5 py-0.5 rounded-full hover:border-[#c85226] hover:text-[#c85226] transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-5 text-sm">
                  <span className="font-mono-code text-xs text-[#8d8a80]">
                    {project.commitsLabel}
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-medium text-[#c85226]"
                    >
                      {project.liveLabel || "Abrir"} ↗
                    </a>
                  )}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-medium text-[#161614]"
                    >
                      {project.repoPlatform === "gitlab"
                        ? "Ver no GitLab"
                        : "Ver no GitHub"}{" "}
                      →
                    </a>
                  ) : (
                    <span className="font-mono-code text-xs text-[#8d8a80]">
                      Repositório privado (disponível para demonstração em entrevista)
                    </span>
                  )}
                </div>
              </div>

              {hasMedia && currentMedia && (
                <div className="md:col-span-5 space-y-2">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#161614]/10 bg-white flex items-center justify-center shadow-sm">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentMedia.src}
                        src={currentMedia.src}
                        alt={`${project.name} (${currentMedia.label})`}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className={`w-full h-full ${
                          currentMedia.contain
                            ? "object-contain p-2 bg-[#f7f6f2]"
                            : "object-cover object-top"
                        }`}
                      />
                    </AnimatePresence>
                  </div>
                  {gallery.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                      {gallery.map((item, idx) => {
                        const active = idx === galleryIdx;
                        return (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setGalleryIdx(idx)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-mono-code transition-colors ${
                              active
                                ? "bg-[#161614] text-[#f7f6f2]"
                                : "bg-white/80 text-[#5e5c55] border border-[#161614]/10 hover:text-[#161614]"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const HERO_FOCUS_ROLES = [
  { label: "aplicações web", color: "#2563a8", bg: "rgba(37, 99, 168, 0.11)" },
  { label: "apps mobile", color: "#6d42c7", bg: "rgba(109, 66, 199, 0.11)" },
  { label: "sistemas embarcados", color: "#b45309", bg: "rgba(180, 83, 9, 0.11)" },
  { label: "automações com IA", color: "#1f7a5c", bg: "rgba(31, 122, 92, 0.11)" },
];

const HERO_JUMP_TILES = [
  {
    title: "Web e Mobile",
    detail: "React, Next.js, Angular e React Native",
    href: "#selecionados",
    accent: "#2563a8",
    hoverBg: "#eef5fb",
  },
  {
    title: "Embarcados e IoT",
    detail: "ESP32, FreeRTOS, PID e Raspberry Pi",
    href: "#projeto-veiculo-autonomo-bb8",
    accent: "#b45309",
    hoverBg: "#faf3e8",
  },
  {
    title: "Pesquisa e Open Source",
    detail: "TCC em DNA sintético e +170 PRs",
    href: "#projeto-dna-fountain",
    accent: "#1f7a5c",
    hoverBg: "#eef6f2",
  },
  {
    title: "Liderança e Gestão",
    detail: "Diretor na EletronJun, equipe de 8",
    href: "#trajetoria",
    accent: "#6d42c7",
    hoverBg: "#f4f0fa",
  },
];

const TiltPortrait = () => {
  const cardRef = useRef(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 20 });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 12);
    rawRotateX.set(-py * 12);
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      initial={{ opacity: 0, y: 24, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}
      className="w-full max-w-[235px] sm:max-w-[290px] mx-auto lg:ml-auto lg:mr-0 rounded-3xl bg-white/90 p-3 sm:p-3.5 border border-[#161614]/10 shadow-[0_24px_60px_-22px_rgba(22,22,20,0.22)] cursor-default"
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#eae7df]">
        <img
          src="/projects/gabriel-avatar.png"
          alt="Gabriel Monteiro"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>
      <div className="pt-3.5 pb-1 px-1 flex items-center justify-between text-xs">
        <span className="font-medium text-[#161614]">Brasília, DF</span>
        <span className="font-mono-code text-[#737067]">UnB (2022 a 2027)</span>
      </div>
    </motion.div>
  );
};

/* ============================================================
   MAIN PROFESSIONAL SCREEN
   ============================================================ */
const ProfessionalScreen = () => {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTheme, setActiveTheme] = useState(DEFAULT_THEME);
  const [roleIndex, setRoleIndex] = useState(0);
  const [rolePaused, setRolePaused] = useState(false);
  const [hoveredTile, setHoveredTile] = useState(null);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 120);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  useEffect(() => {
    if (rolePaused) return;
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_FOCUS_ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, [rolePaused]);

  const currentRole = HERO_FOCUS_ROLES[roleIndex];

  const heroRef = useRef(null);
  const archiveRef = useRef(null);
  const trajectoryRef = useRef(null);

  const heroInView = useInView(heroRef, { margin: "-30% 0px -30% 0px" });
  const archiveInView = useInView(archiveRef, { margin: "-35% 0px -35% 0px" });
  const trajectoryInView = useInView(trajectoryRef, {
    margin: "-35% 0px -35% 0px",
  });

  useEffect(() => {
    if (heroInView) setActiveTheme(DEFAULT_THEME);
  }, [heroInView]);

  useEffect(() => {
    if (archiveInView) setActiveTheme(ARCHIVE_THEME);
  }, [archiveInView]);

  useEffect(() => {
    if (trajectoryInView) setActiveTheme(TRAJECTORY_THEME);
  }, [trajectoryInView]);

  // Subtle ambient cursor halo following mouse with organic spring lag
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const smoothCursorX = useSpring(cursorX, { stiffness: 75, damping: 24 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 75, damping: 24 });

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const categoryCounts = useMemo(() => {
    const counts = { todos: PROJECTS.length };
    for (const p of PROJECTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "todos" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.origin.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handlePointerMove = (e) => {
    cursorX.set(e.clientX - 210);
    cursorY.set(e.clientY - 210);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      onPointerMove={handlePointerMove}
      style={{
        backgroundColor: activeTheme.surface,
        transition: "background-color 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="relative min-h-screen text-[#161614] paper-grain overflow-x-clip"
    >
      {/* Subtle organic radial aura that follows the cursor */}
      <motion.div
        aria-hidden="true"
        style={{
          x: smoothCursorX,
          y: smoothCursorY,
          background: `radial-gradient(circle, ${activeTheme.glow} 0%, transparent 68%)`,
          transition: "background 0.85s ease",
        }}
        className="hidden md:block fixed top-0 left-0 w-[420px] h-[420px] rounded-full pointer-events-none z-0 blur-2xl"
      />

      {/* Top fluid scroll reading bar (morphs color with active project!) */}
      <motion.div
        style={{
          scaleX: smoothProgress,
          backgroundColor: activeTheme.accent,
          transition: "background-color 0.6s ease",
        }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50"
      />

      {/* Minimal sticky editorial header */}
      <header
        style={{
          backgroundColor: `${activeTheme.surface}e6`,
          transition: "background-color 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="sticky top-0 z-40 backdrop-blur-md border-b border-[#161614]/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-10 h-14 sm:h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/"
              className="group editorial-link text-xs sm:text-sm font-medium text-[#161614] whitespace-nowrap"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>{" "}
              Início
            </Link>
            <span className="hidden sm:inline text-[#161614]/20">/</span>
            <span className="hidden sm:inline font-semibold text-sm tracking-tight text-[#161614] whitespace-nowrap">
              Gabriel Monteiro
            </span>
          </div>

          <nav className="flex items-center gap-3.5 sm:gap-6 text-xs sm:text-sm text-[#5e5c55] whitespace-nowrap">
            <a
              href="#selecionados"
              className="editorial-link hover:text-[#161614] transition-colors"
            >
              Destaques
            </a>
            <a
              href="#arquivo"
              className="editorial-link hover:text-[#161614] transition-colors"
            >
              Arquivo<span className="hidden sm:inline"> ({PROJECTS.length})</span>
            </a>
            <a
              href="#trajetoria"
              className="hidden md:inline-flex editorial-link hover:text-[#161614] transition-colors"
            >
              Trajetória
            </a>
            <a
              href="#contato"
              className="editorial-link hover:text-[#161614] transition-colors"
            >
              Contato
            </a>
            <a
              href={PROFILE_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: activeTheme.accent }}
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs text-white font-medium hover:opacity-90 transition-all duration-500"
            >
              Currículo PDF ↗
            </a>
            <Link
              to="/pessoal"
              className="hidden lg:inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#161614]/20 text-xs text-[#161614] hover:bg-[#161614] hover:text-[#f7f6f2] transition-colors"
            >
              Pessoal ↗
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10">
        {/* ================= HERO ================= */}
        <section ref={heroRef} className="relative pt-8 sm:pt-20 pb-14 sm:pb-24">
          {/* Gentle ambient pastel washes in the hero */}
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, 18, -10, 0], y: [0, -14, 12, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-10 -left-24 w-[360px] h-[360px] rounded-full blur-3xl opacity-60"
            style={{
              background:
                "radial-gradient(circle, rgba(200, 82, 38, 0.13) 0%, transparent 70%)",
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, -16, 12, 0], y: [0, 16, -10, 0] }}
            transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-12 right-0 w-[380px] h-[380px] rounded-full blur-3xl opacity-60"
            style={{
              background:
                "radial-gradient(circle, rgba(37, 99, 168, 0.12) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Greeting, Display Name, Kinetic Role & Bio */}
            <div className="lg:col-span-8 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="text-base sm:text-lg text-[#5e5c55] font-medium"
              >
                Oi, eu sou o
              </motion.p>

              <h1 className="text-[2.55rem] xs:text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.98] tracking-[-0.035em] font-extrabold text-[#161614]">
                <RevealLine delay={0.05}>
                  <span className="inline-block hover:text-[#c85226] transition-colors duration-300 cursor-default">
                    Gabriel Monteiro
                  </span>
                </RevealLine>
              </h1>

              {/* Interactive kinetic discipline line */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-lg sm:text-2xl text-[#3f3d38] leading-snug pt-1"
              >
                <span>Engenharia de Software na UnB, focado em</span>
                <button
                  type="button"
                  onClick={() =>
                    setRoleIndex((prev) => (prev + 1) % HERO_FOCUS_ROLES.length)
                  }
                  onMouseEnter={() => setRolePaused(true)}
                  onMouseLeave={() => setRolePaused(false)}
                  title="Clique para alternar"
                  style={{
                    backgroundColor: currentRole.bg,
                    color: currentRole.color,
                  }}
                  className="relative inline-flex items-center px-3.5 py-1 rounded-xl font-semibold overflow-hidden transition-colors duration-500 cursor-pointer hover:scale-[1.02]"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentRole.label}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="inline-block"
                    >
                      {currentRole.label}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.28, ease: EASE_OUT_EXPO }}
                className="text-base sm:text-[17px] text-[#55534c] leading-relaxed max-w-2xl"
              >
                Atuo com{" "}
                <span className="text-wash font-medium text-[#161614]">
                  React, Angular, Node.js e FastAPI
                </span>
                , Docker no dia a dia e{" "}
                <span className="text-wash font-medium text-[#161614]">
                  mais de 170 pull requests integrados
                </span>{" "}
                em projetos de equipe e open source. Fui{" "}
                <span className="text-wash font-medium text-[#161614]">
                  Diretor na EletronJun
                </span>{" "}
                liderando 8 pessoas e hoje busco estágio ou vaga para aplicar desenvolvimento de software e automação com IA em produtos reais.
              </motion.p>

              {/* Primary CTA + Links */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.38, ease: EASE_OUT_EXPO }}
                className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-4"
              >
                <MagneticAction>
                  <a
                    href={PROFILE_INFO.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#161614] text-[#f7f6f2] text-sm font-medium hover:bg-[#c85226] transition-colors duration-300 shadow-sm"
                  >
                    Abrir currículo (PDF)
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </MagneticAction>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                  <a
                    href={PROFILE_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-[#161614]"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={PROFILE_INFO.gitlab}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-[#161614]"
                  >
                    GitLab ↗
                  </a>
                  <a
                    href={PROFILE_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-[#161614]"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={`mailto:${PROFILE_INFO.email}`}
                    className="editorial-link text-[#c85226]"
                  >
                    E-mail ↗
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right: Interactive 3D Tilt Portrait */}
            <div className="lg:col-span-4">
              <TiltPortrait />
            </div>
          </div>

          {/* Interactive quick-jump focus strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: EASE_OUT_EXPO }}
            className="relative z-10 mt-10 sm:mt-14 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5"
          >
            {HERO_JUMP_TILES.map((tile, idx) => {
              const isHover = hoveredTile === idx;
              return (
                <a
                  key={tile.title}
                  href={tile.href}
                  onMouseEnter={() => setHoveredTile(idx)}
                  onMouseLeave={() => setHoveredTile(null)}
                  style={{
                    backgroundColor: isHover
                      ? tile.hoverBg
                      : "rgba(255, 255, 255, 0.65)",
                    borderColor: isHover
                      ? tile.accent
                      : "rgba(22, 22, 20, 0.10)",
                  }}
                  className="group p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ color: isHover ? tile.accent : "#161614" }}
                      className="font-semibold text-sm transition-colors duration-300"
                    >
                      {tile.title}
                    </span>
                    <span
                      style={{ color: tile.accent }}
                      className="text-xs font-mono-code opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300"
                    >
                      →
                    </span>
                  </div>
                  <p className="text-xs text-[#636058] leading-snug">
                    {tile.detail}
                  </p>
                </a>
              );
            })}
          </motion.div>
        </section>

        {/* ================= FEATURED PROJECTS ================= */}
        <section id="selecionados" className="scroll-mt-24 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
            <div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#161614]">
                Projetos em destaque
              </h2>
            </div>
            <p className="text-sm text-[#5e5c55] max-w-sm">
              Sete entregas com vídeos dos sistemas rodando, telas reais do app, protótipos físicos e gráficos do TCC.
            </p>
          </div>

          <div>
            {FEATURED_PROJECTS.map((project, index) => (
              <FeaturedRow
                key={project.id}
                project={project}
                index={index}
                onActivateTheme={setActiveTheme}
              />
            ))}
          </div>
        </section>

        {/* ================= INTERACTIVE ARCHIVE (ALL 32) ================= */}
        <section
          id="arquivo"
          ref={archiveRef}
          className="scroll-mt-24 pt-16 sm:pt-32"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#161614]/10">
            <div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#161614]">
                Arquivo completo
              </h2>
              <p className="text-sm text-[#5e5c55] mt-2 max-w-xl">
                Todos os {PROJECTS.length} projetos do GitHub e do GitLab, incluindo trabalhos da faculdade, contribuições open source e casos privados. Clique em qualquer linha para abrir os detalhes.
              </p>
            </div>

            <div className="w-full md:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar por nome ou tecnologia..."
                className="w-full bg-transparent border-b border-[#161614]/25 py-2 text-sm text-[#161614] placeholder:text-[#8d8a80] focus:outline-none focus:border-[#c85226] transition-colors"
              />
            </div>
          </div>

          {/* Animated filter tabs with shared layoutId indicator */}
          <div className="flex flex-wrap gap-2 py-6">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setExpandedId(null);
                  }}
                  className={`relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-[#f7f6f2]"
                      : "text-[#5e5c55] hover:text-[#161614]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#161614] -z-0"
                    />
                  )}
                  <span className="relative z-10">
                    {category.label}{" "}
                    <span
                      className={`font-mono-code text-[11px] ml-0.5 ${
                        active ? "text-white/70" : "text-[#8d8a80]"
                      }`}
                    >
                      {categoryCounts[category.id] || 0}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Table column labels */}
          <div className="hidden sm:grid grid-cols-12 gap-4 py-3 text-[11px] font-mono-code uppercase tracking-wider text-[#8d8a80] border-b border-[#161614]/20">
            <span className="col-span-1">Ano</span>
            <span className="col-span-5">Projeto</span>
            <span className="col-span-3">Contexto</span>
            <span className="hidden md:block md:col-span-2">Stack</span>
            <span className="col-span-3 md:col-span-1 text-right">Abrir</span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[#5e5c55] text-sm">
                Nenhum projeto encontrado para &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("todos");
                }}
                className="mt-4 editorial-link text-sm font-medium text-[#c85226]"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div>
              {filteredProjects.map((project) => (
                <ArchiveRow
                  key={project.id}
                  project={project}
                  isOpen={expandedId === project.id}
                  onToggle={() =>
                    setExpandedId((prev) =>
                      prev === project.id ? null : project.id
                    )
                  }
                />
              ))}
            </div>
          )}
        </section>

        {/* ================= TRAJECTORY, EXPERIENCE & SKILLS ================= */}
        <section
          id="trajetoria"
          ref={trajectoryRef}
          className="scroll-mt-24 pt-16 sm:pt-32 pb-16 sm:pb-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 border-t border-[#161614]/10 pt-14">
            {/* Left column: Professional Experience & Education */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#161614]">
                  Experiência e formação
                </h2>
              </div>

              <div className="space-y-4">
                {PROFILE_INFO.experiences.map((exp, idx) => (
                  <motion.div
                    key={`${exp.organization}-${exp.role}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="group pl-5 pr-4 py-4 -ml-1 border-l-2 border-[#161614]/20 hover:border-[#2563a8] hover:bg-white/70 rounded-r-xl transition-all duration-300"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono-code text-xs text-[#2563a8] font-medium">
                        {exp.organization}
                      </p>
                      <span className="font-mono-code text-xs text-[#8d8a80]">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#161614] mt-1 group-hover:translate-x-1 transition-transform duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-[#55534c] leading-relaxed mt-2">
                      {exp.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Formação acadêmica */}
              <div className="pt-6 border-t border-[#161614]/10 space-y-4">
                <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#7c7970] block">
                  Formação acadêmica
                </span>
                {PROFILE_INFO.education.map((edu) => (
                  <div
                    key={edu.title}
                    className="group pl-5 pr-4 py-3.5 -ml-1 border-l-2 border-[#161614]/20 hover:border-[#c85226] hover:bg-white/70 rounded-r-xl transition-all duration-300"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono-code text-xs text-[#c85226] font-medium">
                        {edu.institution}
                      </p>
                      {edu.period && (
                        <span className="font-mono-code text-xs text-[#8d8a80]">
                          {edu.period}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[#161614] mt-1 group-hover:translate-x-1 transition-transform duration-300">
                      {edu.title}
                    </h3>
                    <p className="text-sm text-[#55534c] leading-relaxed mt-1.5">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Stack, Certificates & Languages */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#161614]">
                  Competências
                </h2>
              </div>

              <div className="space-y-6">
                {PROFILE_INFO.skillGroups.map((group) => (
                  <div
                    key={group.area}
                    className="pb-5 border-b border-[#161614]/10 last:border-b-0"
                  >
                    <h3 className="text-xs font-mono-code uppercase tracking-[0.18em] text-[#7c7970] mb-3">
                      {group.area}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="text-sm font-medium text-[#161614] px-3 py-1 rounded-full bg-white/70 border border-[#161614]/10 hover:border-[#2563a8] hover:text-[#2563a8] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300 cursor-default"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Certificados */}
              <div className="pt-6 border-t border-[#161614]/10">
                <h3 className="text-xs font-mono-code uppercase tracking-[0.18em] text-[#7c7970] mb-3">
                  Certificados
                </h3>
                <ul className="space-y-1">
                  {PROFILE_INFO.certificates.map((cert) => (
                    <li
                      key={cert.name}
                      className="group flex items-baseline justify-between gap-3 text-sm px-2.5 py-2 -mx-2.5 rounded-lg hover:bg-white/70 transition-colors duration-200 cursor-default"
                    >
                      <span className="text-[#161614] group-hover:translate-x-1 transition-transform duration-300">
                        {cert.name}{" "}
                        <span className="text-[#737067]">({cert.issuer})</span>
                      </span>
                      <span className="font-mono-code text-xs text-[#8d8a80] group-hover:text-[#2563a8] shrink-0 transition-colors">
                        {cert.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Idiomas */}
              <div className="pt-6 border-t border-[#161614]/10">
                <h3 className="text-xs font-mono-code uppercase tracking-[0.18em] text-[#7c7970] mb-3">
                  Idiomas
                </h3>
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3">
                  {PROFILE_INFO.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="group flex items-baseline justify-between border border-[#161614]/10 bg-white/60 hover:bg-white hover:border-[#2563a8]/40 rounded-xl px-3.5 py-2.5 text-sm transition-all duration-300 hover:-translate-y-0.5 cursor-default"
                    >
                      <span className="font-medium text-[#161614]">
                        {lang.name}
                      </span>
                      <span className="font-mono-code text-xs text-[#737067] group-hover:text-[#2563a8] transition-colors">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= CONTRAST EDITORIAL FOOTER ================= */}
      <footer
        id="contato"
        className="relative z-10 bg-[#141413] text-[#f7f6f2] pt-14 sm:pt-20 pb-10 sm:pb-12 px-5 sm:px-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 sm:pb-16 border-b border-white/10">
            <div className="lg:col-span-7">
              <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-white/60">
                Contato
              </span>
              <h2 className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl leading-none mt-4">
                Vamos{" "}
                <span className="italic text-[#e07a52] hover:tracking-wide transition-all duration-500 inline-block cursor-default">
                  conversar?
                </span>
              </h2>
              <p className="text-white/60 text-sm sm:text-base mt-5 sm:mt-6 max-w-lg leading-relaxed">
                Estou disponível para vagas de desenvolvimento Full-Stack, Frontend, Mobile ou operações com IA. Se quiser ver algum dos repositórios privados em detalhe, posso apresentar em chamada.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-end items-start lg:items-end gap-4">
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="editorial-link text-base xs:text-lg sm:text-2xl font-medium text-white break-all sm:break-normal"
              >
                {PROFILE_INFO.email}
              </a>
              <a
                href={PROFILE_INFO.phoneHref}
                className="font-mono-code text-sm text-white/70 hover:text-white transition-colors"
              >
                {PROFILE_INFO.phone}
              </a>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-4 py-2 rounded-full border border-white/20 text-xs font-mono-code uppercase tracking-wider text-white/80 hover:bg-white hover:text-[#141413] transition-colors"
                >
                  {copiedEmail ? "E-mail copiado" : "Copiar e-mail"}
                </button>
                <MagneticAction>
                  <a
                    href={PROFILE_INFO.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#e07a52] text-xs font-mono-code uppercase tracking-wider text-[#141413] font-semibold hover:bg-white transition-colors"
                  >
                    Baixar currículo (PDF) ↗
                  </a>
                </MagneticAction>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono-code text-white/50">
            <span>
              © {new Date().getFullYear()} {PROFILE_INFO.name}
            </span>
            <div className="flex flex-wrap gap-6">
              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE_INFO.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white transition-colors"
              >
                GitLab
              </a>
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE_INFO.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white transition-colors"
              >
                Telegram
              </a>
              <Link
                to="/pessoal"
                className="editorial-link hover:text-white transition-colors"
              >
                Lado pessoal
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </motion.div>
  );
};

export default ProfessionalScreen;
