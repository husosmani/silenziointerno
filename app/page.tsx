"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Moon,
  Headphones,
  CloudRain,
  Waves,
  Flame,
  Sparkles,
  Send,
} from "lucide-react";

const moods = [
  { icon: CloudRain, label: "Triste", sound: "Pioggia leggera" },
  { icon: Waves, label: "Sereno", sound: "Onde lente" },
  { icon: Moon, label: "Ansioso", sound: "Notte calma" },
  { icon: Flame, label: "Arrabbiato", sound: "Camino caldo" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070A12] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1B2440_0%,#070A12_45%,#05060A_100%)]" />
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(120deg,transparent_0%,rgba(120,140,255,0.18)_50%,transparent_100%)]" />

      <main className="relative z-10">
        <section className="min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 mb-8"
            >
              <Moon className="w-4 h-4" />
              Il tuo rituale serale personalizzato
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-5xl md:text-7xl font-semibold tracking-tight leading-tight"
            >
              Lascia andare
              <span className="block text-white/70">
                la tua giornata.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-8 text-lg md:text-xl text-white/65 max-w-2xl mx-auto leading-relaxed"
            >
              Racconta come ti senti. SilenzioInterno trasforma i tuoi
              pensieri in un audio calmo, umano e personale, pensato per
              accompagnarti verso il riposo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="rounded-2xl px-7 py-4 text-base bg-white text-[#070A12] hover:bg-white/90 shadow-xl shadow-white/10 transition">
                <Headphones className="w-5 h-5 inline mr-2" />
                Inizia il tuo momento
              </button>

              <button className="rounded-2xl px-7 py-4 text-base border border-white/15 bg-white/5 text-white hover:bg-white/10 transition">
                Scopri come funziona
              </button>
            </motion.div>
          </div>
        </section>

        <section className="px-6 pb-28">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5">
            {[
              [
                "Racconta",
                "Scrivi com’è andata oggi, anche solo poche righe.",
              ],
              [
                "Ascolta",
                "L’AI crea una voce empatica con ritmo lento e naturale.",
              ],
              [
                "Rallenta",
                "Un sottofondo adatto al tuo stato emotivo ti accompagna.",
              ],
            ].map(([title, text], i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-2xl shadow-black/20 p-7">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center mb-5">
                    <Sparkles className="w-5 h-5 text-white/80" />
                  </div>

                  <h3 className="text-xl font-medium text-white mb-3">
                    {title}
                  </h3>

                  <p className="text-white/60 leading-relaxed">
                    {text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-28">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-white/45 mb-4">
                Atmosfere dinamiche
              </p>

              <h2 className="text-4xl md:text-5xl font-semibold leading-tight mb-6">
                Ogni stato d’animo ha il suo silenzio.
              </h2>

              <p className="text-white/62 text-lg leading-relaxed">
                Tristezza, ansia, rabbia, serenità o sonno:
                SilenzioInterno adatta voce, ritmo e atmosfera per
                creare un’esperienza più vicina a quello che stai vivendo.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {moods.map(({ icon: Icon, label, sound }) => (
                <div
                  key={label}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl p-6"
                >
                  <Icon className="w-7 h-7 text-white/80 mb-5" />

                  <h3 className="text-lg font-medium text-white">
                    {label}
                  </h3>

                  <p className="text-white/50 mt-2">
                    {sound}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-32">
          <div className="max-w-4xl mx-auto rounded-[2rem] border border-white/10 bg-white/[0.07] backdrop-blur-xl p-8 md:p-12 shadow-2xl shadow-black/30">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                <Send className="w-5 h-5" />
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  Crea la tua esperienza
                </h2>

                <p className="text-white/50">
                  Una prima anteprima del futuro form.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-sm text-white/60">
                  Come ti senti stasera?
                </label>

                <div className="mt-3 grid sm:grid-cols-3 gap-3">
                  {[
                    "Triste",
                    "Ansioso",
                    "Voglio dormire",
                  ].map((item) => (
                    <button
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white/80 hover:bg-white/10 transition"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-white/60">
                  Raccontami com’è andata oggi…
                </label>

                <div className="mt-3 min-h-[120px] rounded-2xl border border-white/10 bg-black/20 p-4 text-white/35">
                  Scrivi liberamente quello che vuoi lasciare andare.
                </div>
              </div>

              <button className="w-full rounded-2xl py-4 bg-white text-[#070A12] hover:bg-white/90 transition">
                Ricevi il tuo momento di calma
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}