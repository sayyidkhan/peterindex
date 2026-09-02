import "@/components/landing.css";
import "@/components/stack.css";

const layers = [
  ["Experience", "ChatGPT Sites, React, TypeScript, responsive CSS"],
  ["Data", "Sites D1 for contacts, conversations, relationships, and opportunities"],
  ["Intelligence", "Structured relationship data and source-backed query logic"],
  ["Scope", "No auth, embeddings, external LinkedIn API, or autonomous outreach"],
];

export default function StackPage() {
  return (
    <main className="cc-site cc-stack-page">
      <nav className="cc-nav" aria-label="Main navigation">
        <a className="cc-logo" href="/"><span className="cc-logo-mark"><i /><i /><i /></span>Context Canvas</a>
        <a className="cc-nav-cta" href="/app">Open demo <span>↗</span></a>
      </nav>
      <section className="cc-stack-hero"><p className="cc-kicker">HACKATHON TECH STACK</p><h1>Lean where it counts.<br /><em>Real where it matters.</em></h1><p>Context Canvas uses platform-native persistence for relationship data and keeps every other layer intentionally small.</p></section>
      <section className="cc-stack-grid">{layers.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{copy}</p></article>)}</section>
      <section className="cc-stack-cta"><h2>See it in action.</h2><a className="cc-button cc-button-dark" href="/app">Open relationship map <b>→</b></a></section>
    </main>
  );
}
