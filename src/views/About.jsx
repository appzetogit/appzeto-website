'use client'
import { useEffect, useRef, useState } from 'react'
import { Link } from '../router.jsx'
import { useLive } from '../Brand.jsx'
import { useSite } from '../site.jsx'
import Network, { Count } from '../Network.jsx'
import { products, allServices } from '../data.js'
import './about.css'

const rd = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }
// Reasons to pick us, adapted from the old appzeto.com About page
const why = [
  ['Fresh thinking', 'Practical, forward-looking ideas for the problem in front of you.', <><path d="M24 8a11 11 0 0 0-6 20v4h12v-4a11 11 0 0 0-6-20z" {...rd} /><path d="M19 38h10" {...rd} /></>],
  ['Easy to customise', 'Solutions shaped around how your business already works.', <><path d="M12 14h24M12 24h24M12 34h24" {...rd} /><circle cx="18" cy="14" r="3.500" {...rd} /><circle cx="30" cy="24" r="3.500" {...rd} /><circle cx="22" cy="34" r="3.500" {...rd} /></>],
  ['Support around the clock', 'We are here to keep your product running smoothly.', <><path d="M12 28v-4a12 12 0 0 1 24 0v4" {...rd} /><path d="M10 26h5v10h-5zM33 26h5v10h-5z" {...rd} /></>],
  ['Speed first', 'Built to load fast, run efficiently and grow with you.', <><path d="M26 6L12 27h11l-3 15 16-23H25z" {...rd} /></>],
  ['Strong security', 'Careful protection for your data and your users.', <><path d="M24 6l14 5v11c0 9-6 16-14 20-8-4-14-11-14-20V11z" {...rd} /><path d="M18 24l4 4 8-9" {...rd} /></>],
  ['Clean code', 'Readable, well-tested code that is easy to maintain.', <><path d="M17 15l-9 9 9 9M31 15l9 9-9 9M27 11l-6 26" {...rd} /></>],
]
const scale = [
  ['Expert engineering', 'Experienced developers who write clean, efficient and maintainable code.'],
  ['Focused on results', 'We watch the numbers that matter: user retention, load times and conversions.'],
  ['Tested and supported', 'Rigorous testing before launch, and support after it, so your product keeps working.'],
]
const founders = [
  ['Sumit Jaiswal', 'SJ', 'Sumit keeps Appzeto close to its customers. He listens for the business problem behind each request and makes sure what we build helps that business grow.'],
  ['Vipin Aanjana', 'VA', 'Vipin turns big plans into steady, practical delivery. He keeps the team focused on quality, clear communication and looking after products long after launch.'],
]
const stack = ['React', 'Next.js', 'Node.js', 'MongoDB', 'Flutter', 'React Native', 'AWS', 'AI and ML']

export default function About() {
  const s = useSite(), hero = useLive(), team = useLive(), stats = useRef(null), [go, setGo] = useState(false)
  const offices = String(s.address || '').split(/\n+/).filter(Boolean)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect() } }, { threshold: .4 })
    io.observe(stats.current); return () => io.disconnect()
  }, [])
  const counts = [[2, 'k+', 'Successful projects'], [products.length, '', 'Platforms ready to launch'], [allServices.length, '', 'Services we offer'], [Math.max(1, offices.length), '', offices.length === 1 ? 'Office in Indore' : 'Offices in Indore']]
  return <div className="ab2">
    <section className="ab2-hero" ref={hero}><div className="wrap">
      <div className="ab2-hero-in">
        <div className="ab2-hero-copy">
          <p className="ab2-kicker">About Appzeto</p>
          <h1><span className="ab2-h1a">About us</span><span className="ab2-h1b">We put ideas on screens.</span></h1>
          <p className="ab2-lead">Appzeto is a technology company in Indore. We build websites, mobile apps and AI features, and platforms that are ready to launch.</p>
          <div className="ab2-cta"><Link className="btn btn-y" to="/contact">Tell us your idea</Link><Link className="ab2-link" to="/projects">See our work</Link></div>
        </div>
        <figure className="ab2-photo">
          <div className="ab2-frame"><img src="/img/founders.jpg" width="640" height="640" alt="Appzeto's founders at the office reception: Vipin Aanjana on the left and Sumit Jaiswal on the right" /></div>
          <figcaption>Our founders at the Indore office</figcaption>
          <span className="ab2-sticker s1">Vipin Aanjana<small>Co-founder and CEO</small></span>
          <span className="ab2-sticker s2">Sumit Jaiswal<small>Co-founder and CEO</small></span>
        </figure>
      </div>
      <dl className="ab2-stats" ref={stats}>{counts.map(([v, suf, l]) => <div key={l}><dt><Count to={v} suf={suf} go={go} /></dt><dd>{l}</dd></div>)}</dl>
    </div></section>

    <section className="ab2-team" ref={team}><div className="wrap">
      <div className="ab2-team-head">
        <div><p className="ab2-kicker">Our team</p><h2>The people who build it</h2></div>
        <p>Developers, designers, testers and project managers, all under one roof in Indore. We plan together, ship together and celebrate every festival and every launch together. Each project gets looked after like it is our own.</p>
      </div>
      <figure className="ab2-team-photo">
        <img src="/img/team.jpg" width="1040" height="780" loading="lazy" alt="The Appzeto team together at the Indore office, dressed in festive kurtas and sarees" />
        <figcaption><span>The Appzeto family at our Indore office</span><Link className="btn btn-y" to="/apply-now">Join the team</Link></figcaption>
        <ul className="ab2-team-tags" aria-hidden="true"><li className="g1">Developers</li><li className="g2">Designers</li><li className="g3">Testers</li><li className="g4">Project managers</li></ul>
      </figure>
    </div></section>

    <section className="ab2-who"><div className="wrap">
      <div className="ab2-sechead"><p className="ab2-kicker">Who we are</p><h2>We are Appzeto</h2></div>
      <div className="ab2-bento">
        <blockquote className="ab2-tile t-quote"><span aria-hidden="true">“</span><p>We don’t try to impress with design. We build trust with clarity.</p></blockquote>
        <div className="ab2-tile t-what"><h3>What we do</h3><p>We help businesses grow with digital products: websites, mobile apps, and AI and machine learning features, along with platforms that are ready to launch.</p></div>
        <div className="ab2-tile t-how"><h3>How we build</h3><p>We don’t just build software; we build systems that keep working. Reliability, room to grow and people-first design come first.</p></div>
        <div className="ab2-tile t-brand"><p>Appzeto is a brand of</p><b>{s.legalName}</b></div>
        <div className="ab2-tile t-where"><h3>Where to find us</h3><ul>{offices.map(a => <li key={a}>{a}</li>)}</ul></div>
        <div className="ab2-tile t-stack"><h3>Built with</h3><ul>{stack.map(t => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </div></section>

    <section className="ab2-founders"><div className="wrap">
      <div className="ab2-sechead"><p className="ab2-kicker">Meet our founders</p><h2>The two people behind Appzeto</h2><p>Together they set the standard for how we work: honest advice, careful building and support that continues after launch.</p></div>
      <div className="ab2-fds">{founders.map(([n, ini, d], i) => <article key={n} className={`ab2-fd f${i}`}>
        <span className="ab2-mono" aria-hidden="true">{ini}</span>
        <div><h3>{n}</h3><p className="ab2-role">Co-founder and CEO</p><p>{d}</p></div>
      </article>)}</div>
    </div></section>

    <section className="ab2-why"><div className="wrap ab2-why-in">
      <div className="ab2-why-head"><p className="ab2-kicker">Why choose us</p><h2>Technical skill with business sense</h2><p>We combine both to deliver solutions that actually work.</p><Link className="btn" to="/contact">Start a project</Link></div>
      <ol className="ab2-why-list">{why.map(([t, d, icon], i) => <li key={t}><span className="ab2-num">{String(i + 1).padStart(2, '0')}</span><svg viewBox="0 0 48 48" aria-hidden="true">{icon}</svg><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    <section className="ab2-mission"><div className="wrap">
      <p className="ab2-kicker">Our mission</p>
      <h2>Future-ready tech for growing businesses</h2>
      <p className="ab2-mission-lead">We close the gap between complex technology and real business growth. Using AI, cloud computing and people-first design, we turn ambitious ideas into products that are reliable and ready to scale.</p>
      <h3 className="ab2-track-h">We help startups scale faster and smarter</h3>
      <ol className="ab2-track">{scale.map(([t, d], i) => <li key={t} className="ab2-step"><span aria-hidden="true">{i + 1}</span><b>{t}</b><p>{d}</p></li>)}</ol>
      <blockquote className="ab2-pull">“Technology is the catalyst, but people are the drivers. We combine both to deliver work that matters.”</blockquote>
    </div></section>

    <Network tight />
    <section className="ab2-end"><div className="wrap ab2-end-in"><h2>Come and say hello</h2><p>Bring a full plan or one line of an idea. We’ll help shape the rest.</p><div className="ab2-cta"><Link className="btn" to="/contact">Tell us your idea</Link><Link className="ab2-link" to="/products">See ready-to-launch apps</Link></div></div></section>
  </div>
}
