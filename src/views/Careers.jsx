'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from '../router.jsx'
import { useLive } from '../Brand.jsx'
import { useSite } from '../site.jsx'
import { trackEvent } from '../track.js'
import ProductLogo from '../ProductLogo.jsx'
import { products } from '../data.js'
import './careers2.css'

/* ---------- Hero scene: three teammates in Appzeto T-shirts at one long desk ---------- */
const I = '#06282A', T = '#06A4A5', D = '#0D5353', Y = '#FAFD0F', W = '#fff', G = '#33A77A', P = '#2A8C68'
const rd = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
const Arm = ({ d, c }) => <><path d={d} {...rd} stroke={I} strokeWidth="7.500" /><path d={d} {...rd} stroke={c} strokeWidth="4.500" /></>
// One teammate, drawn around x = 48 (shifted with x), facing you, typing
function Mate({ x, shirt, skin, hair, d = 0, long }) {
  return <g transform={`translate(${x} 0)`}>
    <path d="M43 39v9h10v-9" fill={skin} stroke={I} strokeWidth="1.600" />
    <path d="M26 80Q26 52 38 47H58Q70 52 70 80Z" fill={shirt} stroke={I} strokeWidth="2.400" strokeLinejoin="round" />
    <path d="M43 47Q48 50.500 53 47" {...rd} stroke={D} strokeWidth="2.400" />
    <rect x="44" y="51" width="8" height="10" rx="2" fill={Y} stroke={I} strokeWidth="1.200" />
    <text x="48" y="59" textAnchor="middle" fontSize="8" fontWeight="900" fill={T} fontFamily="'Baloo 2',sans-serif">A</text>
    <circle cx="35.500" cy="30" r="3" fill={skin} stroke={I} strokeWidth="1.500" /><circle cx="60.500" cy="30" r="3" fill={skin} stroke={I} strokeWidth="1.500" />
    {long && <path d="M35 28Q33 44 30 50L38 46Q37 36 38 30ZM61 28Q63 44 66 50L58 46Q59 36 58 30Z" fill={hair} stroke={I} strokeWidth="1.200" />}
    <circle cx="48" cy="29" r="12" fill={skin} stroke={I} strokeWidth="2.200" />
    <path d={long ? 'M35.500 30Q34 15 48 15Q62 15 60.500 30Q58 20 48 21Q38 20 35.500 30Z' : 'M36 28Q35 15 48 15Q61 15 60 28Q57 21 49 21.500Q41 21 36 28Z'} fill={hair} />
    <g className="cr-blink" style={{ animationDelay: `${d}s` }}><circle cx="43.500" cy="30" r="1.900" fill={I} /><circle cx="52.500" cy="30" r="1.900" fill={I} /></g>
    <path d="M44 35q4 3.500 8 0" {...rd} stroke={I} strokeWidth="1.800" />
    <g className="cr-type" style={{ animationDelay: `${d}s` }}><Arm d="M31 53Q30 58 36 59" c={shirt} /><circle cx="37" cy="59" r="3.300" fill={skin} stroke={I} strokeWidth="1.400" /></g>
    <g className="cr-type" style={{ animationDelay: `${d + .09}s` }}><Arm d="M65 53Q66 58 60 59" c={shirt} /><circle cx="59" cy="59" r="3.300" fill={skin} stroke={I} strokeWidth="1.400" /></g>
    <path d="M26 78L29.500 60H66.500L70 78Z" fill="#E9EFF1" stroke={I} strokeWidth="2.400" strokeLinejoin="round" />
    <rect x="44" y="63.500" width="8" height="11" rx="2" fill={P} stroke={I} strokeWidth="1.200" /><rect x="45.600" y="65.600" width="4.800" height="6" fill={Y} />
  </g>
}
function Team() {
  return <svg className="cr-team" viewBox="16 -38 208 140" aria-hidden="true">
    <g className="cr-pop p0"><rect x="26" y="-26" width="44" height="22" rx="8" fill={W} stroke={I} strokeWidth="2" /><text x="48" y="-10.500" textAnchor="middle" fontSize="13" fontWeight="800" fill={T} fontFamily="monospace">{'</>'}</text></g>
    <g className="cr-pop p1"><rect x="87" y="-34" width="62" height="22" rx="8" fill={Y} stroke={I} strokeWidth="2" /><text x="118" y="-18.500" textAnchor="middle" fontSize="12" fontWeight="900" fill={I} fontFamily="'Baloo 2',sans-serif">Shipped!</text></g>
    <g className="cr-pop p2"><circle cx="188" cy="-16" r="11" fill={G} stroke={I} strokeWidth="2" /><path d="M182.500 -16l4 4.500 7-8.500" {...rd} stroke={W} strokeWidth="2.600" /></g>
    <Mate x={0} shirt={T} skin="#E8A87C" hair={I} d={0} />
    <Mate x={70} shirt={Y} skin="#C98E63" hair="#3B2416" d={.4} long />
    <Mate x={140} shirt={G} skin="#F0B990" hair={I} d={.8} />
    <path d="M16 78H224V102H16Z" fill={Y} /><path d="M16 78H224" stroke={I} strokeWidth="3" /><path d="M16 90H224" stroke={I} strokeWidth="1.200" opacity=".2" />
  </svg>
}

/* ---------- Roles ---------- */
const Ico = {
  exp: <path d="M4 8h16v11H4zM9 8V5h6v3" />,
  pin: <><path d="M12 21s-6-6.200-6-11a6 6 0 0 1 12 0c0 4.800-6 11-6 11z" /><circle cx="12" cy="10" r="2.200" /></>,
  pay: <path d="M7 5h10M7 9h10M9 5c4 0 5 4 0 4l6 10" />,
  ppl: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.300 2.700-6 6-6s6 2.700 6 6M16 5.500a3 3 0 0 1 0 5M18 14c2 .6 3 2.600 3 6" /></>,
}
const Meta = ({ i, children }) => <li><svg viewBox="0 0 24 24" aria-hidden="true">{Ico[i]}</svg>{children}</li>
const tone = t => 't-' + String(t).toLowerCase().replace(/\W+/g, '')
// Picks the role in the form and brings the form into view
const pick = title => { dispatchEvent(new CustomEvent('appzeto:apply', { detail: title })); document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

function Roles({ list }) {
  const [f, setF] = useState('All'), [open, setOpen] = useState(null), dlg = useRef(null)
  const chips = useMemo(() => ['All', ...new Set(list.map(j => j.type)), ...new Set(list.map(j => j.department).filter(Boolean))], [list])
  const shown = f === 'All' ? list : list.filter(j => j.type === f || j.department === f)
  const job = list.find(j => j.id === open)
  useEffect(() => { const d = dlg.current; if (!d) return; if (job && !d.open) d.showModal(); if (!job && d.open) d.close() }, [job])
  return <section className="cr-roles" id="roles"><div className="wrap">
    <div className="cr-head"><p className="cr-kicker">Open roles</p><h2>{list.length ? 'We’re hiring' : 'No openings right now'}</h2>
      <p>{list.length ? `${list.length} ${list.length === 1 ? 'role' : 'roles'} open at our Indore offices. Don’t see yours? Send a general application.` : 'New roles and internships appear here as soon as they open. Good people can introduce themselves any time.'}</p></div>
    {list.length > 0 ? <>
      {chips.length > 2 && <div className="cr-chips" role="group" aria-label="Filter roles">{chips.map(c => <button key={c} type="button" aria-pressed={f === c} onClick={() => setF(c)}>{c}</button>)}</div>}
      <ul className="cr-jobs">{shown.map(j => <li key={j.id} className="cr-job">
        <div className="cr-tags"><em className={tone(j.type)}>{j.type}</em>{j.department && <em className="dept">{j.department}</em>}</div>
        <h3>{j.title}</h3>
        <ul className="cr-meta">{j.experience && <Meta i="exp">{j.experience}</Meta>}<Meta i="pin">{j.location}</Meta>{j.salary && <Meta i="pay">{j.salary}</Meta>}{j.openings > 1 && <Meta i="ppl">{j.openings} positions</Meta>}</ul>
        {j.skills.length > 0 && <p className="cr-skills">{j.skills.map(s => <span key={s}>{s}</span>)}</p>}
        <div className="cr-job-foot"><button type="button" className="btn btn-y" onClick={() => pick(j.title)}>Apply</button><button type="button" className="cr-more" onClick={() => setOpen(j.id)}>View details</button></div>
      </li>)}</ul>
    </> : <div className="cr-empty">
      <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill={Y} stroke={I} strokeWidth="3" /><path d="M22 34l7 7 14-16" {...rd} stroke={I} strokeWidth="4" /></svg>
      <div><h3>Introduce yourself anyway</h3><p>Tell us what you’re good at and attach your CV. We keep it on file and get in touch when a role that fits you opens.</p></div>
      <button type="button" className="btn btn-y" onClick={() => pick('General application')}>Send your CV</button>
    </div>}
    <dialog ref={dlg} className="cr-sheet" onClose={() => setOpen(null)} onClick={e => e.target === dlg.current && setOpen(null)} aria-label={job?.title}>
      {job && <div className="cr-sheet-in">
        <button type="button" className="cr-x" onClick={() => setOpen(null)} aria-label="Close">×</button>
        <div className="cr-tags"><em className={tone(job.type)}>{job.type}</em>{job.department && <em className="dept">{job.department}</em>}</div>
        <h3>{job.title}</h3>
        <ul className="cr-meta">{job.experience && <Meta i="exp">{job.experience}</Meta>}<Meta i="pin">{job.location}</Meta>{job.salary && <Meta i="pay">{job.salary}</Meta>}{job.openings > 1 && <Meta i="ppl">{job.openings} positions</Meta>}</ul>
        {job.summary && <p className="cr-sum">{job.summary}</p>}
        {job.responsibilities.length > 0 && <><h4>What you’ll do</h4><ul className="cr-ticks">{job.responsibilities.map(x => <li key={x}>{x}</li>)}</ul></>}
        {job.requirements.length > 0 && <><h4>What we’re looking for</h4><ul className="cr-ticks">{job.requirements.map(x => <li key={x}>{x}</li>)}</ul></>}
        {job.skills.length > 0 && <p className="cr-skills">{job.skills.map(s => <span key={s}>{s}</span>)}</p>}
        <button type="button" className="btn btn-y cr-sheet-go" onClick={() => { setOpen(null); pick(job.title) }}>Apply for this role</button>
      </div>}
    </dialog>
  </div></section>
}

/* ---------- Application form, in three short steps ---------- */
const STEPS = ['About you', 'The role', 'CV and message']
const EXP = ['Fresher', 'Less than 1 year', '1 to 3 years', '3 to 5 years', 'More than 5 years']
function Apply({ roles }) {
  const s = useSite()
  const [step, setStep] = useState(0), [st, setSt] = useState(null), [msg, setMsg] = useState(''), [mail, setMail] = useState(null)
  const [pos, setPos] = useState(roles[0] || 'General application'), [file, setFile] = useState(null), [drag, setDrag] = useState(false), [fileErr, setFileErr] = useState('')
  const form = useRef(null), t0 = useRef(0), done = useRef(null), fileIn = useRef(null)
  useEffect(() => { t0.current = Date.now() }, [])
  useEffect(() => { const on = e => { setPos(e.detail); setStep(0) }; addEventListener('appzeto:apply', on); return () => removeEventListener('appzeto:apply', on) }, [])
  // Only the fields on the current step are checked before moving on
  const next = () => {
    const box = form.current.querySelector(`[data-step="${step}"]`)
    const bad = [...box.querySelectorAll('input,select,textarea')].find(el => !el.checkValidity())
    if (bad) { bad.reportValidity(); return }
    setStep(step + 1)
  }
  const takeFile = f => {
    setFileErr('')
    if (!f) return
    if (!/\.pdf$/i.test(f.name) && f.type !== 'application/pdf') { setFileErr('Please choose a PDF file.'); return }
    if (f.size > 5 * 1024 * 1024) { setFileErr('The CV must be under 5 MB.'); return }
    setFile(f)
  }
  const submit = async e => {
    e.preventDefault()
    if (step < 2) { next(); return }
    const bad = [...form.current.querySelectorAll('[data-step="2"] input:not([type=file]),[data-step="2"] textarea')].find(el => !el.checkValidity())
    if (bad) { bad.reportValidity(); return }
    const fd = new FormData(form.current)
    fd.delete('cv'); if (file) fd.set('cv', file)
    const body = [...fd].filter(([k, v]) => typeof v === 'string' && k !== 'website').map(([k, v]) => `${k}: ${v}`).join('\n')
    setMail(`mailto:${s.email}?subject=${encodeURIComponent('Careers')}&body=${encodeURIComponent(body)}`)
    fd.set('kind', 'career'); fd.set('t', String(t0.current)); fd.set('page', location.pathname)
    try { const v = JSON.parse(sessionStorage.getItem('az_visit') || '{}'); for (const k in v) if (v[k]) fd.set(k, v[k]) } catch {}
    setSt('sending')
    try {
      const res = await fetch('/api/leads', { method: 'POST', body: fd }), out = await res.json().catch(() => ({}))
      if (!res.ok || !out.ok) { setMsg(out.error || ''); setSt('failed') }
      else { setSt('sent'); form.current.reset(); setFile(null); setStep(0); dispatchEvent(new Event('appzeto:cheer')); trackEvent('lead', 'career') }
    } catch { setSt('failed') }
    setTimeout(() => done.current?.focus(), 50)
  }
  const all = [...roles, 'General application']
  return <section className="cr-apply" id="apply-form"><div className="wrap cr-apply-in">
    <div className="cr-apply-side">
      <p className="cr-kicker">Apply</p><h2>Three quick steps</h2>
      <p>Tell us who you are, pick the role and attach your CV. We reply to every application.</p>
      <ol className="cr-progress" aria-label="Form steps">{STEPS.map((t, i) => <li key={t} className={i < step ? 'done' : i === step ? 'now' : ''} aria-current={i === step ? 'step' : undefined}><span>{i < step ? '✓' : i + 1}</span>{t}</li>)}</ol>
    </div>
    {st === 'sent' ? <div className="cr-card cr-sent" ref={done} tabIndex="-1" role="status">
      <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill={G} stroke={I} strokeWidth="3" /><path d="M20 33l8 8 17-19" {...rd} stroke={W} strokeWidth="5" /></svg>
      <h3>Application sent!</h3><p>Thank you. Our team will read it and get back to you by phone or email.</p>
      <button type="button" className="btn" onClick={() => setSt(null)}>Send another</button>
    </div> :
    <form ref={form} className="form cr-card cr-form" onSubmit={submit} noValidate>
      <div className="cr-bar" aria-hidden="true"><i style={{ transform: `scaleX(${(step + 1) / 3})` }} /></div>
      <p className="cr-step-label">Step {step + 1} of 3 · {STEPS[step]}</p>
      <div data-step="0" hidden={step !== 0} className="cr-fields">
        <label className="wide">Your name<input name="Your name" autoComplete="name" required /></label>
        <label>Phone<input name="Phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+ ()-]{7,}" required /></label>
        <label>Email<input name="Email" type="email" autoComplete="email" required /></label>
      </div>
      <div data-step="1" hidden={step !== 1} className="cr-fields">
        <label className="wide">Role<select name="Position" value={pos} onChange={e => setPos(e.target.value)}>{all.map(o => <option key={o}>{o}</option>)}</select></label>
        <label>I’m looking for<select name="I’m interested in"><option>A job</option><option>An internship</option></select></label>
        <label>Experience<select name="Experience">{EXP.map(o => <option key={o}>{o}</option>)}</select></label>
        <label className="wide">Link to your work <span className="opt">(optional)</span><input name="Link to your work" type="url" placeholder="https://" /></label>
      </div>
      <div data-step="2" hidden={step !== 2} className="cr-fields">
        <div className={`cr-drop wide${drag ? ' over' : ''}${file ? ' has' : ''}`} onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); takeFile(e.dataTransfer.files[0]) }}>
          <input ref={fileIn} id="cr-cv" name="cv" type="file" accept="application/pdf,.pdf" onChange={e => takeFile(e.target.files[0])} />
          <label htmlFor="cr-cv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M5 20h14" {...rd} stroke="currentColor" strokeWidth="2.200" /></svg>
            {file ? <span><b>{file.name}</b> ({Math.round(file.size / 1024)} KB) · tap to change</span> : <span><b>Add your CV</b> · PDF up to 5 MB, drop it here or tap to choose <span className="opt">(optional)</span></span>}</label>
          {fileErr && <p className="cr-err" role="alert">{fileErr}</p>}
        </div>
        <label className="wide">About you<textarea name="About you" rows="4" required placeholder="What you’re good at, what you’ve built, and what you want to learn next" /></label>
        <label className="wide consent"><input type="checkbox" name="consent" value="yes" required /><span>Appzeto may contact me about this. See the <Link to="/privacy-policy#privacy">privacy policy</Link>.</span></label>
      </div>
      <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <div className="cr-nav">
        {step > 0 && <button type="button" className="cr-back" onClick={() => setStep(step - 1)}>Back</button>}
        <button className="btn btn-y" disabled={st === 'sending'}>{step < 2 ? 'Next' : st === 'sending' ? 'Sending…' : 'Send application'}</button>
      </div>
      {st === 'failed' && <div className="notice" ref={done} tabIndex="-1" role="alert"><p><b>That didn’t go through.</b> {msg || 'Please try again, or send the same details by email.'}</p><a className="btn btn-y" href={mail}>Send by email</a></div>}
    </form>}
  </div></section>
}

/* ---------- Page ---------- */
const stack = ['React', 'Next.js', 'Node.js', 'Flutter', 'React Native', 'MongoDB', 'AWS', 'AI and ML']
const steps = [
  ['Apply', 'Send the form with your CV. We read every application.'],
  ['Quick call', 'If it looks like a fit, we call you to talk about the role and you.'],
  ['Task or interview', 'A short practical task or a conversation with the team.'],
  ['Offer', 'We make an offer and plan your first day with us.'],
]
export default function Careers({ openings = [], photos = [] }) {
  const why = useLive(), proc = useLive()
  const n = openings.length
  return <div className="cr">
    <section className="cr-hero"><div className="wrap cr-hero-in">
      <div className="cr-hero-copy">
        <p className="cr-live"><i aria-hidden="true" />{n ? `${n} ${n === 1 ? 'role' : 'roles'} open now` : 'Always meeting good people'}</p>
        <h1><span>Build what India</span><span className="y">uses next.</span></h1>
        <p className="cr-lead">Join the team in Indore building food delivery, taxi, quick commerce and AI apps for businesses across India.</p>
        <div className="cr-cta"><a className="btn btn-y" href="#roles" onClick={e => { e.preventDefault(); document.getElementById('roles').scrollIntoView({ behavior: 'smooth' }) }}>See open roles</a><button type="button" className="cr-link" onClick={() => pick('General application')}>Send your CV</button></div>
        <ul className="cr-stack" aria-label="What you’ll work with">{stack.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="cr-hero-art"><Team /></div>
    </div></section>

    <Roles list={openings} />

    <section className="cr-why" ref={why}><div className="wrap">
      <div className="cr-head"><p className="cr-kicker">Why Appzeto</p><h2>Work that ships</h2><p>What you build here goes live for real businesses and their customers.</p></div>
      <div className="cr-why-grid">
        <article className="cr-tile t1"><h3>Real products, real users</h3><p>Our ready-to-launch platforms run food delivery, rides, quick commerce and more.</p>
          <ul className="cr-prods">{products.slice(0, 8).map(p => <li key={p.id}>{p.short}</li>)}</ul>
          <div className="cr-logos"><ProductLogo id="food" /><ProductLogo id="taxi" /></div></article>
        <article className="cr-tile t2"><img src="/img/founders.jpg" width="640" height="640" loading="lazy" alt="Appzeto's founders, Vipin Aanjana and Sumit Jaiswal, at the office" /><div><h3>Work with the founders</h3><p>Vipin Aanjana and Sumit Jaiswal lead the team day to day, right here in Indore.</p></div></article>
        <article className="cr-tile t3"><h3>Grow with every project</h3><dl><div><dt>2k+</dt><dd>projects delivered</dd></div><div><dt>{products.length}</dt><dd>platforms ready to launch</dd></div><div><dt>{stack.length}</dt><dd>core technologies</dd></div></dl></article>
      </div>
    </div></section>

    <section className="cr-proc" ref={proc}><div className="wrap">
      <div className="cr-head"><p className="cr-kicker">How hiring works</p><h2>Four simple steps</h2></div>
      <ol className="cr-track">{steps.map(([t, d], i) => <li key={t} style={{ '--i': i }}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    {photos.length > 0 && <section className="cr-life"><div className="wrap cr-life-head"><div className="cr-head"><p className="cr-kicker">Life at Appzeto</p><h2>Festivals, birthdays and everything between</h2></div><Link className="cr-link dark" to="/gallery">See more of life at Appzeto</Link></div>
      <div className="cr-reel" aria-label="Photos from life at Appzeto"><div className="cr-reel-run">{[0, 1].map(k => <ul key={k} aria-hidden={k ? 'true' : undefined}>{photos.map((p, i) => <li key={p.src + k} style={{ '--r': `${(i % 3 - 1) * 2.5}deg` }}><img src={p.src} alt={k ? '' : p.title} loading="lazy" /><span>{p.title}</span></li>)}</ul>)}</div></div>
    </section>}

    <Apply roles={openings.map(o => o.title)} />
  </div>
}
