"use client"

import { useEffect, useRef } from "react"

type Petal = {
  x: number
  y: number
  size: number
  speed: number
  drift: number
  rotation: number
  spin: number
  opacity: number
  hue: number
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let petals: Petal[] = []
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initPetals()
    }

    const initPetals = () => {
      const count = Math.max(42, Math.floor((canvas.width * canvas.height) / 18000))
      petals = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 8 + 4,
        speed: Math.random() * 0.65 + 0.25,
        drift: Math.random() * 1.4 + 0.4,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        opacity: Math.random() * 0.42 + 0.18,
        hue: Math.random() * 16 + 342,
      }))
    }

    const drawPetal = (petal: Petal) => {
      ctx.save()
      ctx.translate(petal.x, petal.y)
      ctx.rotate(petal.rotation)
      ctx.scale(1, 0.62)
      const gradient = ctx.createRadialGradient(0, 0, 1, 0, 0, petal.size)
      gradient.addColorStop(0, `hsla(${petal.hue}, 100%, 86%, ${petal.opacity})`)
      gradient.addColorStop(1, `hsla(${petal.hue}, 95%, 62%, 0)`)
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.ellipse(0, 0, petal.size, petal.size * 0.55, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const drawEmber = (x: number, y: number, radius: number, alpha: number) => {
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 172, 86, ${alpha})`
      ctx.shadowColor = "rgba(255, 111, 67, 0.8)"
      ctx.shadowBlur = 8
      ctx.fill()
      ctx.shadowBlur = 0
    }

    const draw = () => {
      time += 0.006
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < petals.length; i++) {
        const petal = petals[i]
        petal.y += petal.speed
        petal.x += Math.sin(time * 2 + petal.y * 0.01) * petal.drift
        petal.rotation += petal.spin

        if (petal.y > canvas.height + 20 || petal.x < -40 || petal.x > canvas.width + 40) {
          petal.y = -20
          petal.x = Math.random() * canvas.width
        }

        drawPetal(petal)

        if (i % 9 === 0) {
          drawEmber(
            (petal.x + Math.sin(time * 12 + i) * 80 + canvas.width) % canvas.width,
            canvas.height - ((petal.y * 1.7 + i * 43) % canvas.height),
            Math.max(0.8, petal.size * 0.13),
            0.16,
          )
        }
      }

      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener("resize", resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}
