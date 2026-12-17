import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FEATURED_PROJECTS, PROFILE_INFO } from "../constants";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const PERSONAL_CHIPS = ["Cruzeiro", "Geografia", "Terrários", "Games", "Animes"];

const FEATURED_SHORTCUTS = [
  { label: "Voe Junto", hash: "#projeto-voe-junto" },
  { label: "BB8 Autônomo", hash: "#projeto-veiculo-autonomo-bb8" },
  { label: "DNA Fountain", hash: "#projeto-dna-fountain" },
  { label: "IDB Jovem", hash: "#projeto-idb-jovem" },
];

const MOBILE_PREVIEW_IDS = [
  "dna-fountain",
  "voe-junto",
  "veiculo-autonomo-bb8",
  "idb-jovem",
];

function getProjectThumb(project) {
  return (
    project.visual?.poster ||
    project.visual?.items?.[0]?.src ||
    project.visual?.slides?.[0]?.src ||
    project.visual?.screens?.[0]?.src ||
    null
  );
}

const SplitLanding = () => {
  const navigate = useNavigate();
  const [transitioning, setTransitioning] = useState(null);
  const [hoverSide, setHoverSide] = useState(null);
  const touchStartRef = useRef({ x: 0, y: 0, moved: false });

  // 0 = 100% real photographic Gabriel (Engenharia), 50 = split, 100 = 100% painted Gabriel (Pessoal)
  const rawReveal = useMotionValue(50);
  const smoothReveal = useSpring(rawReveal, {
    stiffness: 92,
    damping: 22,
    mass: 0.85,
  });

  const artClipPath = useTransform(
    smoothReveal,
    (v) => `inset(0 ${Math.max(0, Math.min(100, 100 - v))}% 0 0)`
  );

  // Subtle parallax layers moving at distinct depths
  const portraitX = useTransform(smoothReveal, [0, 50, 100], [-28, 0, 28]);
  const mobilePortraitX = useTransform(smoothReveal, [0, 50, 100], [-14, 0, 14]);
  const giantTextX = useTransform(smoothReveal, [0, 50, 100], [42, 0, -42]);
  const seamLeft = useTransform(smoothReveal, (v) => `${v}%`);

  // Atmospheric washes & blueprint grid opacity
  const leftGlowOpacity = useTransform(smoothReveal, [25, 65, 100], [0, 0.55, 0.95]);
  const rightGridOpacity = useTransform(smoothReveal, [0, 35, 75], [0.9, 0.45, 0]);

  // Editorial side emphasis
  const leftOpacity = useTransform(smoothReveal, [8, 46, 85], [0.25, 0.92, 1]);
  const rightOpacity = useTransform(smoothReveal, [15, 54, 92], [1, 0.92, 0.25]);
  const leftY = useTransform(smoothReveal, [15, 50, 90], [10, 0, -6]);
  const rightY = useTransform(smoothReveal, [10, 50, 85], [-6, 0, 10]);

  // Dock indicator fill
  const indicatorLeft = useTransform(smoothReveal, [0, 100], ["78%", "4%"]);

  const mobilePreviews = MOBILE_PREVIEW_IDS.map((id) =>
    FEATURED_PROJECTS.find((p) => p.id === id)
  ).filter(Boolean);

  useEffect(() => {
    if (transitioning === "left") {
      rawReveal.set(100);
    } else if (transitioning === "right") {
      rawReveal.set(0);
    }
  }, [transitioning, rawReveal]);

  const updateRevealFromClientX = (clientX, rectWidth, rectLeft = 0) => {
    const ratio = (clientX - rectLeft) / (rectWidth || 1);
    const clamped = Math.max(0, Math.min(1, (ratio - 0.14) / 0.72));
    rawReveal.set((1 - clamped) * 100);
    setHoverSide(ratio < 0.5 ? "left" : "right");
  };

  const handleDesktopPointerMove = (e) => {
    if (transitioning) return;
    if (e.pointerType !== "mouse" || window.innerWidth < 768) return;
    updateRevealFromClientX(e.clientX, window.innerWidth);
  };

  const handleDesktopPointerLeave = (e) => {
    if (transitioning) return;
    if (e.pointerType !== "mouse" || window.innerWidth < 768) return;
    rawReveal.set(50);
    setHoverSide(null);
  };

  // Same natural split-face interaction via direct touch slide on mobile hero banner
  const handleMobileTouchStart = (e) => {
    if (transitioning || !e.touches?.[0]) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, moved: false };
    const rect = e.currentTarget.getBoundingClientRect();
    updateRevealFromClientX(t.clientX, rect.width, rect.left);
  };

  const handleMobileTouchMove = (e) => {
    if (transitioning || !e.touches?.[0]) return;
    const t = e.touches[0];
    const dx = Math.abs(t.clientX - touchStartRef.current.x);
    const dy = Math.abs(t.clientY - touchStartRef.current.y);
    if (dx > 8 && dx > dy) {
      touchStartRef.current.moved = true;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    updateRevealFromClientX(t.clientX, rect.width, rect.left);
  };

  const handleMobileTouchEnd = () => {
    if (transitioning) return;
    rawReveal.set(50);
    setHoverSide(null);
  };

  const enterRoute = (target, side) => {
    if (transitioning) return;
    setTransitioning(side);
    setTimeout(() => {
      navigate(target);
    }, 460);
  };

  const handleDesktopStageClick = (e) => {
    if (transitioning) return;
    if (window.innerWidth < 768) return;
    if (e.target.closest("a, button")) return;
    const side = e.clientX < window.innerWidth / 2 ? "left" : "right";
    enterRoute(side === "left" ? "/pessoal" : "/profissional", side);
  };

  const handleMobileHeroClick = (e) => {
    if (transitioning || touchStartRef.current.moved) return;
    if (e.target.closest("a, button")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const side = e.clientX - rect.left < rect.width / 2 ? "left" : "right";
    enterRoute(side === "left" ? "/pessoal" : "/profissional", side);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: transitioning ? 0 : 1 }}
      transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
      onPointerMove={handleDesktopPointerMove}
      onPointerLeave={handleDesktopPointerLeave}
      onClick={handleDesktopStageClick}
      className="relative w-full min-h-[100dvh] md:h-[100dvh] md:overflow-hidden overflow-x-clip bg-white text-[#161614] select-none md:cursor-pointer flex flex-col"
    >
      {/* Desktop ambient washes & ghost typography */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: leftGlowOpacity }}
        className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-1/2 z-0"
      >
        <div
          className="absolute -left-24 top-1/4 w-[460px] h-[460px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(44, 93, 169, 0.14) 0%, rgba(232, 177, 56, 0.08) 45%, transparent 72%)",
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: rightGridOpacity }}
        className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-1/2 z-0"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(22,22,20,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,22,20,0.04) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "linear-gradient(to left, black 35%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to left, black 35%, transparent 100%)",
          }}
        />
        <div
          className="absolute -right-24 top-1/3 w-[440px] h-[440px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(200, 82, 38, 0.11) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x: giantTextX }}
        className="hidden md:flex pointer-events-none absolute inset-x-0 top-[12%] justify-center z-0 overflow-hidden"
      >
        <span className="font-serif-editorial italic text-[18vw] leading-none tracking-[-0.04em] text-[#161614]/[0.045] whitespace-nowrap">
          Gabriel Monteiro
        </span>
      </motion.div>

      {/* Top clean navigation bar with personal GM monogram */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="relative z-30 w-full max-w-6xl mx-auto px-4 sm:px-10 h-16 md:h-20 flex items-center justify-between shrink-0 bg-white md:bg-transparent border-b border-[#161614]/10 md:border-b-0"
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <img
            src="/logo.svg"
            alt="Monograma GM"
            className="w-8 h-8 rounded-lg shadow-sm shrink-0"
          />
          <div className="leading-tight">
            <span className="block font-bold tracking-tight text-sm text-[#161614]">
              Gabriel Monteiro
            </span>
            <span className="block font-mono-code text-[10px] text-[#7c7970]">
              Brasília, UnB
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-3.5 sm:gap-7 text-xs sm:text-sm text-[#5e5c55]">
          <Link
            to="/pessoal"
            className="editorial-link hover:text-[#161614] transition-colors"
          >
            Pessoal
          </Link>
          <Link
            to="/profissional"
            className="editorial-link hover:text-[#161614] transition-colors"
          >
            Projetos
          </Link>
          <a
            href={PROFILE_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#161614] text-white text-xs font-medium hover:bg-[#c85226] transition-colors"
          >
            Currículo PDF ↗
          </a>
        </nav>
      </motion.header>

      {/* ================= MOBILE FULL-BLEED SPLIT-FACE HERO (< md) ================= */}
      <div className="md:hidden flex-1 flex flex-col">
        <section
          onTouchStart={handleMobileTouchStart}
          onTouchMove={handleMobileTouchMove}
          onTouchEnd={handleMobileTouchEnd}
          onClick={handleMobileHeroClick}
          className="relative w-full h-[250px] xs:h-[290px] bg-white border-b border-[#161614]/10 overflow-hidden touch-pan-y"
        >
          {/* Ambient washes mirroring desktop */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: leftGlowOpacity }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-0"
          >
            <div
              className="absolute -left-16 top-6 w-[220px] h-[220px] rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(44, 93, 169, 0.14) 0%, rgba(232, 177, 56, 0.08) 48%, transparent 72%)",
              }}
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ opacity: rightGridOpacity }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-0"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(22,22,20,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,22,20,0.04) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
                maskImage: "linear-gradient(to left, black 35%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to left, black 35%, transparent 100%)",
              }}
            />
          </motion.div>

          {/* Seamless centered split-face portrait anchored to bottom (no card/box!) */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pointer-events-none">
            <motion.div
              style={{ x: mobilePortraitX }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
              className="relative w-[248px] h-[248px] xs:w-[286px] xs:h-[286px]"
            >
              <img
                src="/hero/gabriel-real.jpg"
                alt="Gabriel Monteiro"
                draggable={false}
                className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
              />
              <motion.img
                src="/hero/gabriel-art.jpg"
                alt="Gabriel Monteiro versão artística"
                draggable={false}
                style={{ clipPath: artClipPath }}
                className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
              />
              <motion.div
                aria-hidden="true"
                style={{ left: seamLeft }}
                className="absolute top-[22%] bottom-0 w-px bg-gradient-to-b from-transparent via-[#161614]/25 to-transparent pointer-events-none"
              />
            </motion.div>
          </div>

          {/* Left label beside face (same side composition as PC) */}
          <motion.button
            type="button"
            style={{ opacity: leftOpacity }}
            onClick={() => enterRoute("/pessoal", "left")}
            className="absolute left-3.5 xs:left-5 top-[42%] -translate-y-1/2 z-20 text-left focus:outline-none"
          >
            <span className="block font-mono-code text-[9px] uppercase tracking-[0.16em] text-[#2c5da9]">
              Pessoal
            </span>
            <span className="block font-serif-editorial italic text-[1.65rem] xs:text-3xl text-[#161614] leading-none mt-0.5">
              Fora do
              <br />
              código
            </span>
          </motion.button>

          {/* Right label beside face (same side composition as PC) */}
          <motion.button
            type="button"
            style={{ opacity: rightOpacity }}
            onClick={() => enterRoute("/profissional", "right")}
            className="absolute right-3.5 xs:right-5 top-[42%] -translate-y-1/2 z-20 text-right focus:outline-none"
          >
            <span className="block font-mono-code text-[9px] uppercase tracking-[0.16em] text-[#c85226]">
              Portfólio
            </span>
            <span className="block text-base xs:text-xl font-extrabold tracking-tight text-[#161614] leading-tight mt-0.5">
              Engenharia
            </span>
          </motion.button>
        </section>

        {/* Mobile latest work & direct entry strip below hero (inspired by Adham's mobile flow) */}
        <section className="flex-1 bg-[#f7f6f2] px-5 pt-6 pb-10 space-y-6">
          <div className="flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => enterRoute("/pessoal", "left")}
              className="flex-1 py-2.5 px-3 rounded-full bg-white border border-[#161614]/15 text-xs font-medium text-[#161614] text-center active:scale-[0.99] transition-transform"
            >
              ← Lado pessoal
            </button>
            <button
              type="button"
              onClick={() => enterRoute("/profissional", "right")}
              className="flex-1 py-2.5 px-3 rounded-full bg-[#161614] text-white text-xs font-medium text-center active:scale-[0.99] transition-transform"
            >
              Ver portfólio →
            </button>
          </div>

          <div className="space-y-4 pt-1">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-[#161614]/10" />
              <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-[#7c7970]">
                Projetos em destaque
              </span>
              <span className="h-px flex-1 bg-[#161614]/10" />
            </div>

            <div className="space-y-3.5">
              {mobilePreviews.map((project) => {
                const thumb = getProjectThumb(project);
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => enterRoute(`/profissional#projeto-${project.id}`, "right")}
                    className="w-full text-left rounded-2xl bg-white border border-[#161614]/10 overflow-hidden shadow-sm active:scale-[0.99] transition-transform"
                  >
                    {thumb && (
                      <div className="w-full aspect-[16/9] bg-[#161614] overflow-hidden border-b border-[#161614]/10">
                        <img
                          src={thumb}
                          alt={project.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm text-[#161614] truncate">
                          {project.name}
                        </h3>
                        <p className="text-xs text-[#6d6a62] truncate mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>
                      <span
                        style={{ color: project.theme?.accent || "#c85226" }}
                        className="font-mono-code text-xs shrink-0"
                      >
                        Abrir →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => enterRoute("/profissional", "right")}
                className="w-full py-3 rounded-full bg-[#161614] text-white text-xs font-medium tracking-wide"
              >
                Ver todos os 32 projetos →
              </button>
              <a
                href={PROFILE_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code text-xs text-[#5e5c55] underline underline-offset-4"
              >
                Baixar currículo (PDF) ↗
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ================= DESKTOP CENTER SPLIT-FACE PORTRAIT (md+) ================= */}
      <div className="hidden md:flex absolute inset-x-0 bottom-0 z-10 justify-center pointer-events-none">
        <motion.div
          style={{ x: portraitX }}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          className="relative w-[78vw] max-w-[650px] h-[82vh] max-h-[750px] aspect-square"
        >
          <img
            src="/hero/gabriel-real.jpg"
            alt="Gabriel Monteiro"
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
          />

          <motion.img
            src="/hero/gabriel-art.jpg"
            alt="Gabriel Monteiro versão artística"
            draggable={false}
            style={{ clipPath: artClipPath }}
            className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
          />

          <motion.div
            aria-hidden="true"
            style={{ left: seamLeft }}
            className="absolute top-[24%] bottom-[8%] w-px bg-gradient-to-b from-transparent via-[#161614]/25 to-transparent pointer-events-none"
          />
        </motion.div>
      </div>

      {/* ================= DESKTOP ASYMMETRIC SIDE CONTENT (md+) ================= */}
      <div className="hidden md:flex relative z-20 w-full max-w-6xl mx-auto px-8 lg:px-10 flex-1 items-center justify-between pointer-events-none">
        <motion.div
          style={{ opacity: leftOpacity, y: leftY }}
          className="w-[260px] lg:w-[340px] text-left -mt-16 pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => enterRoute("/pessoal", "left")}
            className="group text-left focus:outline-none"
          >
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#2c5da9]">
              Lado pessoal
            </span>
            <h1 className="font-serif-editorial italic text-5xl lg:text-[4.6rem] text-[#161614] leading-[0.95] mt-1 group-hover:text-[#2c5da9] transition-colors duration-300">
              Fora do código
            </h1>
            <p className="mt-3 text-sm text-[#5e5c55] leading-relaxed max-w-[260px]">
              Quem sou além dos repositórios, minhas paixões e ideias paralelas.
            </p>
          </button>

          <div className="flex flex-wrap gap-1.5 mt-5">
            {PERSONAL_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => enterRoute("/pessoal", "left")}
                className="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-white/80 border border-[#161614]/10 text-[#5e5c55] hover:border-[#2c5da9] hover:text-[#2c5da9] hover:-translate-y-0.5 transition-all duration-300"
              >
                {chip}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: rightOpacity, y: rightY }}
          className="w-[270px] lg:w-[350px] text-right -mt-16 pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => enterRoute("/profissional", "right")}
            className="group text-right focus:outline-none"
          >
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#c85226]">
              Portfólio técnico
            </span>
            <h2 className="text-4xl lg:text-[3.75rem] font-extrabold tracking-[-0.04em] text-[#161614] leading-[0.98] mt-1.5 group-hover:text-[#c85226] transition-colors duration-300">
              Engenharia
            </h2>
            <p className="mt-3 text-sm text-[#5e5c55] leading-relaxed max-w-[270px] ml-auto">
              Full stack, mobile, sistemas embarcados e mais de 170 PRs integrados.
            </p>
          </button>

          <div className="flex flex-wrap justify-end gap-1.5 mt-5">
            {FEATURED_SHORTCUTS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => enterRoute(`/profissional${item.hash}`, "right")}
                className="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-white/80 border border-[#161614]/10 text-[#5e5c55] hover:border-[#c85226] hover:text-[#c85226] hover:-translate-y-0.5 transition-all duration-300"
              >
                {item.label} ↗
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ================= DESKTOP FLOATING STUDIO DOCK (md+) ================= */}
      <div className="hidden md:flex fixed bottom-5 inset-x-0 justify-center z-30 px-4">
        <div className="flex items-center gap-3 px-2.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#161614]/10 shadow-[0_14px_34px_-14px_rgba(22,22,20,0.22)]">
          <button
            type="button"
            onClick={() => enterRoute("/pessoal", "left")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
              hoverSide === "left"
                ? "bg-[#2c5da9] text-white"
                : "text-[#161614] hover:bg-[#161614]/5"
            }`}
          >
            ← Pessoal
          </button>

          <div className="relative w-20 h-1.5 rounded-full bg-[#161614]/10 overflow-hidden">
            <motion.span
              style={{ left: indicatorLeft }}
              className="absolute top-0 bottom-0 w-4 rounded-full bg-[#161614]"
            />
          </div>

          <button
            type="button"
            onClick={() => enterRoute("/profissional", "right")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
              hoverSide === "right"
                ? "bg-[#c85226] text-white"
                : "bg-[#161614] text-white hover:bg-[#c85226]"
            }`}
          >
            Ver portfólio →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SplitLanding;
