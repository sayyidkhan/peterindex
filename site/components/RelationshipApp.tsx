"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import "./relationship-app.css";
import "./onboarding.css";
import "./mcp-setup.css";

type Contact = {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  color: string;
  tags: string[];
  notes: string[];
  lastTouch: string;
  relation: string;
};

const seedContacts: Contact[] = [
  {
    id: "you", name: "Pete", initials: "P", role: "Career comeback", company: "Independent", color: "#f6bd60",
    tags: ["fresh start", "SaaS", "Singapore"], notes: ["Pete is rebuilding his career one remembered relationship at a time."], lastTouch: "Today", relation: "centre",
  },
  {
    id: "mei", name: "Mei Lin", initials: "ML", role: "Venture Partner", company: "Citrine Ventures", color: "#f58e7d",
    tags: ["B2B SaaS", "fundraising", "Singapore"], notes: ["Met at Singapore FinTech Festival. Offered to share founder introductions."], lastTouch: "2 days ago", relation: "met at SFF",
  },
  {
    id: "daniel", name: "Daniel Koh", initials: "DK", role: "Founder", company: "Stellr", color: "#a6d7c8",
    tags: ["B2B SaaS", "growth", "hiring"], notes: ["Runs Stellr, a B2B workflow platform. Looking for an AI product collaborator."], lastTouch: "1 week ago", relation: "advised by Mei",
  },
  {
    id: "aisha", name: "Aisha Rahman", initials: "AR", role: "Product Lead", company: "Circles", color: "#a9b4ed",
    tags: ["product", "climate tech", "community"], notes: ["Former DBS colleague. Interested in AI-powered sustainability workflows."], lastTouch: "Mar 14", relation: "ex-DBS",
  },
  {
    id: "jun", name: "Jun Wei", initials: "JW", role: "Design Director", company: "Supernova", color: "#d5a9e9",
    tags: ["design", "B2B SaaS", "mentoring"], notes: ["Met through hackathon community. Mentors early-stage product teams."], lastTouch: "Mar 02", relation: "hackathon",
  },
];

const examples = [
  "Who can introduce me to B2B SaaS founders?",
  "What did I promise Mei?",
  "Who should I follow up with this week?",
];

const roomPeople: Contact[] = [
  { id: "room-nadia", name: "Nadia Lim", initials: "NL", role: "Community Builder", company: "Gather SG", color: "#f2b6a0", tags: ["community", "events", "Singapore"], notes: ["Met through the ChatGPT Sites Hackathon room beacon."], lastTouch: "In room now", relation: "room beacon" },
  { id: "room-ryan", name: "Ryan Teo", initials: "RT", role: "Indie Founder", company: "Loopworks", color: "#b8d9ca", tags: ["SaaS", "AI", "founders"], notes: ["Met through the ChatGPT Sites Hackathon room beacon."], lastTouch: "In room now", relation: "room beacon" },
  { id: "room-sarah", name: "Sarah Ong", initials: "SO", role: "Product Designer", company: "Freelance", color: "#c8c3ec", tags: ["design", "product", "startups"], notes: ["Met through the ChatGPT Sites Hackathon room beacon."], lastTouch: "In room now", relation: "room beacon" },
];

function answerFor(query: string) {
  const q = query.toLowerCase();
  if (q.includes("promise") || q.includes("mei")) {
    return { title: "Your context with Mei", text: "You met Mei at Singapore FinTech Festival and said you would send her your agentic AI hackathon prototype.", people: ["Mei Lin"], evidence: "Meeting note · Singapore FinTech Festival · 2 days ago" };
  }
  if (q.includes("follow") || q.includes("week")) {
    return { title: "3 warm follow-ups", text: "Mei is the strongest next move: she offered founder introductions. Daniel is looking for an AI product collaborator. Aisha is exploring sustainability workflows.", people: ["Mei Lin", "Daniel Koh", "Aisha Rahman"], evidence: "Based on recency, open loops, and shared interests" };
  }
  return { title: "A warm path to B2B SaaS founders", text: "Mei can introduce you to Daniel. She advises him at Stellr, and both of you have discussed B2B SaaS and AI agents.", people: ["Mei Lin", "Daniel Koh"], evidence: "Mei’s note · Daniel’s profile · shared B2B SaaS interest" };
}

type RelationshipAppProps = {
  logoutPath: string;
  mcpEndpoint: string;
  demoOnly?: boolean;
};

export function RelationshipApp({ logoutPath, mcpEndpoint, demoOnly = false }: RelationshipAppProps) {
  const [contacts, setContacts] = useState(seedContacts);
  const [selectedId, setSelectedId] = useState("mei");
  const [query, setQuery] = useState(examples[0]);
  const [result, setResult] = useState(() => answerFor(examples[0]));
  const [importOpen, setImportOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [sessionText, setSessionText] = useState("");
  const [shareRecap, setShareRecap] = useState(true);
  const [recapReady, setRecapReady] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [scanPreview, setScanPreview] = useState("");
  const [imported, setImported] = useState(false);
  const [showDraft, setShowDraft] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [tab, setTab] = useState<"connect" | "people" | "opportunities" | "organise">("people");
  const [room, setRoom] = useState("ChatGPT Sites Hackathon");
  const [beaconJoined, setBeaconJoined] = useState(false);
  const [roomConnections, setRoomConnections] = useState<string[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mcpOpen, setMcpOpen] = useState(false);
  const [mcpConfigured, setMcpConfigured] = useState(false);
  const [mcpKey, setMcpKey] = useState<string | null>(null);
  const [mcpLoading, setMcpLoading] = useState(false);
  const [mcpError, setMcpError] = useState("");
  const [mcpCopied, setMcpCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(() => contacts.find((contact) => contact.id === selectedId) ?? contacts[1], [contacts, selectedId]);

  useEffect(() => {
    if (!cameraOpen) return;
    let cancelled = false;

    async function startCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera is not available in this browser.");
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (error) {
        setCameraError(error instanceof Error ? error.message : "Camera permission was not granted.");
      }
    }

    startCamera();
    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [cameraOpen]);

  useEffect(() => {
    if (!settingsOpen) return;

    function closeSettings(event: MouseEvent) {
      if (!settingsRef.current?.contains(event.target as Node)) {
        setSettingsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSettingsOpen(false);
    }

    document.addEventListener("mousedown", closeSettings);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeSettings);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [settingsOpen]);

  async function openMcpSetup() {
    if (demoOnly) { window.location.assign("/private"); return; }
    setSettingsOpen(false);
    setMcpOpen(true);
    setMcpError("");
    setMcpCopied(false);
    setMcpLoading(true);
    try {
      const response = await fetch("/api/mcp-key");
      const data = await response.json() as { configured?: boolean; error?: string };
      if (!response.ok) throw new Error(data.error || "Unable to load MCP access.");
      setMcpConfigured(Boolean(data.configured));
    } catch (error) {
      setMcpError(error instanceof Error ? error.message : "Unable to load MCP access.");
    } finally {
      setMcpLoading(false);
    }
  }

  async function createMcpKey() {
    if (demoOnly) return;
    setMcpError("");
    setMcpCopied(false);
    setMcpLoading(true);
    try {
      const response = await fetch("/api/mcp-key", { method: "POST" });
      const data = await response.json() as { apiKey?: string; error?: string };
      if (!response.ok || !data.apiKey) throw new Error(data.error || "Unable to create an MCP key.");
      setMcpKey(data.apiKey);
      setMcpConfigured(true);
    } catch (error) {
      setMcpError(error instanceof Error ? error.message : "Unable to create an MCP key.");
    } finally {
      setMcpLoading(false);
    }
  }

  async function copyMcpConfig() {
    const config = JSON.stringify({
      mcpServers: {
        peterindex: {
          type: "http",
          url: mcpEndpoint,
          headers: { Authorization: "Bearer " + mcpKey },
        },
      },
    }, null, 2);
    await navigator.clipboard.writeText(config);
    setMcpCopied(true);
  }

  function captureScan() {
    const video = videoRef.current;
    if (!video?.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    setScanPreview(canvas.toDataURL("image/jpeg", 0.82));
    setCameraOpen(false);
    setCameraError("");
  }

  function ask(event?: FormEvent) {
    event?.preventDefault();
    setResult(answerFor(query));
  }

  function connectRoomPerson(person: Contact) {
    setContacts((current) => current.some((contact) => contact.id === person.id) ? current : [...current, person]);
    setRoomConnections((current) => current.includes(person.id) ? current : [...current, person.id]);
  }

  async function importProfile(event: FormEvent) {
    event.preventDefault();
    const newContact: Contact = {
      id: "priya", name: "Priya Nair", initials: "PN", role: "Startup Programs", company: "Google for Startups", color: "#f4cf68",
      tags: ["founders", "AI", "Singapore"], notes: [sessionText.trim() || "Connected from LinkedIn. Add a session note when you have one."], lastTouch: "Just now", relation: "LinkedIn connection",
    };
    setContacts((current) => current.some((contact) => contact.id === newContact.id) ? current : [...current, newContact]);
    setSelectedId(newContact.id);
    setImportOpen(false);
    setImported(true);
    setUrl("");
    setSessionText("");
    setRecapReady(shareRecap);
    setTab("people");
    if (demoOnly) return;
    try {
      await fetch("/api/contacts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: newContact.name,
          role: newContact.role,
          company: newContact.company,
          linkedinUrl: url,
          skills: newContact.tags,
        }),
      });
    } catch {
      // Demo remains usable if persistence is unavailable during local preview.
    }
  }

  async function saveNote(event: FormEvent) {
    event.preventDefault();
    const summary = noteText.trim();
    if (!summary) return;

    setContacts((current) =>
      current.map((contact) =>
        contact.id === selected.id
          ? { ...contact, notes: [summary, ...contact.notes], lastTouch: "Just now" }
          : contact,
      ),
    );
    setNoteOpen(false);
    setNoteText("");
    if (demoOnly) return;
    try {
      await fetch("/api/conversations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ contactId: selected.id, summary }),
      });
    } catch {
      // Demo remains usable if persistence is unavailable during local preview.
    }
  }

  return (
    <main className="rm-app">
      <header className="rm-topbar">
        <button className="rm-brand" onClick={() => setTab("people")} aria-label="Open people"><span className="rm-brand-mark">P</span><span>PeterIndex</span></button>
        <nav aria-label="App navigation"><button className={`rm-connect-tab ${tab === "connect" ? "active" : ""}`} onClick={() => setTab("connect")}>Connect</button><button className={tab === "people" ? "active" : ""} onClick={() => setTab("people")}>People <span>{contacts.length - 1}</span></button><button className={tab === "opportunities" ? "active" : ""} onClick={() => setTab("opportunities")}>Opportunities</button><button className={tab === "organise" ? "active" : ""} onClick={() => setTab("organise")}>Organise</button></nav>
        <div className="rm-settings" ref={settingsRef}>
          <button className="rm-settings-trigger" type="button" onClick={() => setSettingsOpen((open) => !open)} aria-label="Open settings" aria-expanded={settingsOpen} aria-controls="settings-menu"><span aria-hidden="true">⚙</span></button>
          {settingsOpen && <div className="rm-settings-popover" id="settings-menu" role="menu" aria-label="Settings menu">
            <div className="rm-settings-heading"><b>PeterIndex</b><span>Account &amp; workspace</span></div>
            <button className="rm-mcp-status" type="button" role="menuitem" onClick={() => void openMcpSetup()}><span>MCP connections</span><small>{mcpConfigured ? "Active" : "Set up"}</small></button>
            <a className="rm-logout" href={logoutPath} role="menuitem">{demoOnly ? "Back to home" : "Log out"} <span aria-hidden="true">↗</span></a>
          </div>}
        </div>
      </header>

      <section className="rm-hero">
        <div><p className="rm-eyebrow">RELATIONSHIP INTELLIGENCE</p><h1>Connect. Ask.<br /><em>Discover.</em></h1><p className="rm-subtitle">Capture sessions, talk to your relationship data, and find opportunities hidden in your network.</p></div>
        <div className="rm-hero-stat"><strong>{contacts.length - 1}</strong><span>people in your<br />relationship map</span><i>↗</i></div>
      </section>

      <section className={`rm-workspace rm-workspace-${tab}`}>
        <div className="rm-main-panel">
          <div className="rm-panel-heading"><div><p className="rm-eyebrow">{tab === "opportunities" ? "WARM PATHS" : tab === "organise" ? "ROOM BEACON" : tab === "connect" ? "CONNECT + CAPTURE" : "PEOPLE DIRECTORY"}</p><h2>{tab === "opportunities" ? "Opportunities, mapped" : tab === "organise" ? "Make a room useful" : tab === "connect" ? "Add someone useful" : "People, with context"}</h2></div><span className="rm-private">● Private to Pete</span></div>
          {tab === "organise" ? <div className="rm-organise-panel"><div className="rm-beacon-copy"><span className="rm-beacon-signal">●</span><h3>Send a temporary<br /><em>room signal.</em></h3><p>People in this room can opt in, see who is around, and turn a quick hello into a useful connection.</p><label>Room name<input value={room} onChange={(event) => setRoom(event.target.value)} /></label><button onClick={() => setBeaconJoined(true)}>{beaconJoined ? "You are visible in this room" : "Join room beacon"} <b>→</b></button><small>No profiles. No swiping. Just this room.</small></div><div className="rm-room-list"><div className="rm-room-head"><span>{beaconJoined ? "LIVE ROOM" : "ROOM PREVIEW"}</span><b>{roomPeople.length} people nearby</b></div>{roomPeople.map((person) => <div className="rm-room-person" key={person.id}><span className="rm-avatar" style={{ background: person.color }}>{person.initials}</span><div><b>{person.name}</b><small>{person.role} · {person.company}</small></div><button onClick={() => connectRoomPerson(person)} disabled={roomConnections.includes(person.id)}>{roomConnections.includes(person.id) ? "Added" : "Connect"}</button></div>)}</div></div> : tab === "connect" ? <div className="rm-connect-panel"><div className="rm-connect-copy"><h3>Capture who they are<br /><em>while it is fresh.</em></h3><p>Scan a contact card or save a LinkedIn profile, then add the session context that matters.</p><button onClick={() => setImportOpen(true)}>Add a person <b>+</b></button></div><div className="rm-connect-steps"><span><b>01</b> Scan or add profile</span><span><b>02</b> Save session context</span><span><b>03</b> Find warm paths later</span></div></div> : tab === "opportunities" ? (
            <div className="rm-graph" aria-label="Relationship network graph">
              <div className="rm-graph-hint">Tap a person to inspect a warm path</div>
              <div className="rm-line rm-line-one" /><div className="rm-line rm-line-two" /><div className="rm-line rm-line-three" /><div className="rm-line rm-line-four" /><div className="rm-line rm-line-five" />
              {contacts.slice(0, 5).map((contact) => <button key={contact.id} className={`rm-node rm-node-${contact.id} ${selectedId === contact.id ? "selected" : ""}`} onClick={() => setSelectedId(contact.id)}><span style={{ background: contact.color }}>{contact.initials}</span><b>{contact.name}</b><small>{contact.relation}</small></button>)}
              {imported && <button className="rm-node rm-node-priya selected" onClick={() => setSelectedId("priya")}><span style={{ background: "#f4cf68" }}>PN</span><b>Priya Nair</b><small>LinkedIn import</small></button>}
              <div className="rm-graph-legend"><span><i className="dot warm" />warm path</span><span><i className="dot" />relationship</span></div>
            </div>
          ) : <div className="rm-directory">{contacts.filter((contact) => contact.id !== "you").map((contact) => <button className={`rm-person-row ${selectedId === contact.id ? "selected" : ""}`} key={contact.id} onClick={() => setSelectedId(contact.id)}><span className="rm-avatar" style={{ background: contact.color }}>{contact.initials}</span><span><b>{contact.name}</b><small>{contact.role} · {contact.company}</small></span><em>{contact.lastTouch}</em></button>)}</div>}
        </div>

        {tab !== "connect" && tab !== "organise" && <aside className="rm-profile-panel">
          <div className="rm-profile-head"><span className="rm-avatar rm-avatar-large" style={{ background: selected.color }}>{selected.initials}</span><div><p className="rm-eyebrow">RELATIONSHIP PROFILE</p><h2>{selected.name}</h2><p>{selected.role} · {selected.company}</p></div></div>
          <div className="rm-tag-list">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          {recapReady && selected.id === "priya" && <div className="rm-recap"><span>SHARED RECAP</span><b>Ready for Priya to confirm</b><button>Preview</button></div>}
          <div className="rm-timeline"><div className="rm-timeline-title"><h3>Context timeline</h3><button onClick={() => setNoteOpen(true)}>+ Add note</button></div>{selected.notes.map((note, index) => <div className="rm-note" key={note}><i /><div><span>{index === 0 ? selected.lastTouch : "Earlier"}</span><p>{note}</p></div></div>)}</div>
          <div className="rm-connection"><span>Relationship</span><b>{selected.relation}</b></div>
        </aside>}
      </section>

      {tab === "opportunities" && <section className="rm-intelligence">
        <div className="rm-ai-card">
          <div className="rm-ai-title"><span>✦</span><div><p className="rm-eyebrow">TALK TO YOUR DATA</p><h2>Ask what you need</h2></div></div>
          <form onSubmit={ask}><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Ask your network" /><button type="submit">Ask →</button></form>
          <div className="rm-example-list">{examples.map((example) => <button key={example} onClick={() => { setQuery(example); setResult(answerFor(example)); }}><span>↗</span>{example}</button>)}</div>
          <div className="rm-answer"><p className="rm-answer-label">ANSWER</p><h3>{result.title}</h3><p>{result.text}</p><small>↳ {result.evidence}</small></div>
        </div>
        <div className="rm-opportunity-card"><div className="rm-card-label"><span>OPPORTUNITY FOUND</span><b>High signal</b></div><p className="rm-eyebrow">WARM INTRODUCTION</p><h2>Mei <i>→</i> Daniel</h2><div className="rm-mini-people"><span style={{ background: "#f58e7d" }}>ML</span><i>+</i><span style={{ background: "#a6d7c8" }}>DK</span></div><p>Mei advises Daniel at Stellr. You both care about AI agents for B2B workflows.</p><div className="rm-evidence"><b>Why this works</b><span>Shared B2B SaaS interest</span><span>Mei offered founder intros</span></div><button className="rm-draft-button" onClick={() => setShowDraft(true)}>Draft an intro <b>→</b></button></div>
      </section>}

      <nav className="rm-mobile-nav" aria-label="Mobile navigation">
        <button className={`rm-mobile-connect ${tab === "connect" ? "active" : ""}`} onClick={() => setTab("connect")}><span>+</span>Connect</button>
        <button className={tab === "people" ? "active" : ""} onClick={() => setTab("people")}><span>◉</span>People</button>
        <button className={tab === "opportunities" ? "active" : ""} onClick={() => setTab("opportunities")}><span>⌘</span>Opportunities</button>
        <button className={tab === "organise" ? "active" : ""} onClick={() => setTab("organise")}><span>⌁</span>Organise</button>
      </nav>

      {noteOpen && <div className="rm-modal-backdrop" role="presentation"><form className="rm-modal" onSubmit={saveNote}><button type="button" className="rm-close" onClick={() => setNoteOpen(false)} aria-label="Close">×</button><p className="rm-eyebrow">CAPTURE CONTEXT</p><h2>What mattered?</h2><p>Add meeting context, a promise, or a follow-up while it is fresh.</p><label>Relationship note<textarea required value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="Met at... They are looking for... I promised to..." /></label><button type="submit" className="rm-modal-submit">Save context →</button></form></div>}
      {cameraOpen && <div className="rm-modal-backdrop rm-camera-backdrop" role="presentation"><section className="rm-camera-modal" aria-label="Scan contact information"><button className="rm-close" onClick={() => { setCameraOpen(false); setCameraError(""); }} aria-label="Close">×</button><p className="rm-eyebrow">SCAN CONTACT</p><h2>Point at their card<br />or profile.</h2><div className="rm-camera-view">{cameraError ? <p>{cameraError}</p> : <video ref={videoRef} autoPlay muted playsInline />}<span className="rm-camera-frame" /></div><p className="rm-camera-note">Camera stays on your device. PeterIndex turns the scan into a demo contact card.</p><button className="rm-modal-submit" type="button" disabled={Boolean(cameraError)} onClick={captureScan}>Capture scan →</button></section></div>}
      {importOpen && <div className="rm-modal-backdrop" role="presentation"><form className="rm-modal" onSubmit={importProfile}><button type="button" className="rm-close" onClick={() => setImportOpen(false)} aria-label="Close">×</button><p className="rm-eyebrow">CONNECT + CAPTURE</p><h2>Connect a person</h2><p>Scan their card, then save the useful part of the conversation.</p>{scanPreview ? <div className="rm-scan-result"><img src={scanPreview} alt="Captured contact card" /><div><span>SCAN COMPLETE</span><b>Priya Nair</b><p>Startup Programs · Google for Startups</p><button type="button" onClick={() => { setCameraError(""); setCameraOpen(true); }}>Retake</button></div></div> : <button className="rm-camera-trigger" type="button" onClick={() => { setCameraError(""); setCameraOpen(true); }}><span>⌁</span> Scan with camera</button>}<label>LinkedIn profile URL <small>optional after scan</small><input required={!scanPreview} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="linkedin.com/in/name" type="url" /></label><label>Session context<textarea value={sessionText} onChange={(event) => setSessionText(event.target.value)} placeholder="Met at... They care about... I can help with..." /></label><label className="rm-share-toggle"><input checked={shareRecap} onChange={(event) => setShareRecap(event.target.checked)} type="checkbox" /> Prepare a shared recap for them to confirm</label><button type="submit" className="rm-modal-submit">Save connection →</button><small>Camera capture is local. Contact extraction is a hackathon demo.</small></form></div>}
      {showDraft && <div className="rm-modal-backdrop" role="presentation"><div className="rm-modal rm-draft"><button className="rm-close" onClick={() => setShowDraft(false)} aria-label="Close">×</button><p className="rm-eyebrow">DRAFT INTRODUCTION</p><h2>A simple warm ask</h2><textarea readOnly value={"Hi Mei — great catching up at SFF. I saw that Daniel is building Stellr in the B2B workflow space. I’m exploring AI agents for operators and would love to learn from his journey. Would you be comfortable connecting us?"} /><button className="rm-modal-submit" onClick={() => { setShowDraft(false); alert("Draft copied to your next move list."); }}>Save to next moves →</button></div></div>}
      {mcpOpen && <div className="rm-modal-backdrop" role="presentation"><section className="rm-modal rm-mcp-modal" aria-label="MCP setup"><button className="rm-close" onClick={() => setMcpOpen(false)} aria-label="Close">×</button><p className="rm-eyebrow">MCP ACCESS</p><h2>Connect PeterIndex</h2><p>Give your MCP client secure, read-only access to search people and retrieve relationship context.</p><div className="rm-mcp-endpoint"><span>SERVER URL</span><code>{mcpEndpoint}</code></div>{mcpKey ? <><div className="rm-mcp-key"><span>NEW CONNECTION KEY</span><code>{mcpKey}</code><small>Copy this now. It will not be shown again.</small></div><button className="rm-modal-submit" type="button" onClick={() => void copyMcpConfig()}>{mcpCopied ? "Configuration copied" : "Copy client configuration"}</button></> : <><div className="rm-mcp-tools"><b>Available tools</b><span>Search people</span><span>Get person context</span></div><button className="rm-modal-submit" type="button" disabled={mcpLoading} onClick={() => void createMcpKey()}>{mcpLoading ? "Preparing access…" : mcpConfigured ? "Rotate connection key" : "Create connection key"}</button></>}{mcpError && <p className="rm-mcp-error">{mcpError}</p>}<small className="rm-mcp-note">Rotating a key immediately disconnects clients using the previous key.</small></section></div>}
    </main>
  );
}
