import { useState, useEffect } from 'react'
import { content } from './content.js'

function Nav({ t, lang, setLang }) {
  return (
    <header className="nav">
      <a href="#top" className="nav-name">{t.name}</a>
      <nav>
        <a href="#work">{t.ui.work}</a>
        <a href="#about">{t.ui.about}</a>
        <a href="#contact">{t.ui.contact}</a>
        <button className="lang" onClick={() => setLang(lang === 'en' ? 'es' : 'en')}>{lang === 'en' ? 'ES' : 'EN'}</button>
      </nav>
    </header>
  )
}

function Hero({ t }) {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">{t.role}</p>
      <h1>{t.headline}</h1>
      <p className="lead">{t.intro}</p>
      <div className="branches">
        {t.branches.map((b) => (
          <div key={b.id} className="branch">
            <span className="branch-title">{b.title}</span>
            <span className="branch-text">{b.text}</span>
            <span className="tags">{b.tags.map((t) => <span key={t}>{t}</span>)}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Case({ c, t }) {
  const [open, setOpen] = useState(c.id === 'choca')
  return (
    <article className={'case' + (c.pending ? ' is-pending' : '')} id={c.id}>
      <button className="case-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <div>
          <h3>{c.title}{c.pending && <span className="badge">{t.ui.draft}</span>}</h3>
          <p className="case-sub">{c.subtitle}</p>
        </div>
        <span className="toggle">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="case-body">
          <dl className="meta">
            {c.meta.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          {c.media.some((m) => m.img) && c.media.filter((m) => m.img).map((m) => (
            <figure key={m.img} className="browser">
              <div className="browser-bar"><span /><span /><span /></div>
              <img src={m.img} alt={m.caption} />
              <figcaption>{m.caption}</figcaption>
            </figure>
          ))}
          <div className={'case-grid' + (c.media.some((m) => m.src) ? '' : ' no-media')}>
            <div className="case-text">
              {c.sections.map((s) => (
                <section key={s.heading}>
                  <h4>{s.heading}</h4>
                  {s.body.map((p, i) => <p key={i}>{p}</p>)}
                </section>
              ))}
              {c.links.map((l) => (
                <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer">{l.label} →</a>
              ))}
            </div>
            {c.media.some((m) => m.src) && (
              <div className="case-media">
                {c.media.filter((m) => m.src).map((m) => (
                  <figure key={m.src}>
                    <div className="phone">
                      <video src={m.src} poster={m.poster} autoPlay muted loop playsInline />
                    </div>
                    <figcaption>{m.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

function Work({ t }) {
  const shown = t.cases
  return (
    <section className="work" id="work">
      <div className="section-head">
        <h2>{t.ui.selected}</h2>
      </div>
      {shown.length ? shown.map((c) => <Case key={c.id + t.ui.work} c={c} t={t} />) : (
        <p className="empty">{t.ui.empty} <a href={t.github}>GitHub</a>.</p>
      )}
      <div className="earlier">
        <h3>{t.ui.earlier}</h3>
        <ul>
          {t.earlierSites.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noreferrer">
                <img src={s.img} alt={s.name} />
                <span className="site-name">{s.name}</span>
                <small>{s.type}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function About({ t }) {
  return (
    <section className="about" id="about">
      <h2>{t.ui.about}</h2>
      {t.about.map((p, i) => <p key={i}>{p}</p>)}
    </section>
  )
}

function Contact({ t }) {
  return (
    <section className="contact" id="contact">
      <h2>{t.ui.contactTitle}</h2>
      <p>{t.ui.contactText}</p>
      <div className="contact-links">
        {t.email && <a href={`mailto:${t.email}`}>Email</a>}
        {t.linkedin && <a href={t.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        <a href={t.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <p className="small">{t.location}</p>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useState(() => (navigator.language || 'en').startsWith('es') ? 'es' : 'en')
  const t = content[lang]
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Work t={t} />
        <About t={t} />
        <Contact t={t} />
      </main>
    </>
  )
}
