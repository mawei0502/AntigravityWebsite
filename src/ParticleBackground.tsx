import { useEffect, useRef, type RefObject } from 'react'

const lightColors = ['#176dc8', '#198dbc', '#0e9b97', '#497fdc']
const darkColors = ['#67a9f6', '#5cc2dc', '#53cfc3', '#9aaef8']

type Position = { x: number; y: number }

function createParticles(width: number, height: number) {
  const particles = []
  const spacing = Math.max(14, Math.sqrt(width * height / 3400))
  let seed = 618
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  for (let y = -16; y < height + 16; y += spacing) {
    for (let x = -16; x < width + 16; x += spacing) {
      particles.push({
        x: x + (0.12 + 0.76 * random()) * spacing,
        y: y + (0.12 + 0.76 * random()) * spacing,
        phase: random() * Math.PI * 2,
        size: 0.55 + random() * 0.65,
        activity: 0,
      })
    }
  }
  return particles
}

export function ParticleBackground({ introRef }: { introRef: RefObject<HTMLParagraphElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas?.parentElement
    const intro = introRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !hero || !intro || !ctx) return

    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const dark = matchMedia('(prefers-color-scheme: dark)')
    let frame = 0
    let time = 0
    let lastFrame = 0
    let width = 0
    let height = 0
    let pointer: Position | null = null
    const center = { x: 0.49, y: 0.58 }
    let introLeft = 0
    let introRight = 0
    let introMiddle = 0
    let particles: ReturnType<typeof createParticles> = []

    const draw = (elapsed = 0, initialize = false) => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'
      const colors = dark.matches ? darkColors : lightColors
      const focusX = width * center.x
      const focusY = height * center.y
      const radius = Math.max(70, Math.min(width * 0.23, height * 0.43))
      const breath = 1 + 0.12 * Math.sin(time * 1.3) + 0.05 * Math.sin(time * 2.1)

      for (const p of particles) {
        const driftX = Math.sin(p.y * 0.015 - time * 1.05) + 0.42 * Math.sin(time * 1.9 + p.phase)
        const driftY = Math.cos(p.x * 0.013 + time * 0.83) + 0.42 * Math.cos(time * 1.6 + p.phase)
        const u = (p.x + 7 * driftX - focusX) / radius
        const v = (p.y + 7 * driftY - focusY) / radius
        const angle = Math.atan2(v, u)
        const distance = Math.hypot(u, v)

        // 宽弧缓慢扩缩，各方向的显隐错开，局部形成断开的弧段。
        const arcRadius = breath + 0.17 * Math.sin(2 * angle + time * 0.79)
          + 0.09 * Math.sin(3 * angle - time * 0.51)
        const edge = (distance - arcRadius) / 0.32
        const opening = Math.sin(2 * angle - time * 0.83) + 0.67 * Math.cos(3 * angle + time * 0.58)
        const arc = Math.max(0, Math.min(1, 0.48 + 0.52 * opening))
        const target = Math.exp(-edge * edge) * arc * arc
        const response = (target > p.activity ? 7 : 3.3) * p.size
        p.activity = initialize
          ? target
          : p.activity + (target - p.activity) * (1 - Math.exp(-elapsed * response))

        const stretch = 8 * p.activity
        const x = p.x + 7 * driftX + stretch * u
        const y = p.y + 7 * driftY + stretch * v
        const slant = Math.atan2(v + 0.15 * driftY, u + 0.15 * driftX)
          + 0.18 * Math.sin(time * 1.2 + p.phase)
        const extent = (0.36 + 1.85 * p.activity) * p.size
        const dx = Math.cos(slant) * extent
        const dy = Math.sin(slant) * extent
        const tint = Math.sin(p.x * 0.004 + p.y * 0.006 + 0.72 * time + 0.15 * p.phase)
        const marginX = Math.max(0, introLeft - x, x - introRight) / 22
        const marginY = (y - introMiddle) / 18
        const textFade = 1 - 0.84 * Math.exp(-marginX * marginX - marginY * marginY)

        ctx.strokeStyle = colors[Math.floor(2 + 1.99 * tint)]
        ctx.globalAlpha = (0.12 + 0.84 * p.activity) * (0.65 + 0.35 * p.size) * textFade
        ctx.lineWidth = 0.75 + p.activity * 0.77
        ctx.beginPath()
        ctx.moveTo(x - dx, y - dy)
        ctx.lineTo(x + dx, y + dy)
        ctx.stroke()
      }
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const text = intro.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      introLeft = text.left - bounds.left
      introRight = text.right - bounds.left
      introMiddle = text.top - bounds.top + text.height / 2
      const scale = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      particles = createParticles(width, height)
      draw(0, true)
    }

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduced.matches) return
      const bounds = hero.getBoundingClientRect()
      pointer = {
        x: (event.clientX - bounds.left) / bounds.width,
        y: (event.clientY - bounds.top) / bounds.height,
      }
    }
    const release = () => { pointer = null }
    const animate = (stamp: number) => {
      const elapsed = Math.min((stamp - lastFrame) / 1000, 0.05)
      lastFrame = stamp
      time += elapsed
      const targetX = pointer
        ? pointer.x + 0.065 * Math.sin(time * 0.83)
        : 0.49 + 0.17 * Math.sin(time * 0.53)
      const targetY = pointer
        ? pointer.y + 0.055 + 0.09 * Math.cos(time * 1.07)
        : 0.48 + 0.1 * Math.cos(time * 0.71)
      const ease = 1 - Math.exp(-(pointer ? 4.8 : 2.8) * elapsed)
      center.x += (targetX - center.x) * ease
      center.y += (targetY - center.y) * ease
      draw(elapsed)
      frame = requestAnimationFrame(animate)
    }
    const updateMotion = () => {
      cancelAnimationFrame(frame)
      release()
      if (!reduced.matches) {
        lastFrame = performance.now()
        frame = requestAnimationFrame(animate)
      }
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    observer.observe(intro)
    hero.addEventListener('pointermove', follow)
    hero.addEventListener('pointerleave', release)
    window.addEventListener('blur', release)
    reduced.addEventListener('change', updateMotion)
    const redraw = () => draw()
    dark.addEventListener('change', redraw)
    resize()
    updateMotion()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      hero.removeEventListener('pointermove', follow)
      hero.removeEventListener('pointerleave', release)
      window.removeEventListener('blur', release)
      reduced.removeEventListener('change', updateMotion)
      dark.removeEventListener('change', redraw)
    }
  }, [introRef])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}
