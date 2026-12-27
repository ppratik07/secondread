import { useEffect, useRef, useState } from 'react'
import CaptureForm, { CTA } from './CaptureForm.jsx'
import { Gauge, Icon, InspectionReport } from './visuals.jsx'
import { benefits, faqs, findings, pains, steps, tiers } from './content.js'

const links = [
  ['#how-it-works', 'How it works'],
  ['#pricing', 'Pricing'],
  ['#faq', 'FAQ'],
]

function Wordmark() {
  return (
    <a className="wordmark" href="#top">
      <img src="/logo.svg" alt="" width="28" height="28" />
      Secondread
    </a>
  )
}

function Nav({ onCapture }) {
  return (
    <header className="nav">
      <nav className="container nav-row" aria-label="Main">
        <Wordmark />
        <ul className="nav-links">
          {links.map(([href, label]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
        <button className="button primary compact" onClick={() => onCapture({ source: 'nav' })}>
          {CTA}
        </button>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="enter">Find out if your <span className="nowrap">AI-built</span> app is leaking data</h1>
          <p className="lede enter">
            A free 0–100 security score for Lovable, Bolt, and Replit founders — every bug in
            plain English, with a fair fix price.
          </p>
          <div className="enter"><CaptureForm source="hero" /></div>
          <p className="small credibility enter">
            In May 2026, researchers scanned 380,000 public AI-built apps and assets and reported
            about 5,000 exposing sensitive data — medical and financial information included.
          </p>
        </div>
        <div className="enter"><InspectionReport /></div>
      </div>
    </section>
  )
}

function Problem() {
  return (
    <section className="band">
      <div className="container problem-grid">
        <h2>You're running a real business on code you can't read</h2>
        <ul className="pains">
          {pains.map((pain) => <li key={pain}>{pain}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Scorecard() {
  return (
    <article className="scorecard" aria-label="Sample scorecard for bookwell-app">
      <header className="scorecard-head">
        <Gauge score={58} />
        <div>
          <p className="small muted">SECONDREAD SCORECARD — bookwell-app · scanned from main branch</p>
          <p className="verdict"><span className="nowrap">Score: 58 / 100</span> — "Working, but exposed. Three issues need fixing before you grow."</p>
          <p className="small muted">
            Sample report: a booking app built on Lovable, Supabase backend, Stripe payments, 212
            paying users.
          </p>
        </div>
      </header>
      <ul>
        {findings.map((finding) => (
          <li className="finding" key={finding.title}>
            <span className={`severity ${finding.severity.toLowerCase()}`}>{finding.severity}</span>
            <div>
              <h3>{finding.title}</h3>
              <p>{finding.body}</p>
              <p className="file-line">
                <span>File: <span className="path">{finding.file}</span></span>
                <span>Fair fix price: {finding.price}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="scorecard-total">
        <strong>Total fair fix cost: $345.</strong> Forward this report to any developer —
        they'll know exactly where to start.
      </p>
    </article>
  )
}

function HowItWorks() {
  return (
    <section id="how-it-works">
      <div className="container">
        <h2>From repo to report in minutes</h2>
        <ol className="grid steps">
          {steps.map(([title, body], index) => (
            <li key={title}>
              <span className="step-number" aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p className="muted">{body}</p>
            </li>
          ))}
        </ol>
        <p className="sample-intro">
          Here's a real scorecard, line for line — this is what lands in your inbox.
        </p>
        <Scorecard />
        <div className="centered-form"><CaptureForm source="sample_scorecard" /></div>
      </div>
    </section>
  )
}

function Benefits() {
  return (
    <section className="band">
      <div className="container">
        <h2>An audit written for the owner, not the developer</h2>
        <ul className="grid">
          {benefits.map(([icon, title, body]) => (
            <li className="card" key={title}>
              <Icon name={icon} />
              <h3>{title}</h3>
              <p className="muted">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Pricing({ onCapture }) {
  return (
    <section id="pricing">
      <div className="container">
        <h2>Pay for depth, not jargon</h2>
        <ul className="grid tiers">
          {tiers.map((tier) => (
            <li className={`card tier${tier.recommended ? ' recommended' : ''}`} key={tier.name}>
              {tier.recommended && <span className="badge">Recommended</span>}
              <h3>{tier.name}</h3>
              <p className="price">
                {tier.price} {tier.per && <span className="small muted">{tier.per}</span>}
              </p>
              <p className="muted">Best for: {tier.bestFor}</p>
              <ul className="features">
                {tier.features.map((feature) => (
                  <li key={feature}><Icon name="check" />{feature}</li>
                ))}
              </ul>
              <button
                className={`button ${tier.recommended ? 'primary' : 'secondary'}`}
                onClick={() => onCapture({ source: tier.source, tier })}
              >
                {tier.button}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="band" id="faq">
      <div className="container">
        <h2>Fair questions</h2>
        <div className="faq">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary><h3>{question}</h3><Icon name="chevron" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="final">
      <div className="container">
        <h2>Stop guessing what's inside the app your business runs on.</h2>
        <p>
          Founding users get early access and their first full scorecard free — no card, no
          commitment, unsubscribe anytime.
        </p>
        <div className="centered-form"><CaptureForm source="final_cta" /></div>
      </div>
    </section>
  )
}

function CaptureDialog({ capture, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!capture || dialog.open) return
    dialog.showModal()
    dialog.querySelector('input[type="email"]').focus()
  }, [capture])

  return (
    <dialog
      ref={ref}
      aria-labelledby="capture-title"
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
    >
      {capture && (
        <div className="dialog-body">
          <button className="dialog-close" aria-label="Close" onClick={() => ref.current.close()}>
            <Icon name="close" />
          </button>
          <h2 id="capture-title">{capture.tier ? capture.tier.name : CTA}</h2>
          {capture.tier && (
            <p className="muted">
              {[capture.tier.price, capture.tier.per].filter(Boolean).join(' ').replace(' /', '/')}.
              {' '}No payment today.
            </p>
          )}
          <p>
            Founding users get early access and a free full scorecard of their first repo when
            their batch opens.
          </p>
          <CaptureForm source={capture.source} tier={capture.tier?.name} />
        </div>
      )}
    </dialog>
  )
}

export default function App() {
  const [capture, setCapture] = useState(null)

  return (
    <>
      <Nav onCapture={setCapture} />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Benefits />
        <Pricing onCapture={setCapture} />
        <Faq />
        <FinalCta />
      </main>
      <footer className="band">
        <div className="container footer-row">
          <Wordmark />
          <ul className="footer-links">
            {links.map(([href, label]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      </footer>
      <CaptureDialog capture={capture} onClose={() => setCapture(null)} />
    </>
  )
}
