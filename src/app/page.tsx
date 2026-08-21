"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Cherry,
  Flame,
  Gamepad2,
  Mountain,
  ScrollText,
  Shield,
  Sparkles,
  Swords,
  CircleDot,
  Trophy,
  Users,
} from "lucide-react"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1800&q=85"

const FEATURED_GAMES = [
  { id: "snake", name: "Serpent Ronin", emoji: "🐍", desc: "Guide the shrine serpent through lantern-lit lanes without breaking formation.", color: "from-emerald-500/25 to-lime-500/10", difficulty: "Initiate", players: "12.4K" },
  { id: "2048", name: "Tatami 2048", emoji: "🧩", desc: "Slide clan crests across the tatami and forge the legendary tile.", color: "from-amber-500/25 to-yellow-500/10", difficulty: "Strategist", players: "9.8K" },
  { id: "tic-tac-toe", name: "Duel Grid", emoji: "⚔️", desc: "Outread your rival in a three-mark duel of patience and precision.", color: "from-red-500/25 to-rose-500/10", difficulty: "Initiate", players: "15.1K" },
  { id: "memory-match", name: "Kitsune Memory", emoji: "🦊", desc: "Reveal enchanted cards, match spirits, and beat the moonlit timer.", color: "from-pink-500/25 to-fuchsia-500/10", difficulty: "Strategist", players: "7.2K" },
  { id: "flappy-bird", name: "Crane Flight", emoji: "🪽", desc: "Tap through bamboo gates as a paper crane rides the evening wind.", color: "from-cyan-500/25 to-sky-500/10", difficulty: "Ronin", players: "18.6K" },
  { id: "minesweeper", name: "Shogun Mines", emoji: "💣", desc: "Read the battlefield, mark the traps, and keep the province safe.", color: "from-slate-500/25 to-stone-500/10", difficulty: "Ronin", players: "6.3K" },
]

const STATS = [
  { label: "Clans Online", value: "24,500+", icon: Users },
  { label: "Duels Fought", value: "1.2M+", icon: Swords },
  { label: "Honor Scores", value: "890K+", icon: Trophy },
  { label: "Season", value: "Sakura", icon: Cherry },
]

const STEPS = [
  { step: "壱", title: "Enter the Dojo", desc: "Create your warrior profile and choose a crest in seconds.", icon: ScrollText, color: "text-sakura" },
  { step: "弐", title: "Choose a Trial", desc: "Pick arcade challenges reskinned as samurai-era trials.", icon: Gamepad2, color: "text-lantern" },
  { step: "参", title: "Rise in Honor", desc: "Post scores, earn XP, and climb the moonlit leaderboard.", icon: Trophy, color: "text-gold" },
]

const FEATURES = [
  { icon: Swords, title: "Animated Duel Energy", desc: "Cards, buttons, and sections move with blade-smooth motion and ember trails.", color: "text-sakura" },
  { icon: Mountain, title: "Feudal Japan Mood", desc: "Torii gates, misty mountains, sakura petals, parchment panels, and lantern glows.", color: "text-mist" },
  { icon: Shield, title: "Honor Leaderboards", desc: "Compete like rival clans with ranks, score legends, and seasonal bragging rights.", color: "text-gold" },
  { icon: Flame, title: "Instant Browser Trials", desc: "No downloads. Draw your blade and play directly from your browser.", color: "text-lantern" },
]

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const item = {
  hidden: { y: 28, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.55 } },
}

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <section className="relative min-h-[94vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center scale-105" style={{ backgroundImage: `url(${HERO_IMAGE})` }} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,5,10,0.96)_0%,rgba(25,7,12,0.78)_45%,rgba(8,5,10,0.88)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(255,83,123,0.24),transparent_34%),radial-gradient(circle_at_25%_70%,rgba(255,184,77,0.16),transparent_36%)]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute right-6 top-28 hidden lg:block text-[13rem] leading-none text-white/[0.035] font-black vertical-rl select-none"
        >
          武士道
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sakura/10 border border-sakura/30 text-sakura text-sm font-bold mb-8 shadow-[0_0_30px_rgba(255,83,123,0.16)]"
            >
              <Sparkles size={14} /> Anime Samurai Arcade — Edo Night Edition
            </motion.div>

            <motion.h1
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.92] tracking-tight mb-8"
            >
              Enter the
              <br />
              <span className="samurai-text">Moonlit Dojo.</span>
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="text-lg sm:text-xl text-parchment/75 max-w-2xl mx-auto lg:mx-0 mb-12 leading-relaxed"
            >
              A medieval samurai-era gaming portal with anime atmosphere, drifting sakura petals, glowing lanterns, and competitive arcade trials.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link href="/games">
                <button className="btn-glow flex items-center gap-2 group text-white">
                  Draw Your Blade <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </Link>
              <Link href="/leaderboard">
                <button className="btn-outline">View Honor Board</button>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="relative hidden lg:block"
          >
            <div className="anime-poster glass-card-static p-6 min-h-[560px] flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=85')] bg-cover bg-center opacity-45" />
              <div className="absolute inset-0 bg-gradient-to-t from-gaming-bg via-gaming-bg/35 to-transparent" />
              <div className="relative flex justify-between items-start">
                <span className="badge badge-sakura">Season I</span>
                <span className="text-5xl animate-float">⛩️</span>
              </div>
              <div className="relative">
                <p className="text-sm uppercase tracking-[0.35em] text-sakura font-black mb-3">Featured Trial</p>
                <h2 className="text-4xl font-black mb-3">Ronin Rush</h2>
                <p className="text-parchment/70 mb-6">Challenge the clan ladder through games wrapped in feudal anime style.</p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {STATS.slice(0, 3).map((stat) => (
                    <div key={stat.label} className="rounded-2xl bg-black/30 border border-white/10 p-3 backdrop-blur-md">
                      <p className="text-lg font-black text-gold">{stat.value}</p>
                      <p className="text-[10px] text-parchment/50 uppercase">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 -mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="glass-card-static p-2 lantern-border">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {STATS.map((stat, i) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className={`flex flex-col items-center py-5 px-4 ${i < STATS.length - 1 ? "md:border-r border-gaming-border/40" : ""}`}>
                    <Icon size={18} className="text-sakura mb-2" />
                    <p className="text-xl sm:text-2xl font-black text-white">{stat.value}</p>
                    <p className="text-xs text-parchment/45 font-medium mt-1">{stat.label}</p>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-28 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-sm font-bold uppercase tracking-widest text-sakura mb-3">Path of the Player</p>
            <h2 className="text-3xl sm:text-4xl font-black">Train Like a Digital Samurai</h2>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s) => {
              const Icon = s.icon
              return (
                <motion.div key={s.step} variants={item} className="glass-card p-8 text-center group relative overflow-hidden">
                  <div className="absolute -right-6 -top-8 text-8xl text-white/[0.03] font-black">{s.step}</div>
                  <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gaming-surface border border-gaming-border/50 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform">
                    <Icon size={24} className={s.color} />
                  </div>
                  <span className="text-xs font-bold text-parchment/35 tracking-widest">STEP {s.step}</span>
                  <h3 className="text-xl font-bold mt-2 mb-3 text-white">{s.title}</h3>
                  <p className="text-parchment/55 text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-28 relative bg-gaming-surface/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-sm font-bold uppercase tracking-widest text-gold mb-3">Anime Era Upgrade</p>
            <h2 className="text-3xl sm:text-4xl font-black">Built with Spirit & Motion</h2>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <motion.div key={f.title} variants={item} className="glass-card p-7 group">
                  <div className="w-12 h-12 rounded-xl bg-gaming-surface border border-gaming-border/50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon size={22} className={f.color} />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-white">{f.title}</h3>
                  <p className="text-parchment/50 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-28 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-sakura mb-3">Dojo Trials</p>
              <h2 className="text-3xl sm:text-4xl font-black">Pick Your Challenge</h2>
            </div>
            <Link href="/games" className="flex items-center gap-1.5 text-sakura text-sm font-bold hover:gap-3 transition-all">
              View All Trials <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_GAMES.map((game) => (
              <motion.div key={game.id} variants={item}>
                <Link href={`/games/${game.id}`}>
                  <div className="glass-card overflow-hidden group cursor-pointer h-full flex flex-col">
                    <div className={`h-36 bg-gradient-to-br ${game.color} flex items-center justify-center relative overflow-hidden`}>
                      <div className="absolute inset-0 bamboo-lines opacity-30" />
                      <span className="text-5xl group-hover:scale-125 transition-transform duration-300 drop-shadow-[0_0_20px_rgba(255,83,123,0.35)]">{game.emoji}</span>
                      <div className="absolute top-3 right-3"><span className="badge badge-sakura">{game.difficulty}</span></div>
                    </div>
                    <div className="p-5 flex-grow flex flex-col">
                      <h3 className="text-lg font-bold text-white mb-1.5">{game.name}</h3>
                      <p className="text-parchment/50 text-sm mb-4 flex-grow leading-relaxed">{game.desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-parchment/35 flex items-center gap-1"><Users size={12} /> {game.players} warriors</span>
                        <span className="text-sakura text-sm font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">Play <ArrowRight size={14} /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-28 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ y: 20, opacity: 0, scale: 0.98 }} whileInView={{ y: 0, opacity: 1, scale: 1 }} viewport={{ once: true }} className="gradient-border p-12 sm:p-16">
            <CircleDot size={44} className="mx-auto text-sakura mb-6 animate-pulse-glow" />
            <h2 className="text-3xl sm:text-4xl font-black mb-4">The Gate Is Open</h2>
            <p className="text-parchment/65 mb-8 max-w-md mx-auto">Join the clan, master every trial, and carve your name into the honor board.</p>
            <Link href="/register">
              <button className="btn-glow text-white flex items-center gap-2 mx-auto">Begin Free <ArrowRight size={20} /></button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
