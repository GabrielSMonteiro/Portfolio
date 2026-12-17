import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { StarsCanvas } from "./canvas";
import { PROFILE_INFO } from "../constants";
import "../split.css";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const GEO_QUIZ = [
  {
    clue: "País sem saída para o mar na Ásia Central, o maior do mundo nessa categoria.",
    options: ["Cazaquistão", "Mongólia", "Uzbequistão"],
    answer: "Cazaquistão",
    fact: "Tem mais de 2,7 milhões de km² e faz fronteira com Rússia e China.",
  },
  {
    clue: "Pequeno país europeu encravado nos Pirineus, entre a França e a Espanha.",
    options: ["Liechtenstein", "Andorra", "San Marino"],
    answer: "Andorra",
    fact: "A língua oficial é o catalão e boa parte do território fica acima de 1.000m.",
  },
  {
    clue: "Fica no norte da África e tem a maior área territorial do continente.",
    options: ["Argélia", "Líbia", "Egito"],
    answer: "Argélia",
    fact: "Mais de 80% do território argelino é ocupado pelo Deserto do Saara.",
  },
  {
    clue: "País da América do Sul cuja capital é Paramaribo e o idioma oficial é o holandês.",
    options: ["Guiana", "Suriname", "Trinidad e Tobago"],
    answer: "Suriname",
    fact: "É o menor país independente da América do Sul em área territorial.",
  },
];

const SPORTS_HISTORY = [
  "Futebol",
  "Tênis de mesa",
  "Natação",
  "Vôlei",
];

const PersonalScreen = () => {
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);

  const currentQ = GEO_QUIZ[quizIdx];
  const answered = selectedOpt !== null;
  const isCorrect = selectedOpt === currentQ.answer;

  const handleNextQuiz = () => {
    setSelectedOpt(null);
    setQuizIdx((prev) => (prev + 1) % GEO_QUIZ.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      className="relative w-full min-h-screen overflow-x-clip text-white"
      style={{
        background:
          "linear-gradient(155deg, #070a17 0%, #0b132b 52%, #080d1e 100%)",
      }}
    >
      {/* Stars background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-75">
        <StarsCanvas />
      </div>

      {/* Subtle shooting stars */}
      <div className="comet-container fixed inset-0 z-0 opacity-40">
        <div className="comet" />
        <div className="comet" />
        <div className="comet" />
      </div>

      {/* Sticky minimalist navigation */}
      <header className="sticky top-0 z-40 bg-[#070a17]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-10 h-14 sm:h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="editorial-link text-xs sm:text-sm font-medium text-white/90 whitespace-nowrap"
            >
              <span>←</span> Início
            </Link>
            <span className="hidden sm:inline text-white/20">/</span>
            <span className="hidden sm:inline font-semibold text-sm tracking-tight text-white/90">
              Gabriel Santos Monteiro
            </span>
          </div>

          <Link
            to="/profissional"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-mono-code text-white/90 hover:bg-white hover:text-[#070a17] transition-colors whitespace-nowrap"
          >
            Ver projetos ↗
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10 pt-10 sm:pt-20 pb-20 sm:pb-24 space-y-12 sm:space-y-16">
        {/* ================= PERSONAL INTRO ================= */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="max-w-3xl space-y-5"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/60">
            <span>23 anos</span>
            <span className="text-white/25">/</span>
            <span>Brasília, DF</span>
            <span className="text-white/25">/</span>
            <span>Raízes mineiras</span>
          </div>

          <h1 className="font-serif-editorial italic text-5xl sm:text-7xl leading-[0.98] text-white">
            Gabriel, fora do código
          </h1>

          <p className="text-white/80 text-base sm:text-lg leading-relaxed">
            Meu nome é Gabriel Santos Monteiro, tenho 23 anos e gosto de um pouco de tudo: de números e mapas até terrários, animes, futebol e videogame com amigos. Essa página é um retrato mais honesto de quem eu sou longe do editor de código.
          </p>
        </motion.section>

        {/* ================= BENTO MOSAIC OF REAL INTERESTS ================= */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* 1. CRUZEIRO (Hero passion card) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="relative md:col-span-7 p-6 sm:p-8 rounded-2xl overflow-hidden flex flex-col justify-between min-h-[250px] group"
            style={{
              background:
                "linear-gradient(145deg, rgba(24, 68, 138, 0.72) 0%, rgba(11, 29, 71, 0.82) 100%)",
              border: "1px solid rgba(125, 178, 255, 0.28)",
            }}
          >
            {/* Minimalist Southern Cross constellation SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute right-5 top-5 w-24 h-24 text-white/20 group-hover:text-white/35 transition-colors duration-500"
              fill="currentColor"
            >
              <circle cx="60" cy="20" r="3.2" />
              <circle cx="60" cy="96" r="4" />
              <circle cx="28" cy="54" r="3" />
              <circle cx="92" cy="50" r="3.4" />
              <circle cx="74" cy="68" r="2.2" />
            </svg>

            <div className="space-y-3 relative z-10">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#9ec5ff]">
                Futebol e família
              </span>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-white leading-none">
                Cruzeiro Esporte Clube
              </h2>
              <p className="text-white/85 text-sm sm:text-[15px] leading-relaxed max-w-lg pt-1">
                Por ter família mineira, sou torcedor fanático do Cruzeiro desde criança. É o time do meu pai e uma paixão que sempre me acompanhou, nos jogos bons e nos sofridos.
              </p>
            </div>

            <p className="relative z-10 text-white/70 text-xs mt-6 italic font-serif-editorial tracking-wide">
              &ldquo;Uma vez Cruzeiro, Cruzeiro até morrer.&rdquo;
            </p>
          </motion.article>

          {/* 2. MATEMÁTICA & CÁLCULO 1 */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="md:col-span-5 p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
            style={{
              background: "rgba(255, 255, 255, 0.045)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <div className="space-y-3">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#a5b4fc]">
                Números e ensino
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl text-white leading-tight">
                Matemática e Cálculo 1
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Sempre gostei muito de números, lógica e cálculos. Esse gosto virou rotina na UnB: dou tutoria de Cálculo 1 há um pouco mais de 3 anos no Programa Elos, ajudando calouros a destravarem limites, derivadas e integrais.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-mono-code text-xs text-white/60">
              <span>Tutoria de Cálculo 1</span>
              <span className="text-[#a5b4fc]">+3 anos</span>
            </div>
          </motion.article>

          {/* 3. BIOLOGIA, PALUDÁRIOS & TERRÁRIOS */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="md:col-span-6 p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(150deg, rgba(19, 62, 46, 0.55) 0%, rgba(11, 29, 26, 0.72) 100%)",
              border: "1px solid rgba(110, 231, 183, 0.22)",
            }}
          >
            <div className="space-y-3">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#6ee7b7]">
                Biologia e natureza
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl text-white leading-tight">
                Terrários e paludários
              </h2>
              <p className="text-white/85 text-sm sm:text-[15px] leading-relaxed">
                Gosto muito de biologia, animais e plantas em geral. Sou apaixonado por assistir vídeos de montagem de paludários e terrários fechados, entendendo como cada camada funciona, além de colocar a mão na massa e montar os meus próprios.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Terrários", "Paludários", "Plantas", "Ecossistemas em miniatura"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="font-mono-code text-[11px] px-2.5 py-1 rounded-full text-[#a7f3d0]"
                    style={{
                      background: "rgba(16, 185, 129, 0.14)",
                      border: "1px solid rgba(110, 231, 183, 0.22)",
                    }}
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.article>

          {/* 4. GEOGRAFIA & MAPA-MÚNDI (with subtle interactive mini-quiz) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="md:col-span-6 p-6 sm:p-8 rounded-2xl flex flex-col justify-between gap-5"
            style={{
              background:
                "linear-gradient(150deg, rgba(66, 46, 18, 0.45) 0%, rgba(20, 20, 34, 0.78) 100%)",
              border: "1px solid rgba(251, 191, 36, 0.22)",
            }}
          >
            <div className="space-y-3">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#fcd34d]">
                Geografia e culturas
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl text-white leading-tight">
                Montar o mapa-múndi
              </h2>
              <p className="text-white/85 text-sm leading-relaxed">
                Um dos meus hobbies favoritos é montar o mapa-múndi, adivinhar países e suas posições e aprender um pouco mais sobre a história e a cultura de cada lugar.
              </p>
            </div>

            {/* Light interactive geography trivia card */}
            <div
              className="rounded-xl p-4 space-y-3"
              style={{
                background: "rgba(7, 10, 23, 0.55)",
                border: "1px solid rgba(255, 255, 255, 0.10)",
              }}
            >
              <div className="flex items-center justify-between text-[11px] font-mono-code text-white/60">
                <span>Mini desafio de geografia</span>
                <span>
                  {quizIdx + 1}/{GEO_QUIZ.length}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-white/90 leading-snug">
                {currentQ.clue}
              </p>

              <div className="flex flex-wrap gap-2">
                {currentQ.options.map((opt) => {
                  const chosen = selectedOpt === opt;
                  const rightOpt = opt === currentQ.answer;
                  let btnStyle = {
                    background: "rgba(255, 255, 255, 0.07)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    color: "#ffffff",
                  };
                  if (answered && rightOpt) {
                    btnStyle = {
                      background: "rgba(16, 185, 129, 0.24)",
                      border: "1px solid rgba(110, 231, 183, 0.55)",
                      color: "#a7f3d0",
                    };
                  } else if (answered && chosen && !rightOpt) {
                    btnStyle = {
                      background: "rgba(244, 63, 94, 0.22)",
                      border: "1px solid rgba(251, 113, 133, 0.5)",
                      color: "#fecdd3",
                    };
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => setSelectedOpt(opt)}
                      style={btnStyle}
                      className="px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:opacity-95 disabled:cursor-default"
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {answered && (
                  <motion.div
                    key={quizIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="pt-1 flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-white/80 leading-snug">
                      <strong className={isCorrect ? "text-[#6ee7b7]" : "text-[#fcd34d]"}>
                        {isCorrect ? "Acertou." : `Era ${currentQ.answer}.`}
                      </strong>{" "}
                      {currentQ.fact}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextQuiz}
                      className="shrink-0 font-mono-code text-[11px] text-[#fcd34d] hover:underline"
                    >
                      Próximo →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.article>

          {/* 5. VIDEO GAMES */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="md:col-span-5 p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
            style={{
              background: "rgba(255, 255, 255, 0.045)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <div className="space-y-3">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#fda4af]">
                Video games
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl text-white leading-tight">
                Do clássico ao co-op
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Meu jogo favorito de todos os tempos é{" "}
                <span className="text-white font-medium">Resident Evil 4 (2005)</span>{" "}
                (e confesso que ainda não terminei de zerar o Remake). Ultimamente tenho jogado mais{" "}
                <span className="text-white font-medium">CS2</span> e jogos cooperativos com amigos como{" "}
                <span className="text-white font-medium">R.E.P.O.</span>,{" "}
                <span className="text-white font-medium">Peak</span> e{" "}
                <span className="text-white font-medium">YapYap</span>.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {["Resident Evil 4 (2005)", "CS2", "R.E.P.O.", "Peak", "YapYap"].map(
                (game) => (
                  <span
                    key={game}
                    className="font-mono-code text-[11px] px-2.5 py-1 rounded-full text-white/80"
                    style={{
                      background: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                    }}
                  >
                    {game}
                  </span>
                )
              )}
            </div>
          </motion.article>

          {/* 6. ANIMES */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="md:col-span-4 p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
            style={{
              background: "rgba(255, 255, 255, 0.045)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <div className="space-y-3">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#fdba74]">
                Animes
              </span>
              <h2 className="font-serif-editorial text-3xl text-white leading-tight">
                Paixão recente
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Comecei a acompanhar animes há pouco tempo e fui me apaixonando rápido.{" "}
                <span className="text-white font-medium">One Piece</span> já virou o meu favorito, e no momento estou assistindo{" "}
                <span className="text-white font-medium">Spy x Family</span>.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 space-y-1.5 text-xs font-mono-code">
              <div className="flex justify-between">
                <span className="text-white/50">Favorito</span>
                <span className="text-[#fdba74]">One Piece</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Assistindo agora</span>
                <span className="text-white/90">Spy x Family</span>
              </div>
            </div>
          </motion.article>

          {/* 7. ESPORTES & ROTINA */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="md:col-span-3 p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
            style={{
              background: "rgba(255, 255, 255, 0.045)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <div className="space-y-3">
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#7dd3fc]">
                Esportes
              </span>
              <h2 className="font-serif-editorial text-3xl text-white leading-tight">
                Movimento
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Já pratiquei bastante esporte, hoje estou um pouco afastado das quadras e mantendo o ritmo com caminhadas pelo parque.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {SPORTS_HISTORY.map((sport) => (
                <span
                  key={sport}
                  className="font-mono-code text-[11px] px-2.5 py-1 rounded-full text-white/75"
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                  }}
                >
                  {sport}
                </span>
              ))}
            </div>
          </motion.article>
        </section>

        {/* ================= PURPOSE / DREAM ================= */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="rounded-2xl p-7 sm:p-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, rgba(28, 75, 142, 0.22) 100%)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-white/60">
            O que me move
          </span>
          <p className="font-serif-editorial text-2xl sm:text-4xl text-white leading-snug mt-4 max-w-3xl">
            Tenho o sonho de construir algo que gere impacto real para a sociedade e melhore a vida das pessoas de verdade, começando pela minha família.
          </p>
        </motion.section>

        {/* ================= CONTACT & NAVIGATION ================= */}
        <section className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/50 block">
              Onde me encontrar
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80">
              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE_INFO.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white"
              >
                GitLab ↗
              </a>
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://lattes.cnpq.br/5949460312841657"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link hover:text-white"
              >
                Lattes ↗
              </a>
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="editorial-link break-all sm:break-normal text-white/75 hover:text-white"
              >
                {PROFILE_INFO.email}
              </a>
            </div>
          </div>

          <Link
            to="/profissional"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070a17] text-xs font-mono-code uppercase tracking-wider font-semibold hover:bg-[#9ec5ff] transition-colors shrink-0"
          >
            Ir para o portfólio técnico →
          </Link>
        </section>
      </main>
    </motion.div>
  );
};

export default PersonalScreen;
