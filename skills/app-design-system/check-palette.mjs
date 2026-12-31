// Checks the contrast of the color roles, in light and dark.
// node check-palette.mjs app.css
// Reads `--role: light-dark(A, B);` with A and B as oklch(L C H) or #rrggbb.
import { readFileSync } from 'node:fs'

const [file] = process.argv.slice(2)
if (!file) {
  console.error('Use: node check-palette.mjs app.css')
  process.exit(2)
}
const css = readFileSync(file, 'utf8')

/** Linear red, green and blue. */
function read(color) {
  const hex = /^#([0-9a-f]{6})$/i.exec(color)
  if (hex) {
    return [0, 2, 4].map((at) => {
      const part = parseInt(hex[1].slice(at, at + 2), 16) / 255
      return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
    })
  }
  const parts = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*\)$/i.exec(color)
  if (!parts) throw new Error(`Cannot read ${color}`)
  const l = Number(parts[1]) / (parts[2] ? 100 : 1)
  const [c, h] = [Number(parts[3]), (Number(parts[4]) * Math.PI) / 180]
  const [a, b] = [c * Math.cos(h), c * Math.sin(h)]
  const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const rgb = [
    4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
    -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
    -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z,
  ]
  if (rgb.some((part) => part < -0.002 || part > 1.002)) {
    console.log(`note  ${color} is outside sRGB: lower its chroma`)
  }
  return rgb.map((part) => Math.min(1, Math.max(0, part)))
}
const light = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b

const roles = {}
const PAIR = /--([\w-]+):\s*light-dark\(\s*(#\w+|oklch\([^)]*\))\s*,\s*(#\w+|oklch\([^)]*\))\s*\)/gi
for (const [, name, ...colors] of css.matchAll(PAIR)) {
  roles[name] = colors.map((color) => light(read(color)))
}

const RULES = [
  [['ink'], ['page', 'surface', 'muted', 'primary-soft'], 7],
  [['ink-soft'], ['page', 'surface', 'muted', 'primary-soft'], 4.5],
  [['primary'], ['page', 'surface', 'primary-soft'], 4.5],
  [['on-primary'], ['primary'], 4.5],
  [['on-danger'], ['danger'], 4.5],
  [['danger', 'good', 'warning', 'waiting'], ['page', 'surface'], 4.5],
  [['field-line'], ['page', 'surface', 'primary-soft'], 3],
  [['line'], ['page', 'surface'], 1.3, 2],
  [['surface'], ['page'], 1.08],
  [['muted'], ['surface'], 1.08],
]
const OPTIONAL = ['good', 'warning', 'waiting']

let failed = 0
for (const [fronts, backs, least, most = 21] of RULES) {
  for (const front of fronts) {
    for (const back of backs) {
      if (!roles[front] || !roles[back]) {
        if (OPTIONAL.includes(front)) continue
        failed += 1
        console.log(`FAIL  ${roles[front] ? back : front} is missing`)
        continue
      }
      ;['light', 'dark'].forEach((mode, at) => {
        const [low, high] = [roles[front][at], roles[back][at]].sort((a, b) => a - b)
        const ratio = (high + 0.05) / (low + 0.05)
        const isGood = ratio >= least && ratio <= most
        if (!isGood) failed += 1
        const rule = most < 21 ? `${least} to ${most}` : `${least}`
        console.log(`${isGood ? 'ok   ' : 'FAIL '} ${mode.padEnd(5)} ${front} on ${back}: ${ratio.toFixed(2)} (${rule})`)
      })
    }
  }
}
console.log(failed ? `\n${failed} to fix` : '\nPASS')
process.exit(failed ? 1 : 0)
