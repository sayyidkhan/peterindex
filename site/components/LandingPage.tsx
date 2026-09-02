import "./landing.css";

const steps = [
  ["01", "Capture", "Scan a profile or add a quick note while the conversation is still fresh."],
  ["02", "Connect", "Keep people, promises, companies, and shared context together."],
  ["03", "Organise", "Join a room, meet the people there, and turn a moment into a real connection."],
  ["04", "Discover", "Ask your network where a warm introduction or next opportunity could be."],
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
          <p className="cc-lede">PeterIndex helps you remember people, keep the context, and uncover the next warm opportunity.</p>
          <div className="cc-hero-actions">
            <a className="cc-button cc-button-dark" href="/app">Help Peter find a path <b>→</b></a>
            <a className="cc-text-link" href="#how-it-works">How it works <b>↓</b></a>
          </div>
          <p className="cc-fine-print">Private by default. Made for career comebacks and people people.</p>
        </div>

        <aside className="cc-pete-visual" aria-label="Pete rebuilding his network">
          <img src="/pete-hero.png" alt="Pete holding a phone with his relationship map" width="1024" height="1536" fetchPriority="high" />
          <div className="cc-pete-caption"><span>MEET PETE</span><b>One remembered conversation can change his next move.</b></div>
        </aside>
      </section>

      <section className="cc-workflow" id="how-it-works">
        <div className="cc-section-intro">
          <p className="cc-kicker">THE WORKFLOW</p>
          <h2>Turn a meeting into<br /><em>momentum.</em></h2>
          <p>Everything you need to reconnect with intent—not just collect contacts.</p>
        </div>
        <div className="cc-step-list">
          {steps.map(([number, title, copy]) => (
            <article className="cc-step" key={number}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
              <b aria-hidden="true">↗</b>
            </article>
          ))}
        </div>
      </section>

      <section className="cc-story">
        <div>
          <p className="cc-kicker">PETER&apos;S FIRST FIVE MINUTES</p>
          <h2>One person.<br />One useful note.<br /><em>One warm path.</em></h2>
        </div>
        <ol>
          <li><span>1</span><div><b>Start with a person</b><p>Scan their profile or add them in seconds.</p></div></li>
          <li><span>2</span><div><b>Save what mattered</b><p>Capture the conversation and the next move.</p></div></li>
          <li><span>3</span><div><b>Ask for the path</b><p>See who can help, and why the introduction makes sense.</p></div></li>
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
