import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { PROFILE_INFO } from "../constants";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const PERSONAL_CHIPS = ["Cruzeiro", "Futebol", "Música", "3D"];

const FEATURED_SHORTCUTS = [
  { label: "Voe Junto", hash: "#projeto-voe-junto" },
  { label: "BB8 Autônomo", hash: "#projeto-veiculo-autonomo-bb8" },
  { label: "DNA Fountain", hash: "#projeto-dna-fountain" },
  { label: "IDB Jovem", hash: "#projeto-idb-jovem" },
];

const SplitLanding = () => {
  const navigate = useNavigate();
  const [transitioning, setTransitioning] = useState(null);
  const [hoverSide, setHoverSide] = useState(null);
  const [mobileReveal, setMobileReveal] = useState(50);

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

  // Subtle parallax layers moving at distinct depths (desktop)
  const portraitX = useTransform(smoothReveal, [0, 50, 100], [-28, 0, 28]);
  const giantTextX = useTransform(smoothReveal, [0, 50, 100], [42, 0, -42]);
  const seamLeft = useTransform(smoothReveal, (v) => `${v}%`);

  // Atmospheric washes & blueprint grid opacity
  const leftGlowOpacity = useTransform(smoothReveal, [25, 65, 100], [0, 0.55, 0.95]);
  const rightGridOpacity = useTransform(smoothReveal, [0, 35, 75], [0.9, 0.45, 0]);

  // Editorial side emphasis (desktop)
  const leftOpacity = useTransform(smoothReveal, [8, 46, 85], [0.25, 0.92, 1]);
  const rightOpacity = useTransform(smoothReveal, [15, 54, 92], [1, 0.92, 0.25]);
  const leftY = useTransform(smoothReveal, [15, 50, 90], [10, 0, -6]);
  const rightY = useTransform(smoothReveal, [10, 50, 85], [-6, 0, 10]);

  // Dock indicator fill
  const indicatorLeft = useTransform(smoothReveal, [0, 100], ["78%", "4%"]);

  useEffect(() => {
    if (transitioning === "left") {
      rawReveal.set(100);
      setMobileReveal(100);
    } else if (transitioning === "right") {
      rawReveal.set(0);
      setMobileReveal(0);
    }
  }, [transitioning, rawReveal]);

  const handlePointerMove = (e) => {
    if (transitioning) return;
    if (e.pointerType !== "mouse" || window.innerWidth < 768) return;
    const width = window.innerWidth || 1;
    const ratio = e.clientX / width;
    const clamped = Math.max(0, Math.min(1, (ratio - 0.14) / 0.72));
    rawReveal.set((1 - clamped) * 100);
    setHoverSide(ratio < 0.5 ? "left" : "right");
  };

  const handlePointerLeave = (e) => {
    if (transitioning) return;
    if (e.pointerType !== "mouse" || window.innerWidth < 768) return;
    rawReveal.set(50);
    setHoverSide(null);
  };

  const handleMobileScrub = (value) => {
    setMobileReveal(value);
    rawReveal.set(value);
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
    if (e.target.closest("a, button, input")) return;
    const side = e.clientX < window.innerWidth / 2 ? "left" : "right";
    enterRoute(side === "left" ? "/pessoal" : "/profissional", side);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: transitioning ? 0 : 1 }}
      transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleDesktopStageClick}
      className="relative w-full min-h-[100dvh] md:h-[100dvh] md:overflow-hidden overflow-x-clip bg-white text-[#161614] select-none md:cursor-pointer flex flex-col"
    >
      {/* Left ambient organic watercolor wash (Cruzeiro cobalt + warm gold) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: leftGlowOpacity }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-0"
      >
        <div
          className="absolute -left-24 top-1/4 w-[320px] md:w-[460px] h-[320px] md:h-[460px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(44, 93, 169, 0.14) 0%, rgba(232, 177, 56, 0.08) 45%, transparent 72%)",
          }}
        />
      </motion.div>

      {/* Right subtle engineering blueprint grid + warm terracotta wash */}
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
            backgroundSize: "44px 44px",
            maskImage: "linear-gradient(to left, black 35%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to left, black 35%, transparent 100%)",
          }}
        />
        <div
          className="absolute -right-24 top-1/3 w-[300px] md:w-[440px] h-[300px] md:h-[440px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(200, 82, 38, 0.11) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Giant editorial ghost typography behind portrait (desktop) */}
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
        className="relative z-30 w-full max-w-6xl mx-auto px-5 sm:px-10 h-16 md:h-20 flex items-center justify-between shrink-0"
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

        <nav className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm text-[#5e5c55]">
          <Link
            to="/pessoal"
            className="hidden sm:inline-flex editorial-link hover:text-[#161614] transition-colors"
          >
            Pessoal
          </Link>
          <Link
            to="/profissional"
            className="hidden sm:inline-flex editorial-link hover:text-[#161614] transition-colors"
          >
            Projetos
          </Link>
          <a
            href={PROFILE_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#161614] text-white text-xs font-medium hover:bg-[#c85226] transition-colors"
          >
            Currículo PDF ↗
          </a>
        </nav>
      </motion.header>

      {/* ================= MOBILE LAYOUT (< md): ZERO OVERLAP + TOUCH SCRUB ================= */}
      <div className="relative z-20 flex-1 flex flex-col justify-between md:hidden px-5 pt-2 pb-6 gap-5">
        {/* Compact editorial intro */}
        <div className="text-center space-y-1">
          <p className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#7c7970]">
            Escolha um lado
          </p>
          <p className="text-xs text-[#5e5c55]">
            Arraste o controle abaixo para revelar o retrato dividido
          </p>
        </div>

        {/* Clean centered split-face portrait with interactive scrub control */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            className="relative w-[72vw] max-w-[300px] aspect-square overflow-hidden rounded-3xl bg-white/60 border border-[#161614]/10 shadow-[0_20px_50px_-24px_rgba(22,22,20,0.25)]"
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
              className="absolute top-[12%] bottom-0 w-px bg-gradient-to-b from-transparent via-[#161614]/30 to-transparent pointer-events-none"
            />
          </motion.div>

          {/* Touch scrubber */}
          <div className="mt-4 w-full max-w-[290px] flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleMobileScrub(100)}
              className={`font-mono-code text-[10px] uppercase tracking-wider transition-colors ${
                mobileReveal > 60 ? "text-[#2c5da9] font-semibold" : "text-[#7c7970]"
              }`}
            >
              Arte
            </button>
            <input
              type="range"
              aria-label="Revelar lado artístico ou fotográfico"
              min={0}
              max={100}
              value={100 - mobileReveal}
              onChange={(e) => handleMobileScrub(100 - Number(e.target.value))}
              className="flex-1 h-1.5 accent-[#161614] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleMobileScrub(0)}
              className={`font-mono-code text-[10px] uppercase tracking-wider transition-colors ${
                mobileReveal < 40 ? "text-[#c85226] font-semibold" : "text-[#7c7970]"
              }`}
            >
              Real
            </button>
          </div>
        </div>

        {/* Two clean, high-contrast entry cards aligned directly under each half of the portrait */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-md mx-auto">
          <button
            type="button"
            onClick={() => enterRoute("/pessoal", "left")}
            className="text-left p-3.5 sm:p-4 rounded-2xl bg-[#f3f6fc] border border-[#2c5da9]/20 active:scale-[0.99] transition-all flex flex-col justify-between gap-2"
          >
            <div>
              <span className="font-mono-code text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#2c5da9]">
                Lado pessoal
              </span>
              <h1 className="font-serif-editorial italic text-[1.65rem] sm:text-3xl text-[#161614] leading-[0.98] mt-1">
                Fora do código
              </h1>
              <p className="text-[11px] sm:text-xs text-[#5e5c55] leading-snug mt-1.5">
                Cruzeiro, música, jogos e 3D.
              </p>
            </div>
            <span className="font-mono-code text-[11px] font-medium text-[#2c5da9] pt-1">
              Explorar →
            </span>
          </button>

          <button
            type="button"
            onClick={() => enterRoute("/profissional", "right")}
            className="text-left p-3.5 sm:p-4 rounded-2xl bg-[#161614] text-[#f7f6f2] border border-[#161614] active:scale-[0.99] transition-all shadow-md flex flex-col justify-between gap-2"
          >
            <div>
              <span className="font-mono-code text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#e07a52]">
                Portfólio técnico
              </span>
              <h2 className="text-[1.35rem] sm:text-2xl font-extrabold tracking-tight leading-none mt-1.5">
                Engenharia
              </h2>
              <p className="text-[11px] sm:text-xs text-white/75 leading-snug mt-1.5">
                32 projetos, +170 PRs e TCC ao vivo.
              </p>
            </div>
            <span className="font-mono-code text-[11px] font-medium text-[#e07a52] pt-1">
              Ver portfólio →
            </span>
          </button>
        </div>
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
          {/* Base layer: Real photographic Gabriel (Engenharia) */}
          <img
            src="/hero/gabriel-real.jpg"
            alt="Gabriel Monteiro"
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
          />

          {/* Clipped layer: Pixel-aligned artistic painted Gabriel (Pessoal) */}
          <motion.img
            src="/hero/gabriel-art.jpg"
            alt="Gabriel Monteiro versão artística"
            draggable={false}
            style={{ clipPath: artClipPath }}
            className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none"
          />

          {/* Hairline optical lens seam tracking exact face split */}
          <motion.div
            aria-hidden="true"
            style={{ left: seamLeft }}
            className="absolute top-[24%] bottom-[8%] w-px bg-gradient-to-b from-transparent via-[#161614]/25 to-transparent pointer-events-none"
          />
        </motion.div>
      </div>

      {/* ================= DESKTOP ASYMMETRIC SIDE CONTENT (md+) ================= */}
      <div className="hidden md:flex relative z-20 w-full max-w-6xl mx-auto px-8 lg:px-10 flex-1 items-center justify-between pointer-events-none">
        {/* LEFT: Pessoal (Editorial Serif + interest chips) */}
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

          {/* Subtle interactive personal chips */}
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

        {/* RIGHT: Engenharia (Clean bold sans + direct clickable project shortcuts) */}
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

          {/* Direct clickable shortcuts to real featured projects */}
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

          {/* Live optical split indicator bar */}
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
