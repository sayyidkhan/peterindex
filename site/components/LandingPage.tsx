import "./landing.css";

const solutionSteps = [
  {
    number: "01",
    title: "Capture people, fast.",
    copy: "Save the person while the conversation is still fresh. Start with LinkedIn, add where you met, and keep the details that matter.",
    label: "PROFILE CAPTURED",
  },
  {
    number: "02",
    title: "Understand the context.",
    copy: "Turn profiles, notes, promises, and follow-ups into one useful relationship record that AI can work with.",
    label: "CONTEXT ORGANISED",
  },
  {
    number: "03",
    title: "Map what is possible.",
    copy: "See the paths across people, companies, events, and needs—then uncover an introduction or opportunity worth acting on.",
    label: "OPPORTUNITY FOUND",
  },
];

const prompts = [
  "Who can introduce me to B2B SaaS founders?",
  "What did I promise to send Mei?",
  "Who did I meet at the fintech event?",
];

export function LandingPage() {
  return (
    <main className="landing-page">
      <nav className="landing-nav" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Context Canvas home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>Context Canvas</span>
        </a>
        <div className="nav-links">
          <a href="#solution">Solution</a>
          <a href="#how-it-works">How it works</a>
          <a href="#tech-stack">Tech stack</a>
        </div>
        <a className="nav-cta" href="/app">Open demo <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> PRIVATE RELATIONSHIP INTELLIGENCE</p>
          <h1 id="hero-title">Map relationships.<br /><em>Find your path.</em></h1>
          <p className="hero-description">Your network is full of context, trust, and unrealised opportunity. Context Canvas helps you capture it, understand it, and use it when the moment matters.</p>
          <div className="hero-actions">
            <a className="primary-button" href="/app">Explore the relationship map <span aria-hidden="true">→</span></a>
            <a className="text-button" href="#solution">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <p className="private-note">◉ Private by default. You choose what gets shared.</p>
        </div>

        <div className="hero-visual" aria-label="Example relationship map">
          <div className="visual-grid" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="map-line line-a" /><div className="map-line line-b" /><div className="map-line line-c" /><div className="map-line line-d" />
          <div className="map-node node-you"><span>Y</span><b>You</b></div>
          <div className="map-node node-mei"><span>M</span><b>Mei Lin</b><small>Fintech</small></div>
          <div className="map-node node-daniel"><span>D</span><b>Daniel Tan</b><small>B2B SaaS</small></div>
          <div className="map-node node-event"><span>✦</span><b>Fintech Forum</b><small>Shared event</small></div>
          <div className="opportunity-float"><span className="spark">✦</span><div><strong>Potential warm intro</strong><small>Mei → Daniel</small></div><span className="arrow">→</span></div>
          <div className="map-key"><span><i className="key-dot" /> Person</span><span><i className="key-dash" /> Connection</span></div>
        </div>
      </section>

      <section className="problem-section" aria-labelledby="problem-title">
        <p className="section-kicker">THE PROBLEM</p>
        <div className="problem-layout">
          <h2 id="problem-title">Great conversations<br />shouldn&apos;t become<br /><em>forgotten contacts.</em></h2>
          <div className="problem-copy">
            <p>After a meaningful meeting, the context fades. Notes live in different places. Promises get missed. And the people already in your network who could help each other stay invisible.</p>
            <p>Contacts are not a relationship map.</p>
          </div>
        </div>
      </section>

      <section className="solution-section" id="solution" aria-labelledby="solution-title">
        <div className="section-heading"><div><p className="section-kicker">THE SOLUTION</p><h2 id="solution-title">From connection to<br /><em>clear next move.</em></h2></div><p>Three simple jobs, designed around how relationships actually grow.</p></div>
        <div className="solution-grid">
          {solutionSteps.map((step) => <article className="solution-card" key={step.number}>
            <div className="card-top"><span>{step.number}</span><i>↗</i></div>
            <div className="card-graphic" aria-hidden="true"><span /><span /><span /><span /></div>
            <p className="card-label">{step.label}</p>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>)}
        </div>
      </section>

      <section className="how-section" id="how-it-works" aria-labelledby="how-title">
        <div className="how-intro"><p className="section-kicker">HOW IT WORKS</p><h2 id="how-title">Less admin.<br />More <em>momentum.</em></h2></div>
        <ol className="how-list">
          <li><span>01</span><div><h3>Import a profile</h3><p>Paste a LinkedIn profile and add the moment you met.</p></div><b>01 min</b></li>
          <li><span>02</span><div><h3>Capture the conversation</h3><p>Record context, needs, promises, and your next move.</p></div><b>01 min</b></li>
          <li><span>03</span><div><h3>Ask or explore</h3><p>Search your relationship memory or follow the graph to an opportunity.</p></div><b>Anytime</b></li>
        </ol>
      </section>

      <section className="ai-section" aria-labelledby="ai-title">
        <div className="ai-panel">
          <div className="ai-copy"><p className="section-kicker">CONTEXT, ON DEMAND</p><h2 id="ai-title">Ask your network<br />a better question.</h2><p>Every answer is grounded in your people, notes, and verified connection paths—not a black box.</p></div>
          <div className="prompt-window">
            <div className="window-bar"><span /><span /><span /><b>CONTEXT CANVAS AI</b></div>
            <div className="prompt-content"><p className="ai-question">Who can introduce me to B2B SaaS founders in Singapore?</p><div className="ai-answer"><span>✦</span><p><strong>Mei Lin may be your best path.</strong><br />She advises Daniel Tan, founder at Fieldwork, and you both met at Fintech Forum.</p></div><a href="/app">View the path <span>→</span></a></div>
          </div>
        </div>
        <div className="prompt-chips" aria-label="Example questions">{prompts.map((prompt) => <span key={prompt}>“{prompt}”</span>)}</div>
      </section>

      <section className="tech-section" id="tech-stack" aria-labelledby="tech-title">
        <div><p className="section-kicker">BUILT FOR THE HACKATHON</p><h2 id="tech-title">Lean stack.<br /><em>Real interaction.</em></h2></div>
        <div className="stack-list"><span>ChatGPT Sites</span><span>React + TypeScript</span><span>Sites D1 database</span><span>Structured relationship data</span><span>Simple AI query logic</span><span>Relationship graph</span></div>
      </section>

      <section className="final-cta"><p className="section-kicker">YOUR NETWORK, MADE USEFUL</p><h2>Stop collecting contacts.<br /><em>Start seeing connections.</em></h2><a className="primary-button light-button" href="/app">Open Context Canvas <span aria-hidden="true">→</span></a></section>

      <footer className="landing-footer"><a className="brand" href="/"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span>Context Canvas</span></a><p>Map relationships. Find your path.</p><p>Hackathon MVP · 2026</p></footer>
    </main>
  );
}
