'use client'
import { useEffect, useState } from 'react'
import './skits.css'

// Little scenes that play one at a time beside the header logo: someone coding, getting an idea,
// tipping back too far on a chair, and walking past with a coffee. Each comes in, plays and leaves.
const I = '#06282A', T = '#06A4A5', D = '#0D5353', Y = '#FAFD0F', W = '#fff', S = '#E8A87C', G = '#33A77A'
const rd = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

const Head = ({ x, y }) => <g><circle cx={x} cy={y} r="8" fill={S} stroke={I} strokeWidth="2" /><path d={`M${x - 8} ${y - 1}q0-10 9-9.500q8 .500 7 7.500q-6-4-16 2z`} fill={I} /><circle cx={x + 4} cy={y} r="1.400" fill={I} /></g>
const Chair = () => <g><path d="M16 64H44M16 64L12 38" {...rd} stroke={I} strokeWidth="4" /><path d="M30 66V84M20 86H40" {...rd} stroke={I} strokeWidth="3" /><circle cx="21" cy="88" r="2.600" fill={I} /><circle cx="39" cy="88" r="2.600" fill={I} /></g>
// Seated person facing right; hips at 32,62
const Sitter = ({ type }) => <g>
  <path d="M32 62H52V82" {...rd} stroke={D} strokeWidth="6" /><path d="M50 84h9" {...rd} stroke={I} strokeWidth="5" />
  <path d="M32 62L37 41" {...rd} stroke={I} strokeWidth="12" /><path d="M32 62L37 41" {...rd} stroke={T} strokeWidth="8.500" />
  <Head x={40} y={29} />
  <g className={type ? 'sk-type' : undefined}><path d="M37 43L50 50L63 50" {...rd} stroke={I} strokeWidth="6.500" /><path d="M37 43L50 50L63 50" {...rd} stroke={T} strokeWidth="3.500" /><circle cx="65" cy="50" r="3" fill={S} stroke={I} strokeWidth="1.500" /></g>
</g>
const Desk = () => <g><path d="M48 58H114" {...rd} stroke={I} strokeWidth="4" /><path d="M108 60V90" {...rd} stroke={I} strokeWidth="3" />
  <path className="sk-glow" d="M70 54L80 33H86L88 54Z" fill={Y} opacity=".55" /><path d="M62 55H92M91 55L84 31" {...rd} stroke={I} strokeWidth="4" /></g>
const Floor = () => <path d="M4 92H116" stroke={I} strokeWidth="2" strokeLinecap="round" opacity=".25" />

function Code() {
  return <g className="sk sk-pop"><Floor /><Desk /><Chair /><Sitter type />
    <g className="sk-bubble"><rect x="62" y="2" width="50" height="20" rx="7" fill={W} stroke={I} strokeWidth="2" /><path d="M71 22l-4 7 9-7" fill={W} stroke={I} strokeWidth="2" strokeLinejoin="round" /><text x="87" y="16.500" textAnchor="middle" fontSize="12" fontWeight="800" fill={T} fontFamily="monospace">{'</>'}</text></g>
    <g className="sk-done"><circle cx="104" cy="36" r="7" fill={G} stroke={I} strokeWidth="2" /><path d="M100.500 36l2.500 3 5-6" {...rd} stroke={W} strokeWidth="2.200" /></g>
  </g>
}
function Idea() {
  return <g className="sk sk-pop"><Floor /><Desk /><Chair /><Sitter type />
    <g transform="translate(10 5)"><g className="sk-bulb"><g className="sk-rays">{[[-14, -2, -20, -5], [14, -2, 20, -5], [0, -16, 0, -22], [-10, -12, -14, -17], [10, -12, 14, -17]].map(([a, b, c, d]) => <path key={a + '' + b} d={`M${40 + a} ${8 + b}L${40 + c} ${8 + d}`} {...rd} stroke={I} strokeWidth="2.400" />)}</g>
      <circle cx="40" cy="6" r="8" fill={Y} stroke={I} strokeWidth="2" /><path d="M36 13h8v5h-8z" fill={W} stroke={I} strokeWidth="2" strokeLinejoin="round" /></g></g>
  </g>
}
function Fall() {
  return <g className="sk sk-pop"><Floor />
    <g transform="translate(46 0)"><g className="sk-tip"><Chair /><Sitter /><path d="M36 58H54" {...rd} stroke={I} strokeWidth="4" /><path d="M54 58L57 44" {...rd} stroke={I} strokeWidth="3" /></g></g>
    <text className="sk-oops" x="100" y="22" textAnchor="middle" fontSize="20" fontWeight="900" fill={I}>!</text>
    <g className="sk-stars">{[0, 120, 240].map(a => <g key={a} transform={`rotate(${a} 14 48)`}><path d="M14 33l1.600 3.400 3.400 1.600-3.400 1.600L14 43l-1.600-3.400L9 38l3.400-1.600z" fill={Y} stroke={I} strokeWidth="1.200" /></g>)}</g>
  </g>
}
function Coffee() {
  return <g className="sk sk-walk"><g className="sk-step">
    <g className="sk-leg a"><path d="M0 62V88" {...rd} stroke={D} strokeWidth="6" /><path d="M0 89h7" {...rd} stroke={I} strokeWidth="5" /></g>
    <g className="sk-leg b"><path d="M0 62V88" {...rd} stroke={D} strokeWidth="6" /><path d="M0 89h7" {...rd} stroke={I} strokeWidth="5" /></g>
    <path d="M0 62V41" {...rd} stroke={I} strokeWidth="12" /><path d="M0 62V41" {...rd} stroke={T} strokeWidth="8.500" />
    <Head x={2} y={29} />
    <path d="M1 44L9 53L16 48" {...rd} stroke={I} strokeWidth="6.500" /><path d="M1 44L9 53L16 48" {...rd} stroke={T} strokeWidth="3.500" />
    <path d="M14 38h10l-1.500 12h-7z" fill={W} stroke={I} strokeWidth="2" strokeLinejoin="round" /><path d="M14 42h10" stroke={R0} strokeWidth="3" />
    {[0, 1].map(i => <path key={i} className={`sk-steam s${i}`} d={`M${17 + i * 4} 34q-3-4 0-7q3-3 0-7`} {...rd} stroke={I} strokeWidth="1.600" opacity=".6" />)}
  </g></g>
}
const R0 = '#D9482B'
const skits = [Code, Fall, Coffee, Idea]
const PLAY = 4200, GAP = 2600

export default function LogoSkits() {
  const [k, setK] = useState(-1)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let n = 0, t = setTimeout(function run() {
      if (document.hidden) { t = setTimeout(run, 1000); return }
      setK(n % skits.length); n++
      t = setTimeout(() => { setK(-1); t = setTimeout(run, GAP) }, PLAY)
    }, 2600)
    return () => clearTimeout(t)
  }, [])
  const C = skits[k]
  return <svg className="skits" viewBox="0 0 120 100" aria-hidden="true">{C && <C key={k} />}</svg>
}
