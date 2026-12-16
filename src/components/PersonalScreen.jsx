import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { StarsCanvas } from "./canvas";
import { PROFILE_INFO } from "../constants";
import "../split.css";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const PersonalScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      className="relative w-full min-h-screen overflow-x-hidden text-white"
      style={{
        background:
          "linear-gradient(155deg, #070a17 0%, #0c122b 52%, #0a0f24 100%)",
      }}
    >
      {/* Stars background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-80">
        <StarsCanvas />
      </div>

      {/* Subtle shooting stars */}
      <div className="comet-container fixed inset-0 z-0 opacity-50">
        <div className="comet" />
        <div className="comet" />
        <div className="comet" />
      </div>

      {/* Sticky minimalist navigation */}
      <header className="sticky top-0 z-40 bg-[#070a17]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-10 h-14 sm:h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="editorial-link text-sm font-medium text-white/90"
            >
              <span>←</span> Início
            </Link>
            <span className="hidden sm:inline text-white/20">/</span>
            <span className="hidden sm:inline font-semibold text-sm tracking-tight text-white/90">
              Gabriel Monteiro
            </span>
          </div>

          <Link
            to="/profissional"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-mono-code text-white/90 hover:bg-white hover:text-[#070a17] transition-colors"
          >
            Ver projetos ↗
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 pt-10 sm:pt-24 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-white/60">
            01 / Fora do terminal
          </span>
          <h1 className="font-serif-editorial italic text-5xl sm:text-7xl leading-[0.98] text-white mt-4">
            Sobre mim
          </h1>
          <p className="mt-6 text-white/70 max-w-2xl text-base sm:text-lg leading-relaxed">
            Além das aulas de Engenharia de Software na UnB e dos projetos de código, gosto de acompanhar futebol, jogar com amigos, ouvir música e testar ideias aleatórias que às vezes viram projetos reais, como jogos multiplayer ou experimentos em 3D.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 border-t border-white/10 pt-8 sm:pt-12">
          {/* Cruzeiro feature block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="md:col-span-5 p-6 sm:p-8 rounded-2xl flex flex-col justify-between min-h-[200px] sm:min-h-[240px]"
            style={{
              background:
                "linear-gradient(145deg, rgba(28,75,142,0.55) 0%, rgba(12,34,76,0.65) 100%)",
              border: "1px solid rgba(114, 165, 240, 0.25)",
            }}
          >
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-white/60">
              Time do coração
            </span>
            <div className="mt-8">
              <h2 className="font-serif-editorial text-4xl text-white">
                Cruzeiro
              </h2>
              <p className="text-white/70 text-sm mt-1">Esporte Clube</p>
              <p className="text-white/70 text-xs mt-5 italic">
                &ldquo;Uma vez Cruzeiro, Cruzeiro até morrer.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Hobbies */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE_OUT_EXPO }}
            className="md:col-span-3 p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm"
          >
            <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-white/60">
              Interesses
            </span>
            <ul className="mt-6 space-y-3 text-base text-white/90">
              <li>Futebol</li>
              <li>Jogos</li>
              <li>Música</li>
              <li>Programação 3D</li>
              <li>Projetos paralelos</li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: EASE_OUT_EXPO }}
            className="md:col-span-4 p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm flex flex-col justify-between"
          >
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-white/60">
                Onde me encontrar
              </span>
              <div className="mt-6 flex flex-col gap-3.5 text-sm text-white/80">
                <a
                  href={PROFILE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link w-fit hover:text-white"
                >
                  GitHub / GabrielSMonteiro ↗
                </a>
                <a
                  href={PROFILE_INFO.gitlab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link w-fit hover:text-white"
                >
                  GitLab / GabrielSMonteiro ↗
                </a>
                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link w-fit hover:text-white"
                >
                  LinkedIn / gabrielsantosmonteiro ↗
                </a>
                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="editorial-link w-fit max-w-full break-all sm:break-normal text-white/75 hover:text-white"
                >
                  {PROFILE_INFO.email}
                </a>
              </div>
            </div>

            <Link
              to="/profissional"
              className="mt-8 pt-5 border-t border-white/10 text-xs font-mono-code uppercase tracking-[0.18em] text-white/60 hover:text-white transition-colors"
            >
              Ir para o portfólio técnico →
            </Link>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
};

export default PersonalScreen;
