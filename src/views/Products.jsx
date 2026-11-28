'use client'
import { Link } from '../router.jsx'
import { Phone, useLive } from '../Brand.jsx'
import { products } from '../data.js'
import './products.css'

const steps = [
  ['Pick a platform', 'Choose one app, a few, or the all-in-one app with every service inside.'],
  ['Ask for a demo', 'Try the customer app, partner apps and admin panel before you decide.'],
  ['Launch it with us', 'We help you set it up and stay on to help after you go live.'],
]

function Card({ p, big }) {
  const n = p.roles.reduce((a, r) => a + r.does.length, 0)
  return <article className={`pc pc-${p.id}${big ? ' pc-big' : ''}`}>
    <Link to={p.path} className="pc-stage" aria-label={`Open ${p.name}`} tabIndex={-1}><Phone name={p.id} /></Link>
    <div className="pc-body">
      <p className="pc-tag">{p.id === 'ai' ? 'Built to order' : big ? 'Every service, one app' : `${p.roles.length} apps and panels`}</p>
      <h2><Link to={p.path}>{p.name}</Link></h2>
      <p className="pc-line">{p.line}</p>
      {big && <p className="pc-intro">{p.intro}</p>}
      <ul className="pc-roles">{p.roles.map(r => <li key={r.who}>{r.who}</li>)}</ul>
      <div className="pc-foot"><span className="pc-count">{n} features listed</span><Link className="pc-go" to={p.path}>See details <span aria-hidden="true">→</span></Link></div>
    </div>
  </article>
}

export default function Products() {
  const grid = useLive(), hero = useLive()
  const big = products.find(p => p.id === 'super'), rest = products.filter(p => p !== big)
  return <div className="pp">
    <section className="pp-hero" ref={hero}><div className="wrap pp-hero-in">
      <div className="pp-copy">
        <p className="pp-kicker">Ready-to-launch platforms</p>
        <h1>Apps you can <span>launch</span></h1>
        <p className="pp-lead">Take one, take a few, or put them all in one app. Each platform comes with the customer app, the partner apps and the admin panel it needs.</p>
        <nav className="pp-jump" aria-label="Products">{products.map(p => <Link key={p.id} to={p.path}>{p.short}</Link>)}</nav>
      </div>
      <div className="pp-fan" aria-hidden="true">
        <div className="f f1"><Phone name="food" /></div>
        <div className="f f2"><Phone name="super" /></div>
        <div className="f f3"><Phone name="taxi" /></div>
      </div>
    </div>
    <div className="wrap"><dl className="pp-facts">
      <div><dt>{products.length}</dt><dd>Platforms</dd></div>
      <div><dt>{products.reduce((a, p) => a + p.roles.length, 0)}</dt><dd>Apps and panels</dd></div>
      <div><dt>1</dt><dd>App for every service</dd></div>
    </dl></div></section>

    <section className="pp-grid-sec" ref={grid}><div className="wrap">
      <div className="pp-grid"><Card p={big} big />{rest.map(p => <Card key={p.id} p={p} />)}</div>
    </div></section>

    <section className="pp-how"><div className="wrap">
      <h2>From pick to launch</h2>
      <ol>{steps.map(([t, d], i) => <li key={t}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    <section className="pp-end"><div className="wrap pp-end-in">
      <div><h2>Need something we haven’t built yet?</h2><p>Tell us the idea. We’ll build it around your business, with AI where it helps.</p></div>
      <div className="pp-end-cta"><Link className="btn btn-y" to="/contact">Tell us your idea</Link><Link className="pp-link" to="/ai-custom-projects">AI custom projects</Link></div>
    </div></section>
  </div>
}
