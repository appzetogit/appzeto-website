'use client'
import { useEffect, useState } from 'react'
import './skits.css'

// A teammate in an Appzeto T-shirt, seen from the waist up behind a desk, facing you.
// Short scenes play one at a time beside the header logo: coding, a chair slip, a coffee,
// a wave and an idea. Each rises up from behind the desk, plays and drops back down.
const I = '#06282A', T = '#06A4A5', D = '#0D5353', Y = '#FAFD0F', W = '#fff', S = '#E8A87C', G = '#33A77A', P = '#2A8C68'
const rd = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

const Desk = () => <g><path d="M0 78H120V100H0Z" fill={Y} /><path d="M0 78H120" stroke={I} strokeWidth="3" /></g>
const Laptop = () => <g><path d="M26 78L29.500 60H66.500L70 78Z" fill="#E9EFF1" stroke={I} strokeWidth="2.400" strokeLinejoin="round" /><rect x="44" y="63.500" width="8" height="11" rx="2" fill={P} stroke={I} strokeWidth="1.200" /><rect x="45.600" y="65.600" width="4.800" height="6" fill={Y} /></g>
const Hand = ({ x, y }) => <circle cx={x} cy={y} r="3.300" fill={S} stroke={I} strokeWidth="1.400" />
const Arm = ({ d }) => <><path d={d} {...rd} stroke={I} strokeWidth="7.500" /><path d={d} {...rd} stroke={T} strokeWidth="4.500" /></>
// Arms: left (your left) rests on the desk, right reaches the laptop keys
const ArmL = ({ c = 'sk-type', children }) => <g className={c}><Arm d="M31 53Q30 58 36 59" />{children}<Hand x={37} y={59} /></g>
const ArmR = ({ c = 'sk-type b' }) => <g className={c}><Arm d="M65 53Q66 58 60 59" /><Hand x={59} y={59} /></g>

// Raised arms, swapped in for the typing arm
const UpL = () => <g className="sk-in-arm"><Arm d="M31 53Q22 50 22 38" /><path d="M22 34V27" {...rd} stroke={I} strokeWidth="2.800" /><Hand x={22} y={35} /></g>
const UpR = () => <g className="sk-in-arm"><g className="sk-wave"><Arm d="M65 53Q74 50 74 38" /><Hand x={74} y={35} /></g></g>
function Body({ eyes = '', brow = '' }) {
  return <g>
    <path d="M43 39v9h10v-9" fill={S} stroke={I} strokeWidth="1.600" />
    <path d="M26 80Q26 52 38 47H58Q70 52 70 80Z" fill={T} stroke={I} strokeWidth="2.400" strokeLinejoin="round" />
    <path d="M43 47Q48 50.500 53 47" {...rd} stroke={D} strokeWidth="2.400" />
    <rect x="44" y="51" width="8" height="10" rx="2" fill={Y} stroke={I} strokeWidth="1.200" />
    <text x="48" y="59" textAnchor="middle" fontSize="8" fontWeight="900" fill={T} fontFamily="'Baloo 2',sans-serif">A</text>
    <circle cx="35.500" cy="30" r="3" fill={S} stroke={I} strokeWidth="1.500" /><circle cx="60.500" cy="30" r="3" fill={S} stroke={I} strokeWidth="1.500" />
    <circle cx="48" cy="29" r="12" fill={S} stroke={I} strokeWidth="2.200" />
    <path d="M36 28Q35 15 48 15Q61 15 60 28Q57 21 49 21.500Q41 21 36 28Z" fill={I} />
    <g className={brow}><path d="M40.500 25h5M50.500 25h5" {...rd} stroke={I} strokeWidth="1.600" /></g>
    <g className={eyes}><g className="sk-blink"><circle cx="43.500" cy="30" r="1.900" fill={I} /><circle cx="52.500" cy="30" r="1.900" fill={I} /></g></g>
    <path d="M44 35q4 3.500 8 0" {...rd} stroke={I} strokeWidth="1.800" />
  </g>
}
// Person clipped to above the desk line, so they can rise from behind it
const Person = ({ c = 'sk-rise', children }) => <g clipPath="url(#sk-above)"><g className={c}>{children}</g></g>

function Code() {
  return <g><g className="sk-fade"><Desk /></g>
    <Person><Body eyes="sk-look" /><ArmL /><ArmR /></Person>
    <g className="sk-fade"><Laptop /></g>
    <g className="sk-bubble"><rect x="76" y="26" width="34" height="18" rx="6" fill={W} stroke={I} strokeWidth="2" /><path d="M82 44l-6 8 12-8" fill={W} stroke={I} strokeWidth="2" strokeLinejoin="round" /><text x="93" y="39" textAnchor="middle" fontSize="11" fontWeight="800" fill={T} fontFamily="monospace">{'</>'}</text></g>
    <g className="sk-done"><circle cx="110" cy="62" r="6.500" fill={G} stroke={I} strokeWidth="2" /><path d="M106.800 62l2.300 2.700 4.400-5.400" {...rd} stroke={W} strokeWidth="2.200" /></g>
  </g>
}
function Idea() {
  return <g><g className="sk-fade"><Desk /></g>
    <Person><Body brow="sk-brow" /><g className="sk-out-arm"><ArmL /></g><UpL /><ArmR c="sk-type b sk-stop" /></Person>
    <g className="sk-fade"><Laptop /></g>
    <g className="sk-bulb"><g className="sk-rays">{[[-10, 0, -15, -1], [10, 0, 15, -1], [0, -10, 0, -15], [-7, -7, -11, -11], [7, -7, 11, -11]].map(([a, b, c, d]) => <path key={a + '' + b} d={`M${70 + a} ${8 + b}L${70 + c} ${8 + d}`} {...rd} stroke={I} strokeWidth="2.200" />)}</g>
      <circle cx="70" cy="8" r="6.500" fill={Y} stroke={I} strokeWidth="2" /><path d="M67 14h6v4h-6z" fill={W} stroke={I} strokeWidth="1.800" strokeLinejoin="round" /></g>
  </g>
}
function Slip() {
  return <g><g className="sk-fade"><Desk /></g>
    <Person c="sk-slip"><Body /><ArmL c="" /><ArmR c="" /></Person>
    <g className="sk-fade"><Laptop /></g>
    <text className="sk-oops" x="70" y="40" textAnchor="middle" fontSize="20" fontWeight="900" fill={I}>!</text>
    <g className="sk-stars">{[0, 120, 240].map(a => <g key={a} transform={`rotate(${a} 48 52)`}><path d="M48 38l1.600 3.400 3.400 1.600-3.400 1.600L48 48l-1.600-3.400L43 43l3.400-1.600z" fill={Y} stroke={I} strokeWidth="1.200" /></g>)}</g>
  </g>
}
function Coffee() {
  return <g><g className="sk-fade"><Desk /></g>
    <Person><Body eyes="sk-shut" /><ArmL c="sk-dip" /><ArmR c="sk-dip" />
      <g className="sk-cup"><path d="M41 56h14v10q0 3-3 3h-8q-3 0-3-3z" fill={W} stroke={I} strokeWidth="1.800" strokeLinejoin="round" /><path d="M41 60h14" stroke={T} strokeWidth="3" /><Hand x={40} y={63} /><Hand x={56} y={63} />
        {[0, 1].map(i => <path key={i} className={`sk-steam s${i}`} d={`M${45 + i * 6} 52q-3-3 0-6q3-3 0-6`} {...rd} stroke={I} strokeWidth="1.500" opacity=".6" />)}</g></Person>
    <g className="sk-fade"><Laptop /></g>
  </g>
}
function Wave() {
  return <g><g className="sk-fade"><Desk /></g>
    <Person><Body brow="sk-brow" /><ArmL /><g className="sk-out-arm"><ArmR /></g><UpR /></Person>
    <g className="sk-fade"><Laptop /></g>
    <g className="sk-hi"><rect x="86" y="10" width="28" height="18" rx="6" fill={Y} stroke={I} strokeWidth="2" /><text x="100" y="23.500" textAnchor="middle" fontSize="11" fontWeight="900" fill={I} fontFamily="'Baloo 2',sans-serif">Hi!</text></g>
  </g>
}
const skits = [Code, Slip, Coffee, Wave, Idea]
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
  return <svg className="skits" viewBox="0 0 120 100" aria-hidden="true"><clipPath id="sk-above"><path d="M-40-40H160V78H-40Z" /></clipPath>{C && <C key={k} />}</svg>
}
