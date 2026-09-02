import "./landing.css";
import "./landing-nav.css";

const moves = [
  ["01", "Capture the human", "Scan their profile, then save the useful bit before it disappears."],
  ["02", "Keep the context", "Link the person to the room, conversation, company, and promise."],
  ["03", "Ask the network", "Turn a vague career question into a warm path with evidence."],
  ["04", "Make the next move", "Reconnect with a reason, not a ‘just checking in’ message."],
];

export function LandingPage() {
  return (
    <main className="pi-site">
      <nav className="pi-nav" aria-label="Main navigation">
        <a className="pi-logo" href="/" aria-label="PeterIndex home"><span>PI</span> PeterIndex</a>
        <div className="pi-nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="/stack">Tech stack</a>
        </div>
        <a className="pi-demo-link" href="/app">Try the demo <b>↗</b></a>
      </nav>

      <section className="pi-hero">
        <div className="pi-hero-copy">
          <p className="pi-eyebrow">RELATIONSHIP INTELLIGENCE / 001</p>
          <h1>Pete got laid off.<br /><em>His network had the answer.</em></h1>
          <p>PeterIndex remembers the people, context, and loose threads that become your next opportunity.</p>
          <a className="pi-primary" href="/app">Start Pete&apos;s comeback <b>→</b></a>
        </div>
        <div className="pi-hero-visual">
          <img src="/pete-hero.png" alt="Pete holding a phone with his relationship map" width="1024" height="1536" fetchPriority="high" />
          <div className="pi-sticky pi-sticky-top"><small>STATUS</small><b>Looking for a way in.</b></div>
          <div className="pi-sticky pi-sticky-bottom"><small>THE CLUE</small><b>Mei knows Daniel.<br />Daniel is hiring.</b><span>Warm path found →</span></div>
        </div>
        <div className="pi-hero-foot"><span>PRIVATE BY DEFAULT</span><span>NO COLD-SHOWING-OFF</span><span>HUMANS &gt; CONTACTS</span></div>
      </section>

      <section className="pi-intro">
        <p className="pi-eyebrow">THE PROBLEM WITH NETWORKING</p>
        <h2>Your contacts are not<br />your <em>context.</em></h2>
        <p>Most people remember a name and lose everything useful around it. PeterIndex gives every connection a memory—and a reason to reconnect.</p>
      </section>

      <section className="pi-moves" id="how-it-works">
        <div className="pi-moves-heading"><p className="pi-eyebrow">THE FOUR MOVES</p><h2>Remember more.<br /><em>Force less.</em></h2></div>
        <div className="pi-move-list">
          {moves.map(([number, title, copy]) => <article key={number}>
            <span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><b>↗</b>
          </article>)}
        </div>
      </section>

      <section className="pi-room">
        <div className="pi-room-note"><p className="pi-eyebrow">IN A ROOM?</p><b>Signal first.<br />Sort it later.</b></div>
        <div><p className="pi-eyebrow">THE ORGANISE MODE</p><h2>Meet people<br />while they&apos;re <em>still here.</em></h2><p>Open a temporary room beacon. People nearby can connect, exchange context, and leave with a useful next step.</p><a href="/app">Open the room demo <b>→</b></a></div>
      </section>

      <section className="pi-final">
        <p className="pi-eyebrow">PETER&apos;S NEXT MOVE</p>
        <h2>Don&apos;t just grow<br />a network.<br /><em>Use it.</em></h2>
        <a className="pi-primary pi-primary-light" href="/app">Open PeterIndex <b>→</b></a>
      </section>

      <footer className="pi-footer"><a className="pi-logo" href="/"><span>PI</span> PeterIndex</a><p>Remember people. Find opportunities.</p><a href="/stack">Built for the hackathon ↗</a></footer>
    </main>
  );
}
