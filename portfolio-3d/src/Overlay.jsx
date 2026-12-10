import { profile, services, education, internship, projects, skills } from './data.js'

export default function Overlay() {
  return (
    <div className="overlay">
      {/* 1 — Hero */}
      <section className="panel left">
        <p className="eyebrow">Portfolio · 2026</p>
        <h1>
          Hi, I'm
          <br />
          <span className="grad">{profile.short}</span>
        </h1>
        <p className="lead">
          {profile.role}. {profile.tagline}
        </p>
        <p className="hint">Scroll to explore ↓</p>
      </section>

      {/* 2 — About */}
      <section className="panel right">
        <p className="eyebrow">01 — About</p>
        <h2>The person behind the pixels</h2>
        <p className="lead">{profile.about}</p>
        <p className="meta">📍 {profile.location}</p>
      </section>

      {/* 3 — Services */}
      <section className="panel left">
        <p className="eyebrow">02 — Services</p>
        <h2>What I can build for you</h2>
        <div className="cards">
          {services.map((s) => (
            <div className="card static" key={s.title}>
              <span className="icon">{s.icon}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 — Education & internship */}
      <section className="panel right">
        <p className="eyebrow">03 — Journey</p>
        <h2>Learning by building</h2>
        <div className="cards">
          <div className="card static col">
            <span className="tag">Education · {education.years}</span>
            <h3>{education.degree}</h3>
            <p>
              {education.school} · {education.score}
            </p>
          </div>
          <div className="card static col">
            <span className="tag">
              Internship · {internship.org} · {internship.period}
            </span>
            <h3>{internship.title}</h3>
            <ul>
              {internship.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5 — Projects */}
      <section className="panel left">
        <p className="eyebrow">04 — Selected work</p>
        <h2>Things I've built</h2>
        <div className="cards">
          {projects.map((p) => (
            <a className="card col" key={p.title} href={p.href} target="_blank" rel="noreferrer">
              <span className="tag">{p.tag}</span>
              <h3>{p.title} ↗</h3>
              <p>{p.text}</p>
            </a>
          ))}
          <div className="card static soon">More projects coming soon…</div>
        </div>
      </section>

      {/* 6 — Skills */}
      <section className="panel right">
        <p className="eyebrow">05 — Toolkit</p>
        <h2>What I work with</h2>
        <div className="chips">
          {skills.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* 7 — Contact */}
      <section className="panel left">
        <p className="eyebrow">06 — Contact</p>
        <h2>Let's build something together</h2>
        <a className="cta" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p className="meta">
          {profile.phone} · {profile.location}
        </p>
        <div className="socials">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
