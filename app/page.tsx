import { ArrowUpRight } from "lucide-react";
import Nav from "@/components/Nav";
import PageMotion from "@/components/PageMotion";
import PanelVideo from "@/components/PanelVideo";
import Lens from "@/components/Lens";
import Disclosure from "@/components/Disclosure";
import {
  panels,
  indexProjects,
  statement,
  aboutParagraph,
  contactLead,
  stacks,
  fieldLog,
  socials,
  figures,
  email,
} from "@/lib/projects";
import { getActivity, type Activity } from "@/lib/github";

export const revalidate = 3600;

const ACCENT_WORDS = new Set(["design", "build", "ship", "handoff", "running"]);

function Graphic({ kind, className }: { kind: "burst" | "eye" | "orbit"; className: string }) {
  if (kind === "burst") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
        <path d="M50 0 L58 34 L84 12 L66 40 L100 50 L66 60 L84 88 L58 66 L50 100 L42 66 L16 88 L34 60 L0 50 L34 40 L16 12 L42 34Z" />
      </svg>
    );
  }
  if (kind === "eye") {
    return (
      <svg className={className} viewBox="0 0 260 130" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
        <path d="M12 66 Q130 -12 248 66 Q130 144 12 66Z" />
        <circle cx="130" cy="66" r="30" />
        <circle cx="130" cy="66" r="12" fill="currentColor" stroke="none" />
        <path d="M130 96 L108 124 M130 96 L150 124 M12 66 L-2 44 M248 66 L262 44" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 320 320" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <ellipse cx="160" cy="160" rx="150" ry="72" transform="rotate(-22 160 160)" strokeDasharray="7 13" />
      <ellipse cx="160" cy="160" rx="120" ry="58" transform="rotate(18 160 160)" strokeDasharray="3 12" />
      <circle cx="160" cy="160" r="6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Scribble({ className }: { className: string }) {
  return (
    <svg className={`scribble ${className}`} viewBox="0 0 160 70" fill="none" aria-hidden="true">
      <path
        d="M8 50 C40 8, 118 6, 150 32 C160 44, 122 62, 60 58 C20 56, 5 44, 12 28"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Self-contained SVG: the raster is embedded, so it never breaks or
    depends on a separate file request. */
function Photo({
  src,
  label,
  className = "",
}: {
  src: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`photo ${className}`}
      style={{ backgroundImage: `url(${src})` }}
    />
  );
}

export default async function Page() {
  const activity = await getActivity();

  return (
    <>
      <div className="page-curtain" aria-hidden="true" />
      <Nav />
      <PageMotion />
      <main id="main">
        <Hero />
        <Ticker />
        <Statement />
        <Work />
        <Capabilities />
        <Index />
        <About activity={activity} />
        <Numbers activity={activity} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Ticker() {
  const line = "DESIGN ✳ BUILD ✳ SHIP ✳ REPEAT ✳ ";
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        <span>{line.repeat(4)}</span>
        <span>{line.repeat(4)}</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="section hero-section" data-enter>
      <div className="wrap hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <svg className="hero-echo" viewBox="0 0 1000 220" aria-hidden="true">
              <defs>
                <filter id="rough-type">
                  <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
              <text
                x="0"
                y="178"
                filter="url(#rough-type)"
                style={{ fontFamily: "var(--f-cond)", fontSize: 190 }}
                fill="none"
                stroke="rgba(242,236,224,0.34)"
                strokeWidth="2"
              >
                PORTFOLIO
              </text>
            </svg>
            <p className="notice muted">
              10 shipped projects · 4 service areas — Indonesia
            </p>
            <h1 className="display">
              Design it. <span className="circled">Ship</span> it. Keep it running.
            </h1>
            <p className="lead">
              The same person draws the interface, writes the code and keeps it
              running. No handoff, no translation loss.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn">
                Start a project
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#work" className="arrow-link">
                See the work
              </a>
            </div>
            <p className="hand" style={{ color: "#cfd3c6" }}>
              same pair of hands
            </p>
          </div>

          <div className="hero-visual">
            <span className="sticker" style={{ position: "absolute", top: -16, right: 26, zIndex: 2 }}>
              Design + code
            </span>
            <Graphic kind="burst" className="graphic graphic--hero-burst" />
            <div className="portrait">
              <Photo
                src="/portraits/portrait-2709.svg"
                label="Irgi Febryansyah standing on a grassy field under a clear sky"
                className="photo--hero"
              />
            </div>
            <div className="fact-card">
              <strong className="tnum">{figures.shipped.value}</strong>
              shipped projects, one pair of hands
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <span>UI/UX design · Front-end · Mobile · Infrastructure</span>
          <span className="tnum">Available for freelance work</span>
        </div>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="section section--surface">
      <div className="wrap">
        <p className="statement" data-reveal>
          {statement.split(" ").map((word, i) => {
            const clean = word.toLowerCase().replace(/[^a-z]/g, "");
            return (
              <span
                key={`${word}-${i}`}
                className={`word${ACCENT_WORDS.has(clean) ? " is-accent" : ""}`}
              >
                {word}{" "}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="section section--inv work-section">
      <span className="vertical" aria-hidden="true">SELECTED WORK — 2026</span>
      <Graphic kind="eye" className="graphic graphic--eye" />
      <Graphic kind="orbit" className="graphic graphic--orbit" />
      <div className="wrap">
        <div className="section-head" data-reveal style={{ position: "relative" }}>
          <Scribble className="scribble--work" />
          <h2 className="section-title" data-reveal-item>Selected work</h2>
          <p className="lead muted" data-reveal-item>
            Six projects with footage of themselves. Only the panel nearest the
            middle of the screen plays.
          </p>
        </div>

        <div className="work-grid" data-reveal>
          {panels.map((p) => (
            <a
              key={p.slug}
              href={p.url ?? "#work"}
              className="work-card"
              target={p.url ? "_blank" : undefined}
              rel={p.url ? "noreferrer" : undefined}
              aria-label={p.url ? `${p.title} (opens in a new tab)` : p.title}
            >
              <div className="work-card__media">
                <PanelVideo src={p.video} poster={p.poster} alt={p.alt} />
              </div>
              <div className="work-card__body">
                <span className="work-card__title">
                  {p.title}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
                <span className="work-card__meta">{p.kicker}</span>
                <span className="work-card__meta tnum">
                  {p.year} · {p.role}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 className="section-title">What I do</h2>
          <p className="lead muted">
            Two halves of the same job — decided in Figma, written in code.
          </p>
        </div>
        <Lens />
      </div>
    </section>
  );
}

function Index() {
  return (
    <section className="section section--pink">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 className="section-title">Also built</h2>
        </div>
        {indexProjects.map((p) => (
          <Disclosure
            key={p.slug}
            summary={
              <>
                <span className="disclosure__title">{p.title}</span>
                <span className="disclosure__meta">{p.meta}</span>
              </>
            }
          >
            <div className="disclosure__body">
              <p>{p.subtitle}</p>
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="arrow-link"
                  aria-label={`${p.title} (opens in a new tab)`}
                >
                  View project
                </a>
              )}
            </div>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}

function About({ activity }: { activity: Activity | null }) {
  return (
    <section id="about" className="section">
      <div className="wrap" style={{ position: "relative" }}>
        <Graphic kind="burst" className="graphic graphic--about-burst" />
        <div className="section-head" data-reveal>
          <h2 className="section-title">One person, both halves</h2>
        </div>
        <div className="contact-grid contact-grid--with-photo" data-reveal>
          <p className="lead measure">{aboutParagraph}</p>
          {activity && <CommitWall activity={activity} />}
          <Photo
            src="/portraits/portrait-2707.svg"
            label="Irgi Febryansyah in profile on an open field"
            className="photo--profile"
          />
        </div>
        <div className="tiles" style={{ marginTop: "clamp(48px, 6vw, 88px)" }} data-reveal>
          <div>
            <h3 className="head">Designing</h3>
            <p className="muted measure" style={{ marginTop: 12 }}>
              {stacks.design.join(", ")}.
            </p>
          </div>
          <div>
            <h3 className="head">Shipping</h3>
            <p className="muted measure" style={{ marginTop: 12 }}>
              {stacks.infra.join(", ")}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const activityLevels = ["bg-surface", "opacity-30", "opacity-55", "opacity-78", "opacity-100"];

function CommitWall({ activity }: { activity: Activity }) {
  return (
    <figure>
      <figcaption className="notice muted" style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <span>GitHub activity</span>
        <span className="tnum">{activity.total} commits</span>
      </figcaption>
      <div
        role="img"
        aria-label={`${activity.total} commits across the last ${activity.weeks.length} weeks.`}
        className="commit-wall"
        style={{ marginTop: 16 }}
      >
        {activity.weeks.map((week, wi) => (
          <div key={wi} className="commit-week">
            {week.map((day, di) => (
              <span
                key={di}
                className={`commit-day ${day ? `bg-accent ${activityLevels[day.level]}` : "bg-transparent"}`}
                title={day ? `${day.count} on ${day.date}` : undefined}
              />
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}

function Numbers({ activity }: { activity: Activity | null }) {
  return (
    <section className="section section--sky">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 className="section-title">What it adds up to</h2>
        </div>
        <div className="tiles" data-reveal>
          <div className="tile tile--accent">
            <span className="tile__figure tnum">
              {activity ? activity.total : figures.shipped.value}
            </span>
            <span className="tile__note">
              {activity
                ? `Commits over the last ${activity.weeks.length} weeks, from the public GitHub calendar.`
                : `${figures.shipped.label}. ${figures.shipped.note}`}
            </span>
          </div>
          <div className="tile">
            <span className="tile__figure tnum">{figures.shipped.value}</span>
            <span className="tile__note">
              {figures.shipped.label}. Projects with footage, plus work in the index.
            </span>
          </div>
          <div className="tile tile--inv">
            <span className="tile__figure tnum">{figures.areas.value}</span>
            <span className="tile__note">
              {figures.areas.label}. All shipped by the same person.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 className="section-title">Experience</h2>
          <p className="notice muted tnum">{fieldLog.period}</p>
        </div>
        <div className="contact-grid" data-reveal>
          <div>
            <h3 className="head">{fieldLog.title}</h3>
            <p className="lead muted" style={{ marginTop: 10 }}>
              {fieldLog.role}
            </p>
            <ul className="measure" style={{ marginTop: 36, display: "grid", gap: 10 }}>
              {fieldLog.items.map((item) => (
                <li key={item} className="notice">
                  <span className="accent" aria-hidden="true">— </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Photo
            src="/portraits/portrait-2948.svg"
            label="Irgi Febryansyah crouching beside a blue bus"
            className="photo--square"
          />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal style={{ position: "relative" }}>
          <Scribble className="scribble--contact" />
          <h2 className="section-title">Available</h2>
          <p className="lead muted">{contactLead}</p>
          <span className="sticker sticker--orange">Freelance — 2026</span>
          <p className="hand muted" style={{ gridColumn: "1 / -1" }}>
            replies within a business day
          </p>
        </div>
        <div className="contact-grid contact-grid--with-photo" data-reveal>
          <a href={`mailto:${email}`} className="row-link">
            <span className="row-link__long">{email}</span>
            <span className="row-link__tag">Write to Irgi</span>
          </a>
          <div>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="row-link"
                aria-label={`${s.label}, ${s.handle} (opens in a new tab)`}
              >
                <span>{s.label}</span>
                <span className="row-link__tag">{s.handle}</span>
              </a>
            ))}
          </div>
          <Photo
            src="/portraits/portrait-2676.svg"
            label="Irgi Febryansyah on a beach at sunset"
            className="photo--tall"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="section--inv footer">
      <div className="wrap footer__inner" data-reveal>
        <span>Design &amp; engineering, from Indonesia</span>
        <span className="tnum">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
