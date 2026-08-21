"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import gsap from "gsap"

const FLOWERS = [
  { name: "Thumba", note: "Pure White", color: "#FFFFFF" },
  { name: "Chethi / Thechi", note: "Crimson Red", color: "#DC2626" },
  { name: "Jamanthi", note: "Vibrant Yellow", color: "#FBBF24" },
  { name: "Marigold", note: "Deep Orange", color: "#EA580C" },
  { name: "Shankhupushpam", note: "Royal Indigo", color: "#2563EB" },
  { name: "Mulla / Jasmine", note: "Soft Cream", color: "#FEF3C7" },
  { name: "Thulasi", note: "Herbal Green", color: "#15803D" },
]

const TIMELINE = [
  ["Atham", "The first pookkalam is laid, small and precise, welcoming Mahabali's journey home."],
  ["Chithira", "Homes are polished, thresholds washed, and fresh petals expand the floral ring."],
  ["Chodhi", "Markets glow with kasavu, brass lamps, banana leaves, and new-cloth rituals."],
  ["Vishakam", "Sadhya planning begins; pickles, chips, and jaggery-sweet preparations come alive."],
  ["Anizham", "The pulse quickens as snake boats cut through Kerala's backwaters."],
  ["Thriketa", "Families gather, stories return, and courtyards become shared canvases."],
  ["Moolam", "Temple feasts, folk performances, and community pookkalams fill the day."],
  ["Pooradam", "Clay Onathappan figures are placed with reverence at the centre of celebration."],
  ["Uthradam", "First Onam: provisions arrive, kitchens hum, and anticipation peaks."],
  ["Thiruvonam", "The grand day: pookkalam, sadhya, games, visits, and abundance."],
]

const DISHES = ["Matta rice", "Parippu", "Sambar", "Rasam", "Kaalan", "Olan", "Avial", "Thoran", "Erissery", "Kootu curry", "Pachadi", "Kichadi", "Inji puli", "Mango pickle", "Naranga achar", "Pappadam", "Banana chips", "Sharkara varatti", "Upperi", "Neyy", "Moru", "Curd", "Pazham", "Ada pradhaman", "Palada payasam", "Parippu payasam"]

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const a = ((angle - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}

function ringSegmentPath(inner: number, outer: number, start: number, end: number) {
  const c = 250
  const p1 = polarToCartesian(c, c, outer, start)
  const p2 = polarToCartesian(c, c, outer, end)
  const p3 = polarToCartesian(c, c, inner, end)
  const p4 = polarToCartesian(c, c, inner, start)
  const large = end - start > 180 ? 1 : 0
  return `M ${p1.x} ${p1.y} A ${outer} ${outer} 0 ${large} 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${inner} ${inner} 0 ${large} 0 ${p4.x} ${p4.y} Z`
}

function petalPath(inner: number, outer: number, start: number, end: number) {
  const c = 250
  const mid = (start + end) / 2
  const p1 = polarToCartesian(c, c, inner, start)
  const p2 = polarToCartesian(c, c, outer, mid)
  const p3 = polarToCartesian(c, c, inner, end)
  return `M ${p1.x} ${p1.y} Q ${p2.x} ${p2.y} ${p3.x} ${p3.y} Q ${c} ${c} ${p1.x} ${p1.y} Z`
}

const makeSegments = () => {
  const segments: { id: string; path: string; base: string }[] = []
  for (let i = 0; i < 24; i++) segments.push({ id: `outer-${i}`, path: ringSegmentPath(194, 232, i * 15, (i + 1) * 15), base: i % 2 ? "#FBBF24" : "#EA580C" })
  for (let i = 0; i < 16; i++) segments.push({ id: `lotus-${i}`, path: petalPath(92, 192, i * 22.5, (i + 1) * 22.5), base: i % 2 ? "#FEF3C7" : "#DC2626" })
  for (let i = 0; i < 12; i++) segments.push({ id: `middle-${i}`, path: ringSegmentPath(76, 122, i * 30, (i + 1) * 30), base: i % 3 === 0 ? "#15803D" : "#FBBF24" })
  for (let i = 0; i < 8; i++) segments.push({ id: `inner-${i}`, path: petalPath(24, 74, i * 45, (i + 1) * 45), base: i % 2 ? "#FFFFFF" : "#2563EB" })
  return segments
}

export default function Home() {
  const segments = useMemo(() => makeSegments(), [])
  const initialColors = useMemo(() => Object.fromEntries(segments.map((s) => [s.id, s.base])), [segments])
  const [selected, setSelected] = useState(FLOWERS[2])
  const [colors, setColors] = useState<Record<string, string>>(initialColors)
  const [audioOn, setAudioOn] = useState(false)
  const svgRef = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    gsap.fromTo(".reveal", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" })
    gsap.to(".scroll-mark", { y: 10, repeat: -1, yoyo: true, duration: 1.2, ease: "sine.inOut" })
  }, [])

  const randomize = () => {
    const traditional = ["#FFFFFF", "#FBBF24", "#EA580C", "#DC2626", "#15803D", "#FEF3C7"]
    setColors(Object.fromEntries(segments.map((s, i) => [s.id, traditional[(i + Math.floor(Math.random() * traditional.length)) % traditional.length]])))
  }

  const downloadSvg = () => {
    if (!svgRef.current) return
    const svg = new XMLSerializer().serializeToString(svgRef.current)
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "athapookkalam-onam-2026.svg"
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadPng = () => {
    if (!svgRef.current) return
    const svg = new XMLSerializer().serializeToString(svgRef.current)
    const img = new Image()
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }))
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = 1200
      canvas.height = 1200
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      ctx.fillStyle = "#0C1B13"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      const a = document.createElement("a")
      a.href = canvas.toDataURL("image/png")
      a.download = "athapookkalam-onam-2026.png"
      a.click()
      URL.revokeObjectURL(url)
    }
    img.src = url
  }

  return (
    <div className="min-h-screen bg-[#0C1B13] text-[#FDFBF7]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#C5A059]/20 bg-[#0C1B13]/82 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#hero" className="font-serif text-lg tracking-[0.32em] text-[#C5A059]">ONAM 2026</a>
          <div className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#FDFBF7]/70 md:flex">
            <a href="#pookkalam" className="hover:text-[#C5A059]">Pookkalam</a><a href="#timeline" className="hover:text-[#C5A059]">10 Days</a><a href="#sadhya" className="hover:text-[#C5A059]">Sadhya</a><a href="#culture" className="hover:text-[#C5A059]">Vallam Kali</a>
          </div>
          <button onClick={() => setAudioOn((value) => !value)} aria-pressed={audioOn} className="rounded-full border border-[#C5A059]/40 px-4 py-2 text-xs uppercase tracking-widest text-[#C5A059] transition hover:bg-[#C5A059] hover:text-[#0C1B13]">Audio {audioOn ? "On" : "Off"}</button>
        </nav>
      </header>

      <section id="hero" className="relative isolate flex min-h-screen items-center overflow-hidden pt-16">
        <div className="absolute inset-0 -z-20 bg-[url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center opacity-35" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0C1B13_0%,rgba(12,27,19,.86)_42%,rgba(12,27,19,.28)_100%)]" />
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div>
            <p className="reveal mb-5 text-sm font-bold uppercase tracking-[0.38em] text-[#C5A059]">Kerala&apos;s harvest festival, reimagined</p>
            <h1 className="reveal max-w-4xl font-serif text-6xl leading-[0.92] text-[#FDFBF7] sm:text-7xl lg:text-8xl">A season of petals, kasavu light, and homecoming.</h1>
            <p className="reveal mt-8 max-w-2xl text-lg leading-8 text-[#FDFBF7]/76">An editorial Onam experience with a tactile Athapookkalam colorizer, ten-day ritual timeline, grand sadhya notes, and living heritage from Kerala&apos;s waterways and streets.</p>
            <div className="reveal mt-10 flex flex-wrap gap-4">
              <a href="#pookkalam" className="rounded-full bg-[#C5A059] px-7 py-3 font-bold text-[#0C1B13] shadow-[0_12px_50px_rgba(197,160,89,.2)] transition hover:bg-[#D97706]">Design Your Athapookkalam</a>
              <a href="#timeline" className="rounded-full border border-[#FDFBF7]/25 px-7 py-3 font-bold text-[#FDFBF7] transition hover:border-[#C5A059] hover:text-[#C5A059]">Explore the 10 days</a>
            </div>
          </div>
          <div className="reveal rounded-[2rem] border border-[#C5A059]/25 bg-[#14281D]/75 p-4 shadow-2xl backdrop-blur">
            <div className="min-h-[480px] rounded-[1.5rem] bg-[url('https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center" />
            <p className="mt-4 px-2 text-sm leading-6 text-[#FDFBF7]/65">Banana leaf green, brass lamps, marigold, jasmine, and rice flour geometries set the visual language.</p>
          </div>
        </div>
        <div className="scroll-mark absolute bottom-7 left-1/2 h-11 w-6 rounded-full border border-[#C5A059]/50 p-1"><span className="block h-2 w-2 rounded-full bg-[#C5A059]" /></div>
      </section>

      <section id="pookkalam" className="border-y border-[#C5A059]/15 bg-[#14281D] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
            <div><p className="text-sm font-bold uppercase tracking-[0.32em] text-[#D97706]">Interactive mini-game</p><h2 className="mt-4 font-serif text-5xl text-[#FDFBF7]">Design Your Athapookkalam</h2></div>
            <p className="text-lg leading-8 text-[#FDFBF7]/70">Select an authentic flower tone, then click individual petals, rings, and the central core. Every SVG segment is separately wired for coloring, hover feedback, reset, randomize, and export.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-[2rem] border border-[#C5A059]/25 bg-[#0C1B13] p-4 sm:p-8">
              <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" role="img" aria-label="Interactive Athapookkalam floral mandala" className="mx-auto aspect-square w-full max-w-[640px] rounded-full bg-[#0C1B13] drop-shadow-2xl">
                <circle cx="250" cy="250" r="242" fill="#0C1B13" stroke="#C5A059" strokeWidth="2" />
                {segments.map((segment) => (
                  <path key={segment.id} d={segment.path} fill={colors[segment.id]} stroke="#0C1B13" strokeWidth="2.2" className="cursor-pointer transition duration-200 hover:brightness-125 hover:drop-shadow-[0_0_10px_rgba(197,160,89,.75)]" onClick={() => setColors((prev) => ({ ...prev, [segment.id]: selected.color }))} />
                ))}
                <circle cx="250" cy="250" r="27" fill={colors.core ?? "#C5A059"} stroke="#0C1B13" strokeWidth="3" className="cursor-pointer transition hover:brightness-125" onClick={() => setColors((prev) => ({ ...prev, core: selected.color }))} />
                <circle cx="250" cy="250" r="10" fill="#0C1B13" stroke="#FDFBF7" strokeWidth="2" />
              </svg>
            </div>
            <aside className="rounded-[2rem] border border-[#C5A059]/25 bg-[#0C1B13]/72 p-6">
              <h3 className="font-serif text-3xl">Flower palette</h3>
              <div className="mt-6 grid gap-3">
                {FLOWERS.map((flower) => (
                  <button key={flower.name} onClick={() => setSelected(flower)} className={`flex items-center gap-4 rounded-2xl border p-3 text-left transition ${selected.name === flower.name ? "border-[#C5A059] bg-[#C5A059]/10 ring-2 ring-[#C5A059]" : "border-[#FDFBF7]/12 hover:border-[#C5A059]/60"}`}>
                    <span className="h-10 w-10 shrink-0 rounded-full border border-[#0C1B13] shadow-inner" style={{ backgroundColor: flower.color }} />
                    <span><span className="block font-bold text-[#FDFBF7]">{flower.name}</span><span className="text-sm text-[#FDFBF7]/55">{flower.note} · {flower.color}</span></span>
                  </button>
                ))}
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <button onClick={() => setColors(initialColors)} className="rounded-full border border-[#FDFBF7]/18 px-5 py-3 font-bold hover:border-[#C5A059]">Reset Canvas</button>
                <button onClick={randomize} className="rounded-full bg-[#D97706] px-5 py-3 font-bold text-[#0C1B13] hover:bg-[#C5A059]">Randomize Traditional Palette</button>
                <button onClick={downloadPng} className="rounded-full bg-[#C5A059] px-5 py-3 font-bold text-[#0C1B13] hover:bg-[#D97706]">Export / Download PNG</button>
                <button onClick={downloadSvg} className="rounded-full border border-[#C5A059]/50 px-5 py-3 font-bold text-[#C5A059] hover:bg-[#C5A059] hover:text-[#0C1B13]">Download SVG</button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="timeline" className="py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="text-sm font-bold uppercase tracking-[0.32em] text-[#C5A059]">Atham to Thiruvonam</p><h2 className="mt-4 font-serif text-5xl">The 10 Days Timeline</h2><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">{TIMELINE.map(([day, copy], i) => <article key={day} className="group rounded-[1.5rem] border border-[#C5A059]/15 bg-[#14281D]/70 p-5 transition hover:-translate-y-1 hover:border-[#C5A059]/60"><span className="text-sm text-[#C5A059]">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-4 font-serif text-2xl">{day}</h3><p className="mt-3 text-sm leading-6 text-[#FDFBF7]/65">{copy}</p></article>)}</div></div></section>

      <section id="sadhya" className="bg-[#FDFBF7] py-24 text-[#0C1B13]"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8"><div><p className="text-sm font-black uppercase tracking-[0.32em] text-[#D97706]">Grand Sadhya Showcase</p><h2 className="mt-4 font-serif text-5xl">26 dishes, one banana leaf, a choreography of taste.</h2><div className="mt-10 grid grid-cols-3 gap-4"><div><b className="font-serif text-5xl">26</b><p className="text-sm uppercase tracking-widest">Dishes</p></div><div><b className="font-serif text-5xl">6</b><p className="text-sm uppercase tracking-widest">Tastes</p></div><div><b className="font-serif text-5xl">1</b><p className="text-sm uppercase tracking-widest">Leaf</p></div></div></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{DISHES.map((dish, i) => <div key={dish} className="rounded-2xl border border-[#0C1B13]/10 bg-white px-4 py-3 shadow-sm"><span className="mr-3 text-xs font-bold text-[#D97706]">{String(i + 1).padStart(2, "0")}</span>{dish}</div>)}</div></div></section>

      <section id="culture" className="py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-6 lg:grid-cols-2"><article className="group min-h-[520px] overflow-hidden rounded-[2rem] border border-[#C5A059]/20 bg-[#14281D]"><div className="h-72 bg-[url('https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center transition duration-700 group-hover:scale-105" /><div className="p-8"><p className="text-sm uppercase tracking-[0.3em] text-[#C5A059]">Vallam Kali</p><h3 className="mt-3 font-serif text-4xl">Snake boats as living sculpture.</h3><p className="mt-4 leading-7 text-[#FDFBF7]/68">Rhythm, oars, water, and collective breath transform the backwaters into a ceremonial arena.</p></div></article><article className="group min-h-[520px] overflow-hidden rounded-[2rem] border border-[#C5A059]/20 bg-[#14281D]"><div className="h-72 bg-[url('https://images.unsplash.com/photo-1631096650036-f3c740f86548?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center transition duration-700 group-hover:scale-105" /><div className="p-8"><p className="text-sm uppercase tracking-[0.3em] text-[#D97706]">Pulikali</p><h3 className="mt-3 font-serif text-4xl">Tiger play, painted with joy.</h3><p className="mt-4 leading-7 text-[#FDFBF7]/68">Bodies become folklore through percussion, movement, ochre pigment, and street theatre.</p></div></article></div></div></section>
    </div>
  )
}
