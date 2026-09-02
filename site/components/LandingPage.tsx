import "./landing.css";

const valueCards = [
  ["01", "Capture", "Bring in a LinkedIn profile, then save what made the meeting matter."],
  ["02", "Connect", "Keep people, companies, conversations, and commitments in one map."],
  ["03", "Act", "Find warm paths, open loops, and introductions worth making."],
];

export function LandingPage() {
  return (
    <main className="cc-site">
      <nav className="cc-nav" aria-label="Main navigation">
        <a className="cc-logo" href="/" aria-label="PeterIndex home">
          <span className="cc-logo-mark"><i /><i /><i /></span>
          PeterIndex
        </a>
        <div className="cc-nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="/stack">Tech stack</a>
        </div>
        <a className="cc-nav-cta" href="/app">Open demo <span>↗</span></a>
      </nav>

      <section className="cc-hero">
        <div className="cc-hero-copy">
          <p className="cc-kicker"><span /> RELATIONSHIP INTELLIGENCE</p>
          <h1>Peter got laid off.<br /><em>His network did not.</em></h1>
          <p className="cc-lede">PeterIndex is networking intelligence that helps you remember people, understand context, and discover opportunities.</p>
          <div className="cc-hero-actions">
            <a className="cc-button cc-button-dark" href="/app">Help Peter find a path <b>→</b></a>
            <a className="cc-text-link" href="#how-it-works">See the workflow <b>↓</b></a>
          </div>
          <p className="cc-fine-print">Private by default. Built for career comebacks and people people.</p>
        </div>

        <div className="cc-product-preview" aria-label="PeterIndex product preview">
          <div className="cc-preview-top"><span className="cc-preview-logo">P</span><b>PeterIndex</b><span className="cc-preview-private">● Private</span></div>
          <div className="cc-preview-body">
            <div className="cc-preview-label">PETER&apos;S COMEBACK MAP</div>
            <h2>One warm path.<br />One less awkward coffee.</h2>
            <div className="cc-network-canvas">
              <i className="cc-wire cc-wire-1" /><i className="cc-wire cc-wire-2" /><i className="cc-wire cc-wire-3" />
              <div className="cc-person cc-person-you"><span>P</span><b>Pete</b></div>
              <div className="cc-person cc-person-mei"><span>ML</span><b>Mei</b><small>Investor</small></div>
              <div className="cc-person cc-person-daniel"><span>DK</span><b>Daniel</b><small>Founder</small></div>
              <div className="cc-event-pill">Singapore FinTech Festival</div>
            </div>
            <div className="cc-insight"><span>✦</span><div><small>WARM OPPORTUNITY</small><b>Mei can introduce Pete to Daniel.</b><p>Better than cold-emailing 47 strangers</p></div><i>→</i></div>
          </div>
        </div>
      </section>

      <section className="cc-problem">
        <p className="cc-kicker">PETER&apos;S PROBLEM</p>
        <div><h2>He remembered names.<br /><em>Not why they mattered.</em></h2><p>When work disappeared, Pete discovered his contacts were not a network. They were a box of business cards with anxiety.</p></div>
      </section>

      <section className="cc-value" id="how-it-works">
        <div className="cc-section-head"><div><p className="cc-kicker">HOW IT WORKS</p><h2>From meeting<br />to <em>momentum.</em></h2></div><p>Three small actions. One clearer network.</p></div>
        <div className="cc-value-grid">
          {valueCards.map(([number, title, copy]) => <article key={number}>
            <span className="cc-card-number">{number}</span><span className="cc-card-orbit" />
            <h3>{title}</h3><p>{copy}</p><b>{title === "Capture" ? "LinkedIn profile + note" : title === "Connect" ? "Relationship graph" : "Explainable opportunity"}</b>
          </article>)}
        </div>
      </section>

      <section className="cc-demo-strip">
        <div><p className="cc-kicker">YOUR FIRST FIVE MINUTES</p><h2>Import a person.<br />Add context.<br /><em>Find a path.</em></h2></div>
        <ol>
          <li><span>1</span><div><b>Start with one person</b><p>Import their LinkedIn profile into your map.</p></div></li>
          <li><span>2</span><div><b>Capture what mattered</b><p>Save the conversation, promise, or next move.</p></div></li>
          <li><span>3</span><div><b>Ask a useful question</b><p>See the people and evidence behind the answer.</p></div></li>
        </ol>
      </section>

      <section className="cc-final">
        <p className="cc-kicker">PETER&apos;S NEXT MOVE</p>
        <h2>Less networking theatre.<br /><em>More real opportunity.</em></h2>
        <a className="cc-button cc-button-light" href="/app">Open PeterIndex <b>→</b></a>
      </section>

      <footer className="cc-footer"><span>PeterIndex</span><span>Remember people. Find opportunities.</span><a href="/stack">Tech stack</a></footer>
    </main>
  );
}
