import { useState } from 'react'
import Reveal from './reveal'

const consoleModes = {
  next: {
    label: 'Next.js',
    icon: 'bxl-nextjs',
    file: 'app/page.jsx',
    lines: [
      <><em>export default function</em> Profile() {'{'}</>,
      <>&nbsp;&nbsp;<em>const</em> developer = {'{'}</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;name: <b>&apos;Timmy Turner&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;role: <b>&apos;Full-Stack Developer&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;exploring: <b>&apos;React Native&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;backend: [<b>&apos;Node.js&apos;</b>, <b>&apos;Laravel&apos;</b>],</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;mindset: <b>&apos;ship with intent&apos;</b></>,
      <>&nbsp;&nbsp;{'}'}</>,
      <>&nbsp;&nbsp;<em>return</em> &lt;h1&gt;{'{'}developer.name{'}'}&lt;/h1&gt;</>,
      <>{'}'}</>,
    ],
  },
  node: {
    label: 'Node.js',
    icon: 'bxl-nodejs',
    file: 'server.js',
    lines: [
      <><em>import</em> express <em>from</em> <b>&apos;express&apos;</b></>,
      <><em>const</em> app = express()</>,
      <>app.get(<b>&apos;/profile&apos;</b>, (_, res) =&gt; {'{'}</>,
      <>&nbsp;&nbsp;res.json({'{'}</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;name: <b>&apos;Timmy Turner&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;role: <b>&apos;Full-Stack Developer&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;exploring: <b>&apos;React Native&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;backend: [<b>&apos;Node.js&apos;</b>, <b>&apos;Laravel&apos;</b>],</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;mindset: <b>&apos;ship with intent&apos;</b></>,
      <>&nbsp;&nbsp;{'}'})</>,
      <>{'}'})</>,
    ],
  },
  laravel: {
    label: 'Laravel',
    icon: 'bxl-laravel',
    file: 'routes/api.php',
    lines: [
      <><em>{'<?php'}</em></>,
      <><em>use</em> Illuminate\Support\Facades\Route;</>,
      <>Route::get(<b>&apos;/profile&apos;</b>, <em>function</em> () {'{'}</>,
      <>&nbsp;&nbsp;<em>return</em> response()-&gt;json([</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;name&apos;</b> =&gt; <b>&apos;Timmy Turner&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;role&apos;</b> =&gt; <b>&apos;Full-Stack Developer&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;exploring&apos;</b> =&gt; <b>&apos;React Native&apos;</b>,</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;backend&apos;</b> =&gt; [<b>&apos;Node.js&apos;</b>, <b>&apos;Laravel&apos;</b>],</>,
      <>&nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;mindset&apos;</b> =&gt; <b>&apos;ship with intent&apos;</b>,</>,
      <>&nbsp;&nbsp;]);</>,
      <>{'}'});</>,
    ],
  },
}

const Hero = () => {
  const [activeMode, setActiveMode] = useState('next')
  const activeConsole = consoleModes[activeMode]

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid section-shell">
        <div className="hero-copy">
          <Reveal className="eyebrow" delay={0.05}>
            <span className="status-dot" aria-hidden="true" />
            Full-stack engineering · Exploring mobile
          </Reveal>

          <Reveal as="h1" className="hero-title" delay={0.12}>
            I build digital products that feel <span>fast, clear, and alive.</span>
          </Reveal>

          <Reveal as="p" className="hero-intro" delay={0.2}>
            I&apos;m <strong>Timmy Turner</strong>, a Full-Stack Developer working across modern web products and backend systems with Node.js and PHP/Laravel. I&apos;m currently expanding into mobile development with React Native.
          </Reveal>

          <Reveal className="hero-actions" delay={0.28}>
            <a className="button button-primary" href="#projects">
              View projects
              <i className="bx bx-right-arrow-alt" aria-hidden="true" />
            </a>
            <a className="button button-ghost" href="#contact">Contact me</a>
          </Reveal>

          <Reveal className="hero-meta" delay={0.34}>
            <div>
              <strong>03</strong>
              <span>Core disciplines</span>
            </div>
            <div>
              <strong>06</strong>
              <span>Selected builds</span>
            </div>
            <div>
              <strong>01</strong>
              <span>Product mindset</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-console" delay={0.2}>
          <div className="console-chrome">
            <div className="console-dots" aria-hidden="true"><span /><span /><span /></div>
            <span>{activeConsole.file}</span>
            <span className="console-live">LIVE</span>
          </div>

          <div className="console-body" aria-live="polite" aria-label={`${activeConsole.label} code example`}>
            <div className="console-code" key={activeMode}>
              {activeConsole.lines.map((line, index) => (
                <div className="code-line" key={`${activeMode}-${index}`}>
                  <span className="line-number">{String(index + 1).padStart(2, '0')}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="console-stack" aria-label="Choose a code example">
            {Object.entries(consoleModes).map(([mode, option]) => (
              <button
                className={activeMode === mode ? 'is-active' : ''}
                type="button"
                aria-pressed={activeMode === mode}
                onClick={() => setActiveMode(mode)}
                key={mode}
              >
                <i className={`bx ${option.icon}`} aria-hidden="true" />
                {option.label}
              </button>
            ))}
          </div>

          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
