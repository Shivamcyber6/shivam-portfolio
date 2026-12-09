import { Suspense } from "react";
import { existsSync } from "node:fs";
import path from "node:path";
import { profile, stack, jobs, projects, publication, recognition, education } from "@/lib/data";
import AskAI from "@/components/AskAI";
import CopyEmail from "@/components/CopyEmail";
import Terminal from "@/components/Terminal";
import CommandPalette, { PaletteButton } from "@/components/CommandPalette";
import GitHubSection, { GitHubSkeleton } from "@/components/GitHubSection";

// The portrait and about pictures live in /public (cropped WebP); until they're added, a styled placeholder shows instead.
const hasImage = (file: string) => existsSync(path.join(process.cwd(), "public", file));
const portrait = hasImage("avatar.webp") ? "/avatar.webp" : null;
const aboutPic = hasImage("about.webp") ? "/about.webp" : null;

const [first, ...rest] = profile.name.split(" ");
const last = rest.join(" ");

// One colour pair per project banner.
const art: Record<string, [string, string]> = {
  "proj-portfolio": ["#1e2a78", "#4f5bea"],
  "proj-aurastream": ["#0f3460", "#1f7a9c"],
  "proj-clearfeed": ["#143d32", "#2a8a6a"],
  "proj-tempo": ["#3a1f5c", "#7a4fb8"],
};

function Spark({ size = 22, style }: { size?: number; style: React.CSSProperties }) {
  return (
    <span className="spark" style={style} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" /></svg>
    </span>
  );
}

function Head({ eyebrow, title, accent, lead }: { eyebrow: string; title: string; accent: string; lead?: string }) {
  return (
    <div className="head-c reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">{title} <span className="pink">{accent}</span></h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <nav className="nav" aria-label="Main">
        <div className="wrap">
          <a className="logo" href="#top" aria-label="Home">
            {portrait ? <img src={portrait} alt="" /> : "S"}
          </a>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#journey">Journey</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#ask">Ask AI</a></li>
            <li><a href="#research">Research</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="right">
            <PaletteButton />
            <a className="btn ghost sm lets" href="#contact">Let&apos;s Talk</a>
          </div>
        </div>
      </nav>
      <CommandPalette />

      <main id="top">
        <header className="wrap hero">
          <div>
            <span className="hello">Hello, I&apos;m <span aria-hidden="true">✨</span></span>
            <h1 className="h1">{first} <span className="pink">{last}.</span></h1>
            <p className="role">Full Stack Developer <span className="amp">&amp;</span> GenAI Engineer</p>
            <p className="intro">I build full stack web products in Next.js, React, Node.js and Python, and add AI where it earns its place: RAG, embeddings search and agents.</p>
            <div className="badges">
              <span className="badge" title="Paper peer-reviewed and presented at ICSSCS 2026">✦ Published researcher</span>
              <span className="status live"><span className="dot" />Open to work · {profile.notice} notice</span>
            </div>
            <div className="cta">
              <a className="btn" href="#projects">Explore My Work →</a>
              <a className="btn ghost" href={profile.links.resume} download>Download Resume</a>
              <a className="btn ghost" href="#contact">Let&apos;s Connect</a>
            </div>
            <p className="kbd-hint" style={{ marginTop: 18 }}>Tip: press <span className="kbd">Ctrl</span> <span className="kbd">K</span> to jump anywhere</p>
          </div>
          <div className="portrait">
            {portrait ? <img src={portrait} alt={`Illustrated portrait of ${profile.name}`} /> : <div className="ph" aria-hidden="true">SS</div>}
            <Spark size={30} style={{ top: "6%", left: "4%" }} />
            <Spark size={18} style={{ top: "28%", right: "2%", animationDelay: "-1s" }} />
            <Spark size={14} style={{ bottom: "26%", left: "0%", animationDelay: "-2s" }} />
            <Spark size={20} style={{ bottom: "4%", right: "6%", animationDelay: "-.5s" }} />
          </div>
        </header>

        <section className="section alt" id="about" aria-labelledby="about-h">
          <div className="wrap about">
            <div className="about-img reveal">
              {aboutPic ? <img src={aboutPic} alt={`${profile.name} working on a laptop`} /> : (
                <div className="ph" aria-hidden="true">
                  <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M1 20h22M8 9l-2 2 2 2M16 9l2 2-2 2M13 8l-2 6" /></svg>
                </div>
              )}
            </div>
            <div className="reveal">
              <p className="eyebrow">A little about me</p>
              <h2 className="h2" id="about-h">About <span className="pink">Me</span></h2>
              {profile.intro.map((t) => <p key={t}>{t}</p>)}
              <p>I&apos;m based in {profile.location} and open to roles {profile.openTo.startsWith("Remote") ? "remote or in " + profile.openTo.replace(/^Remote,\s*/, "") : "in " + profile.openTo}.</p>
              <div className="pills">
                <div className="pill"><b>Full Stack</b>Web products</div>
                <div className="pill"><b>GenAI</b>RAG &amp; agents</div>
                <div className="pill"><b>Research</b>Published 2026</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-h">
          <div className="wrap">
            <div className="head-c reveal">
              <p className="eyebrow">What I work with</p>
              <h2 className="h2" id="skills-h">My <span className="pink">Skills</span></h2>
            </div>
            <div className="skills">
              {stack.map((s, i) => (
                <div className="panel skill reveal" key={s.name}>
                  <h3><span>{String(i + 1).padStart(2, "0")}</span>{s.name}</h3>
                  <div className="tags">{s.items.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="journey" aria-labelledby="journey-h">
          <div className="wrap">
            <div className="head-c reveal">
              <p className="eyebrow">My professional journey</p>
              <h2 className="h2" id="journey-h">Experience &amp; <span className="pink">Growth</span></h2>
            </div>
            <div className="timeline">
              {jobs.map((j) => (
                <article className="panel step reveal" id={j.id} key={j.id}>
                  <span className="when">{j.from} – {j.to} · {j.duration}</span>
                  <h3>{j.title} · {j.company}</h3>
                  <p className="sub">{j.where}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="tags">{j.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-h">
          <div className="wrap">
            <div className="head-c reveal">
              <p className="eyebrow">Things I&apos;ve built</p>
              <h2 className="h2" id="projects-h">My <span className="pink">Projects</span></h2>
            </div>
            <div className="projects">
              {projects.map((p) => {
                const [a, b] = art[p.id] ?? ["#1e2a78", "#4f5bea"];
                return (
                  <article className="panel proj reveal" id={p.id} key={p.id}>
                    <div className="art" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
                      <i aria-hidden="true" style={{ width: 160, height: 160, right: -30, top: -50, background: b }} />
                      <i aria-hidden="true" style={{ width: 90, height: 90, right: 110, bottom: -40, background: a }} />
                      <h3>{p.name}</h3>
                    </div>
                    <div className="body">
                      <div className="row" style={{ marginBottom: 10 }}><span className="kind">{p.tags.slice(0, 3).join(" · ")}</span><span className="when">{p.year}</span></div>
                      <p>{p.summary}</p>
                      <div className="metrics">
                        {p.metrics.map((m) => <div className="metric" key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}
                      </div>
                      <div className="foot">
                        <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                        <div className="links">
                          {p.live && <a className="btn sm" href={p.live} target="_blank" rel="noreferrer">View Live ↗</a>}
                          {p.code && <a className="btn ghost sm" href={p.code} target="_blank" rel="noreferrer">Code</a>}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section alt" id="ask" aria-labelledby="ask-h">
          <div className="wrap">
            <div className="head-c reveal">
              <p className="eyebrow">Talk to my resume</p>
              <h2 className="h2" id="ask-h">Ask My <span className="pink">AI Assistant</span></h2>
              <p className="lead">It finds the facts in my resume that match your question and answers from them, with links to the source. Built with retrieval and the Gemini API.</p>
            </div>
            <AskAI />
          </div>
        </section>

        <section className="section" id="research" aria-labelledby="research-h">
          <div className="wrap">
            <div className="head-c reveal">
              <p className="eyebrow">Beyond the code</p>
              <h2 className="h2" id="research-h">Research &amp; <span className="pink">Recognition</span></h2>
            </div>
            <div className="research">
              <div className="panel pub reveal">
                <span className="tagline">✓ Accepted · peer-reviewed · presented</span>
                <q>{publication.title}</q>
                <p>{publication.authors}</p>
                <p>{publication.venue} · {publication.date}</p>
              </div>
              <div className="panel reveal">
                <ul className="list">
                  <li><h3>Education</h3></li>
                  <li><span><b style={{ color: "#fff", fontWeight: 600 }}>{education.degree}</b><br />{education.school} · {education.detail}</span><span className="when">{education.years}</span></li>
                  <li><h3>Certifications &amp; achievements</h3></li>
                  {recognition.map((r) => <li key={r.text}><span>{r.text}</span><span className="when">{r.year}</span></li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="github" aria-labelledby="github-h">
          <div className="wrap">
            <div className="head-c reveal">
              <p className="eyebrow">Live from GitHub</p>
              <h2 className="h2" id="github-h">GitHub <span className="pink">Activity</span></h2>
            </div>
            <Suspense fallback={<GitHubSkeleton />}>
              <GitHubSection />
            </Suspense>
          </div>
        </section>

        <section className="section" id="terminal" aria-labelledby="terminal-h">
          <div className="wrap">
            <div className="head-c reveal">
              <p className="eyebrow">For the curious</p>
              <h2 className="h2" id="terminal-h">Try the <span className="pink">Terminal</span></h2>
              <p className="lead">Type <span className="mono">help</span>, or ask it something in plain English and the AI assistant answers.</p>
            </div>
            <Terminal />
          </div>
        </section>

        <section className="section alt" id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <div className="panel contact reveal">
              <p className="eyebrow">Let&apos;s connect</p>
              <h2 className="h2" id="contact-h">Get In <span className="pink">Touch</span></h2>
              <p className="lead">Hiring for a Full Stack or GenAI role, or have an idea to build? I&apos;d love to hear from you.</p>
              <div className="cta" style={{ marginTop: 0, marginBottom: 30 }}>
                <a className="btn" href={`mailto:${profile.email}`}>Email Me</a>
                <a className="btn ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn ghost" href={profile.links.resume} download>Resume (PDF)</a>
              </div>
              <dl className="card" style={{ margin: 0 }}>
                <div className="r"><dt>Email</dt><dd><span>{profile.email}</span><CopyEmail email={profile.email} /></dd></div>
                <div className="r"><dt>Status</dt><dd><span className="status live"><span className="dot" />Available · {profile.notice} notice</span></dd></div>
                <div className="r"><dt>Currently</dt><dd>{profile.current}</dd></div>
                <div className="r"><dt>Location</dt><dd>{profile.location} · open to {profile.openTo}</dd></div>
                <div className="r"><dt>Elsewhere</dt><dd><a href={profile.links.github}>GitHub</a><a href={profile.links.leetcode}>LeetCode</a></dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <p className="name">{profile.name}</p>
          <p className="role-s">{profile.role}</p>
          <div className="links">
            <a href={profile.links.github}>GitHub</a>
            <a href={profile.links.linkedin}>LinkedIn</a>
            <a href="#contact">Email</a>
            <a href={profile.links.resume} download>Resume</a>
          </div>
          <p style={{ margin: 0 }}>© 2026 {profile.name} · Built with Next.js and the Gemini API, deployed on Vercel.</p>
        </div>
      </footer>
    </>
  );
}
