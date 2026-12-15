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

  useEffect(() => {
    if (transitioning === "left") {
      rawReveal.set(100);
    } else if (transitioning === "right") {
      rawReveal.set(0);
    }
  }, [transitioning, rawReveal]);

  const handlePointerMove = (e) => {
    if (transitioning) return;
    const width = window.innerWidth || 1;
    const ratio = e.clientX / width;
    const clamped = Math.max(0, Math.min(1, (ratio - 0.14) / 0.72));
    rawReveal.set((1 - clamped) * 100);
    setHoverSide(ratio < 0.5 ? "left" : "right");
  };

  const handlePointerLeave = () => {
    if (transitioning) return;
    rawReveal.set(50);
    setHoverSide(null);
  };

  const enterRoute = (target, side) => {
    if (transitioning) return;
    setTransitioning(side);
    setTimeout(() => {
      navigate(target);
    }, 480);
  };

  const handleStageClick = (e) => {
    if (transitioning) return;
    if (e.target.closest("a, button")) return;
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
      onClick={handleStageClick}
      className="relative w-full h-screen overflow-hidden bg-white text-[#161614] select-none cursor-pointer"
    >
      {/* Left ambient organic watercolor wash (Cruzeiro cobalt + warm gold) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: leftGlowOpacity }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-0"
      >
        <div
          className="absolute -left-24 top-1/4 w-[460px] h-[460px] rounded-full blur-3xl"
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
          className="absolute -right-24 top-1/3 w-[440px] h-[440px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(200, 82, 38, 0.11) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Giant editorial ghost typography behind portrait (opposite parallax depth) */}
      <motion.div
        aria-hidden="true"
        style={{ x: giantTextX }}
        className="pointer-events-none absolute inset-x-0 top-[15%] sm:top-[12%] flex justify-center z-0 overflow-hidden"
      >
        <span className="font-serif-editorial italic text-[22vw] sm:text-[18vw] leading-none tracking-[-0.04em] text-[#161614]/[0.045] whitespace-nowrap">
          Gabriel Monteiro
        </span>
      </motion.div>

      {/* Top clean navigation bar with personal GM monogram */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="relative z-30 max-w-6xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <img
            src="/logo.svg"
            alt="Monograma GM"
            className="w-8 h-8 rounded-lg shadow-sm"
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

        <nav className="flex items-center gap-5 sm:gap-7 text-xs sm:text-sm text-[#5e5c55]">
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

      {/* ================= CENTER SPLIT-FACE PORTRAIT ================= */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pointer-events-none">
        <motion.div
          style={{ x: portraitX }}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          className="relative w-[88vw] max-w-[650px] h-[70vh] sm:h-[85vh] max-h-[750px] aspect-square"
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
            className="hidden md:block absolute top-[24%] bottom-[8%] w-px bg-gradient-to-b from-transparent via-[#161614]/25 to-transparent pointer-events-none"
          />
        </motion.div>
      </div>

      {/* ================= ASYMMETRIC ORIGINAL SIDE CONTENT ================= */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-10 h-[calc(100vh-5rem)] flex flex-col md:flex-row items-center justify-between pointer-events-none">
        {/* LEFT: Pessoal (Editorial Serif + interest chips) */}
        <motion.div
          style={{ opacity: leftOpacity, y: leftY }}
          className="w-full md:w-[300px] lg:w-[340px] text-center md:text-left pt-3 md:pt-0 md:-mt-16 pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => enterRoute("/pessoal", "left")}
            className="group text-center md:text-left focus:outline-none"
          >
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#2c5da9]">
              Lado pessoal
            </span>
            <h1 className="font-serif-editorial italic text-5xl sm:text-6xl lg:text-[4.6rem] text-[#161614] leading-[0.95] mt-1 group-hover:text-[#2c5da9] transition-colors duration-300">
              Fora do código
            </h1>
            <p className="mt-3 text-sm text-[#5e5c55] leading-relaxed max-w-[260px] mx-auto md:mx-0">
              Quem sou além dos repositórios, minhas paixões e ideias paralelas.
            </p>
          </button>

          {/* Subtle interactive personal chips */}
          <div className="hidden md:flex flex-wrap gap-1.5 mt-5">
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
          className="w-full md:w-[310px] lg:w-[350px] text-center md:text-right pb-20 md:pb-0 md:-mt-16 pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => enterRoute("/profissional", "right")}
            className="group text-center md:text-right focus:outline-none"
          >
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-[#c85226]">
              Portfólio técnico
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.04em] text-[#161614] leading-[0.98] mt-1.5 group-hover:text-[#c85226] transition-colors duration-300">
              Engenharia
            </h2>
            <p className="mt-3 text-sm text-[#5e5c55] leading-relaxed max-w-[270px] mx-auto md:ml-auto md:mr-0">
              Full stack, mobile, sistemas embarcados e mais de 170 PRs integrados.
            </p>
          </button>

          {/* Direct clickable shortcuts to real featured projects */}
          <div className="hidden md:flex flex-wrap justify-end gap-1.5 mt-5">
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

      {/* ================= ORIGINAL FLOATING STUDIO DOCK ================= */}
      <div className="fixed bottom-5 inset-x-0 flex justify-center z-30 px-4">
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
          <div className="hidden sm:block relative w-20 h-1.5 rounded-full bg-[#161614]/10 overflow-hidden">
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
