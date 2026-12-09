import { Suspense } from "react";
import { existsSync } from "node:fs";
import path from "node:path";
import { profile, stack, jobs, projects, publication, recognition, education } from "@/lib/data";
import AskAI from "@/components/AskAI";
import CopyEmail from "@/components/CopyEmail";
import Terminal from "@/components/Terminal";
import CommandPalette, { PaletteButton } from "@/components/CommandPalette";
import GitHubSection, { GitHubSkeleton } from "@/components/GitHubSection";
import { RevealOnScroll, Spotlight, TypedRoles } from "@/components/Fx";

// The portrait and about pictures live in /public (cropped WebP); until they're added, a placeholder shows.
const hasImage = (file: string) => existsSync(path.join(process.cwd(), "public", file));
const portrait = hasImage("avatar.webp") ? "/avatar.webp" : null;
const aboutPic = hasImage("about.webp") ? "/about.webp" : null;

const [first, ...rest] = profile.name.split(" ");
const last = rest.join(" ");

// One colour pair per project window.
const art: Record<string, [string, string]> = {
  "proj-portfolio": ["#2b3bd1", "#7b8cff"],
  "proj-aurastream": ["#0b4f8a", "#27c4e0"],
  "proj-clearfeed": ["#0f5c45", "#38d39f"],
  "proj-tempo": ["#5b2bb5", "#ff7a59"],
};

const stats = [
  { value: "2.8+", label: "years building for the web" },
  { value: "10K+", label: "monthly users on my platform" },
  { value: String(projects.length), label: "projects shipped" },
  { value: "1", label: "peer-reviewed paper" },
];

const orbit = ["Next.js", "LangChain", "AWS", "Python", "RAG", "React"];
const allTech = stack.flatMap((s) => s.items);

function Spark({ size = 22, style }: { size?: number; style: React.CSSProperties }) {
  return (
    <span className="spark" style={style} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" /></svg>
    </span>
  );
}

function SecHead({ id, n, kicker, title, accent, aside }: { id: string; n: string; kicker: string; title: string; accent: string; aside?: React.ReactNode }) {
  return (
    <div className="sec-head reveal">
      <span className="num" aria-hidden="true">{n}</span>
      <div>
        <p className="kicker">{kicker}</p>
        <h2 className="h2" id={id}>{title} <span className="grad">{accent}</span></h2>
      </div>
      {aside && <div className="aside">{aside}</div>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Spotlight />
      <RevealOnScroll />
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
            <a className="btn sm lets" href="#contact">Let&apos;s Talk</a>
          </div>
        </div>
      </nav>
      <CommandPalette />

      <main id="top">
        <header className="hero-band">
          <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
          <div className="wrap hero">
            <div className="hero-text">
              <span className="avail"><span className="dot" />Available for Full Stack &amp; GenAI roles</span>
              <h1 className="h1">{first}<br /><span className="grad">{last}.</span></h1>
              <p className="role">I&apos;m a <TypedRoles roles={["Full Stack Developer", "GenAI Engineer", "Published Researcher"]} /></p>
              <p className="intro">I turn ideas into fast, reliable web products, and add AI that actually helps: RAG, embeddings search and agents. Right now I run a university platform used by 10,000+ people every month.</p>
              <div className="cta">
                <a className="btn lg" href="#projects">See my work <span aria-hidden="true">→</span></a>
                <a className="btn ghost lg" href={profile.links.resume} download>Download resume</a>
              </div>
              <dl className="stats">
                {stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
              </dl>
            </div>

            <div className="portrait">
              <div className="orbit-ring" aria-hidden="true" />
              {portrait ? <img src={portrait} alt={`Illustrated portrait of ${profile.name}`} /> : <div className="ph" aria-hidden="true">SS</div>}
              {orbit.map((t, i) => <span key={t} className={`chip-o o${i}`} aria-hidden="true">{t}</span>)}
              <Spark size={26} style={{ top: "4%", left: "10%" }} />
              <Spark size={16} style={{ top: "40%", right: "0%", animationDelay: "-1s" }} />
              <Spark size={14} style={{ bottom: "24%", left: "2%", animationDelay: "-2s" }} />
            </div>
          </div>
        </header>

        <div className="marquee" aria-label="Technologies I use">
          <div className="track">
            {[...allTech, ...allTech].map((t, i) => <span key={i} aria-hidden={i >= allTech.length}>{t}<b aria-hidden="true">✦</b></span>)}
          </div>
        </div>

        <section className="section" id="about" aria-labelledby="about-h">
          <div className="wrap about">
            <div className="about-img reveal left">
              <div className="halo" aria-hidden="true" />
              {aboutPic ? <img src={aboutPic} alt={`${profile.name} working on a laptop`} /> : <div className="ph" aria-hidden="true">💻</div>}
              <div className="float-card fc1"><b>99.9%</b><span>uptime on AWS</span></div>
              <div className="float-card fc2"><b>-45%</b><span>TTFB with SSR</span></div>
            </div>
            <div>
              <SecHead id="about-h" n="01" kicker="About me" title="Code, AI and" accent="craft." />
              <div className="reveal right" style={{ ["--d" as string]: "120ms" }}>
                {profile.intro.map((t) => <p className="body" key={t}>{t}</p>)}
                <p className="body">Based in {profile.location}. Open to remote roles, or on-site in {profile.openTo.replace(/^Remote,\s*/, "")}.</p>
                <div className="pills">
                  <div className="pill spot"><b>Full Stack</b>Next.js · Node · Python</div>
                  <div className="pill spot"><b>GenAI</b>RAG · agents · MCP</div>
                  <div className="pill spot"><b>Research</b>NLP paper, 2026</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="skills" aria-labelledby="skills-h">
          <div className="wrap">
            <SecHead id="skills-h" n="02" kicker="What I work with" title="My" accent="toolkit." />
            <div className="bento">
              {stack.map((s, i) => (
                <div style={{ ["--d" as string]: `${i * 90}ms` }} className={`panel tile spot reveal zoom ${s.name === "GenAI" ? "big" : ""} ${s.name === "Cloud & tools" ? "wide" : ""}`} key={s.name}>
                  <h3>{s.name}</h3>
                  {s.name === "GenAI" && <p className="tile-lead">Where most of my recent work lives: retrieval, embeddings, agents and tool use, shipped in production.</p>}
                  <div className="tags">{s.items.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="journey" aria-labelledby="journey-h">
          <div className="wrap">
            <SecHead id="journey-h" n="03" kicker="Where I've worked" title="Experience &" accent="growth." />
            <div className="timeline">
              {jobs.map((j, i) => (
                <article style={{ ["--d" as string]: `${i * 120}ms` }} className="panel step spot reveal right" id={j.id} key={j.id}>
                  <div className="row">
                    <h3>{j.title} <span className="at">@ {j.company}</span></h3>
                    <span className="when">{j.from} – {j.to}</span>
                  </div>
                  <p className="sub">{j.where} · {j.duration}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="tags">{j.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="projects" aria-labelledby="projects-h">
          <div className="wrap">
            <SecHead id="projects-h" n="04" kicker="Things I've built" title="Selected" accent="projects." />
            <div className="projects">
              {projects.map((p, i) => {
                const [a, b] = art[p.id] ?? ["#2b3bd1", "#7b8cff"];
                const host = p.live ? new URL(p.live).host.replace(/^www\./, "") : "github.com/Shivamcyber6";
                return (
                  <article className={`proj ${i % 2 ? "flip" : ""}`} id={p.id} key={p.id}>
                    <div className={`window spot reveal ${i % 2 ? "right" : "left"}`} style={{ ["--a" as string]: a, ["--b" as string]: b }}>
                      <div className="chrome" aria-hidden="true"><i /><i /><i /><span>{host}</span></div>
                      <div className="screen">
                        <span className="pname">{p.name}</span>
                        <span className="ptags" aria-hidden="true">{p.tags.slice(0, 3).join("  ·  ")}</span>
                      </div>
                    </div>
                    <div className={`pbody reveal ${i % 2 ? "left" : "right"}`} style={{ ["--d" as string]: "150ms" }}>
                      <span className="when">{String(i + 1).padStart(2, "0")} · {p.year}</span>
                      <h3>{p.name}</h3>
                      <p>{p.summary}</p>
                      <div className="metrics">
                        {p.metrics.map((m) => <div className="metric" key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}
                      </div>
                      <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                      <div className="links">
                        {p.live && <a className="btn sm" href={p.live} target="_blank" rel="noreferrer">View live ↗</a>}
                        {p.code && <a className="btn ghost sm" href={p.code} target="_blank" rel="noreferrer">Code</a>}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="ask" aria-labelledby="ask-h">
          <div className="wrap">
            <SecHead id="ask-h" n="05" kicker="Talk to my resume" title="Ask my" accent="AI assistant." aside={<p>It finds the facts in my resume that match your question and answers from them, with links to the source. Built with retrieval and the Gemini API.</p>} />
            <div className="reveal"><AskAI /></div>
          </div>
        </section>

        <section className="section alt" id="research" aria-labelledby="research-h">
          <div className="wrap">
            <SecHead id="research-h" n="06" kicker="Beyond the code" title="Research &" accent="recognition." />
            <div className="research">
              <div className="panel pub spot reveal left">
                <span className="tagline">✓ Accepted · peer-reviewed · presented</span>
                <q>{publication.title}</q>
                <p>{publication.authors}</p>
                <p>{publication.venue} · {publication.date}</p>
              </div>
              <div className="panel reveal right" style={{ ["--d" as string]: "120ms" }}>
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

        <section className="section" id="github" aria-labelledby="github-h">
          <div className="wrap">
            <SecHead id="github-h" n="07" kicker="Live from GitHub" title="Open source" accent="activity." />
            <div className="reveal">
              <Suspense fallback={<GitHubSkeleton />}>
                <GitHubSection />
              </Suspense>
            </div>
          </div>
        </section>

        <section className="section alt" id="terminal" aria-labelledby="terminal-h">
          <div className="wrap">
            <SecHead id="terminal-h" n="08" kicker="For the curious" title="Try the" accent="terminal." aside={<p>Type <span className="mono">help</span>, or ask it something in plain English and the AI assistant answers.</p>} />
            <div className="reveal zoom"><Terminal /></div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <div className="panel contact spot reveal zoom">
              <div className="aurora soft" aria-hidden="true"><i /><i /></div>
              <p className="kicker">Let&apos;s connect</p>
              <h2 className="h2 big" id="contact-h">Let&apos;s build something <span className="grad">great.</span></h2>
              <p className="lead">Hiring for a Full Stack or GenAI role, or have an idea to build? I reply within a day.</p>
              <div className="cta center">
                <a className="btn lg" href={`mailto:${profile.email}`}>Email me</a>
                <a className="btn ghost lg" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn ghost lg" href={profile.links.resume} download>Resume (PDF)</a>
              </div>
              <dl className="card">
                <div className="r"><dt>Email</dt><dd><span>{profile.email}</span><CopyEmail email={profile.email} /></dd></div>
                <div className="r"><dt>Status</dt><dd><span className="status live"><span className="dot" />Available · {profile.notice} notice</span></dd></div>
                <div className="r"><dt>Currently</dt><dd>{profile.current}</dd></div>
                <div className="r"><dt>Location</dt><dd>{profile.location} · open to {profile.openTo}</dd></div>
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
            <a href={profile.links.leetcode}>LeetCode</a>
            <a href="#contact">Email</a>
            <a href={profile.links.resume} download>Resume</a>
          </div>
          <p style={{ margin: 0 }}>© 2026 {profile.name} · Press <span className="kbd">Ctrl</span> <span className="kbd">K</span> to jump anywhere</p>
        </div>
      </footer>
    </>
  );
}
