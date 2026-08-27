import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Consulting",
    description:
      "Strategy, operations and growth. We come in, find what’s stalling you, and fix it—then stay until the numbers move.",
  },
  {
    number: "02",
    title: "Marketing",
    description:
      "Brand, campaigns and content that get noticed. Work built to be talked about, measured by what it brings back.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "End-to-end software development—web, mobile and web3. From first spec through smart contracts to launch and beyond, one team owns the whole build.",
  },
];

const facts = [
  {
    value: "3-in-1",
    label: "Strategy, creative & build under one roof",
  },
  {
    value: "Senior only",
    label: "You work with the people who do the work",
  },
  {
    value: "By referral",
    label: "Most clients arrive word of mouth",
  },
];

function SectionHeading({
  number,
  children,
}: Readonly<{ number: string; children: React.ReactNode }>) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <h2>{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="hero" id="top">
        <nav className="navigation" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="MMK home">
            +MMK
          </a>

          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <span className="dot-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </nav>

        <div className="hero-grid">
          <div className="hero-brand">
            <div>
              <h1>
                mmk.<sup>®</sup>
              </h1>
              <p className="hero-tagline">Strategy &amp; Solutions</p>
            </div>
            <p className="hero-kanji" lang="zh" aria-label="Think. Solve.">
              思 考 解 決
            </p>
            <span className="progress-dots" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="hero-visual">
            <p className="hero-kicker">
              Consulting · Marketing · Development
              <br />
              Full-service, end to end
            </p>
            <div className="gradient-panel" aria-hidden="true" />
            <Image
              className="hero-image"
              src="/images/mmk-hero.png"
              alt="A suited creative with a bright idea represented by a glowing lightbulb"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 70vw, 58vw"
            />
            <a className="image-link" href="#services" aria-label="Explore our services">
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <aside className="hero-rail" aria-label="Ideas, strategy, innovation, impact">
            <strong>001</strong>
            <span>Ideas · Strategy · Innovation · Impact</span>
          </aside>
        </div>

        <div className="hero-footer">
          <a className="scroll-cue" href="#services" aria-label="Scroll to services">
            ↓
          </a>
          <a className="underlined-link" href="#contact">
            Get in touch
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="content-section services" id="services">
          <div className="section-topline">
            <SectionHeading number="002">What we do.</SectionHeading>
            <span className="section-note">Full service · End to end</span>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section about" id="about">
          <SectionHeading number="003">About.</SectionHeading>

          <div className="about-grid">
            <p className="about-statement">
              MMK is the team companies call when the stakes are high and the usual
              agencies aren’t cutting it. One house, three disciplines, no hand-offs.
            </p>

            <dl className="fact-list">
              {facts.map((fact) => (
                <div className="fact" key={fact.value}>
                  <dt>{fact.value}</dt>
                  <dd>{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-label">
            <span className="section-number">004</span>
            <span>Contact</span>
          </div>

          <a className="contact-cta" href="mailto:hello@mmksolutions.com">
            Let’s talk. <span aria-hidden="true">→</span>
          </a>

          <footer className="site-footer">
            <a className="wordmark" href="#top" aria-label="Back to top">
              +MMK
            </a>
            <a href="mailto:hello@mmksolutions.com">hello@mmksolutions.com</a>
            <span>© 2026 MMK Solutions</span>
          </footer>
        </section>
      </main>
    </>
  );
}
