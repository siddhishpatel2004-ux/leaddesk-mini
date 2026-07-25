/**
 * Generates the abstract case-study panels used in the "Selected work" section.
 *
 * These are deliberately generated rather than stock photography: recognisable
 * stock reads as filler, whereas a bespoke system lets every panel share the
 * studio's palette while carrying its own visual signature. Output is plain
 * SVG (small, crisp at any size, no binary assets in the repo).
 *
 * Run: node scripts/generate-work-art.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../public/work')

const W = 1200
const H = 750

/** Small deterministic PRNG so every run produces identical files. */
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

/** Shared film-grain + soft-blur filter definitions. */
function defs(id, extra = '') {
  return `
    <defs>
      <filter id="grain-${id}" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed="${id.length * 7}" />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer><feFuncA type="linear" slope="0.5" /></feComponentTransfer>
      </filter>
      <filter id="soft-${id}" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="60" />
      </filter>
      ${extra}
    </defs>`
}

/** Base plate every panel sits on, so the set feels like one family. */
function plate(id, from, to) {
  return `
    <rect width="${W}" height="${H}" fill="#0b0a09" />
    <rect width="${W}" height="${H}" fill="url(#bg-${id})" />
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}" />
      <stop offset="100%" stop-color="${to}" />
    </linearGradient>`
}

/** Grain overlay + a light vignette, applied last on every panel. */
function finish(id) {
  return `
    <rect width="${W}" height="${H}" filter="url(#grain-${id})" opacity="0.06" />
    <rect width="${W}" height="${H}" fill="url(#vig-${id})" />
    <radialGradient id="vig-${id}" cx="50%" cy="45%" r="78%">
      <stop offset="60%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#000" stop-opacity="0.35" />
    </radialGradient>`
}

/* --------------------------------------------------------------------------
   MERIDIAN - fintech. Concentric arcs: orbits, precision, systems.
-------------------------------------------------------------------------- */
function meridian() {
  const id = 'meridian'
  const rand = rng(11)
  let arcs = ''
  for (let i = 0; i < 26; i++) {
    const r = 90 + i * 34
    const op = (0.5 - i * 0.016).toFixed(3)
    const dash = i % 4 === 0 ? '' : `stroke-dasharray="${6 + rand() * 40} ${18 + rand() * 60}"`
    arcs += `<circle cx="${W * 0.62}" cy="${H * 0.52}" r="${r}" fill="none"
      stroke="${i % 5 === 0 ? '#fbbf24' : '#f59e0b'}" stroke-width="${i % 5 === 0 ? 1.6 : 1}"
      opacity="${op}" ${dash} />`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    ${defs(id)}
    ${plate(id, '#2a1c0b', '#120d08')}
    <ellipse cx="${W * 0.62}" cy="${H * 0.52}" rx="300" ry="300" fill="#ea580c" opacity="0.55" filter="url(#soft-${id})" />
    <g>${arcs}</g>
    <circle cx="${W * 0.62}" cy="${H * 0.52}" r="46" fill="#fbbf24" opacity="0.92" />
    ${finish(id)}
  </svg>`
}

/* --------------------------------------------------------------------------
   ATLAS - retail replatform. Dense vertical bars: inventory, throughput.
-------------------------------------------------------------------------- */
function atlas() {
  const id = 'atlas'
  const rand = rng(29)
  let bars = ''
  const count = 58
  for (let i = 0; i < count; i++) {
    const x = (i / count) * W
    const bw = W / count - 3
    const h = 70 + Math.pow(rand(), 1.7) * (H * 0.72)
    const hot = rand() > 0.82
    bars += `<rect x="${x.toFixed(1)}" y="${(H - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}"
      fill="${hot ? '#f97316' : '#f59e0b'}" opacity="${hot ? 0.85 : (0.16 + rand() * 0.3).toFixed(2)}" />`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    ${defs(id)}
    ${plate(id, '#251a0c', '#100c08')}
    <ellipse cx="${W * 0.3}" cy="${H * 0.85}" rx="420" ry="240" fill="#ea580c" opacity="0.50" filter="url(#soft-${id})" />
    <g>${bars}</g>
    ${finish(id)}
  </svg>`
}

/* --------------------------------------------------------------------------
   LUMEN - health app. Layered waveforms: vitals, rhythm, care.
-------------------------------------------------------------------------- */
function lumen() {
  const id = 'lumen'
  const rand = rng(53)
  let waves = ''
  for (let layer = 0; layer < 7; layer++) {
    const amp = 26 + layer * 15
    const yBase = H * 0.35 + layer * 46
    const phase = rand() * 6.28
    let d = `M 0 ${yBase}`
    for (let x = 0; x <= W; x += 12) {
      const y =
        yBase +
        Math.sin(x / (150 + layer * 26) + phase) * amp +
        Math.sin(x / 61 + phase * 2) * (amp * 0.28)
      d += ` L ${x} ${y.toFixed(1)}`
    }
    waves += `<path d="${d}" fill="none" stroke="${layer === 2 ? '#fbbf24' : '#f59e0b'}"
      stroke-width="${layer === 2 ? 2.4 : 1.2}" opacity="${(0.5 - layer * 0.05).toFixed(2)}" />`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    ${defs(id)}
    ${plate(id, '#28200e', '#110d08')}
    <ellipse cx="${W * 0.5}" cy="${H * 0.5}" rx="460" ry="230" fill="#f59e0b" opacity="0.42" filter="url(#soft-${id})" />
    <g>${waves}</g>
    ${finish(id)}
  </svg>`
}

/* --------------------------------------------------------------------------
   VANTAGE - B2B SaaS brand. Isometric grid + drift: structure, scale.
-------------------------------------------------------------------------- */
function vantage() {
  const id = 'vantage'
  const rand = rng(97)
  let mesh = ''
  const step = 58
  for (let y = -2; y < H / step + 2; y++) {
    for (let x = -2; x < W / step + 2; x++) {
      const px = x * step + (y % 2) * (step / 2)
      const py = y * step * 0.6
      const d = Math.hypot(px - W * 0.68, py - H * 0.4) / 520
      const op = Math.max(0, 0.62 - d) * (0.45 + rand() * 0.55)
      if (op < 0.03) continue
      const s = 3 + (1 - Math.min(d, 1)) * 5
      mesh += `<rect x="${px.toFixed(1)}" y="${py.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}"
        transform="rotate(45 ${px.toFixed(1)} ${py.toFixed(1)})"
        fill="${rand() > 0.9 ? '#fb923c' : '#f59e0b'}" opacity="${op.toFixed(3)}" />`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    ${defs(id)}
    ${plate(id, '#241a0d', '#110d08')}
    <ellipse cx="${W * 0.68}" cy="${H * 0.4}" rx="380" ry="300" fill="#f97316" opacity="0.48" filter="url(#soft-${id})" />
    <g>${mesh}</g>
    ${finish(id)}
  </svg>`
}

const PANELS = { meridian, atlas, lumen, vantage }

mkdirSync(OUT_DIR, { recursive: true })
for (const [name, build] of Object.entries(PANELS)) {
  const svg = build().replace(/\n\s+/g, '\n').trim()
  writeFileSync(resolve(OUT_DIR, `${name}.svg`), svg, 'utf8')
  console.log(`wrote ${name}.svg  (${(svg.length / 1024).toFixed(1)} kB)`)
}
