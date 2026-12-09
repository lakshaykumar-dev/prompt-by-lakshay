"use client";

import { useState } from "react";
import { prompts } from "./prompts";

function ClaudeMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#D97757" />
      <path
        d="M16 5v8M16 19v8M5 16h8M19 16h8M8.2 8.2l5.7 5.7M18.1 18.1l5.7 5.7M23.8 8.2l-5.7 5.7M13.9 18.1l-5.7 5.7"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5L20 7" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for browsers or embeds that block the clipboard API.
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

function PromptCard({ prompt, onCopied }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const lines = prompt.text.split("\n");
  const rules = lines.filter((l) => l.startsWith("* ")).length;
  const words = prompt.text.split(/\s+/).length;

  async function copy() {
    await copyText(prompt.text);
    setCopied(true);
    onCopied();
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <article className="card">
      <header className="card-head">
        <div>
          <span className="tag">{prompt.category}</span>
          <h3>{prompt.title}</h3>
          <p>{prompt.description}</p>
          <ul className="meta">
            <li>{rules} rules</li>
            <li>{words} words</li>
            <li>Works with any Claude model</li>
          </ul>
        </div>
        <div className="actions">
          <button className={`btn primary${copied ? " done" : ""}`} onClick={copy}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? "Copied" : "Copy prompt"}
          </button>
        </div>
      </header>

      <div className={`preview${open ? " open" : ""}`}>
        <div className="preview-bar">
          <span className="dots"><i /><i /><i /></span>
          <span>system-prompt.txt</span>
          <span className="muted">{lines.length} lines</span>
        </div>
        <pre>{prompt.text}</pre>
        {!open && <div className="fade" />}
      </div>
      <button className="expand" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? "Collapse prompt" : "Read the full prompt"}
      </button>

      {prompt.example && (
        <div className="compare">
          <div className={`sample before${prompt.example.beforeLabel ? " raw" : ""}`}>
            <span className="label">{prompt.example.beforeLabel || "Typical AI output"}</span>
            <p>{prompt.example.before}</p>
          </div>
          <div className="sample after">
            <span className="label">{prompt.example.afterLabel || "With this prompt"}</span>
            <p>{prompt.example.after}</p>
          </div>
        </div>
      )}
    </article>
  );
}

const steps = [
  ["Copy the prompt", "Click Copy prompt on any card. The full text goes to your clipboard."],
  ["Paste it into Claude", "Start a new chat and paste it first, or add it to a Project's instructions."],
  ["Ask for your writing", "Request your note, email or document. Claude follows the rules for the whole chat."],
];

export default function Home() {
  const [toast, setToast] = useState(false);

  function showToast() {
    setToast(true);
    setTimeout(() => setToast(false), 2200);
  }

  return (
    <>
      <nav className="nav">
        <div className="wrap nav-inner">
          <a href="#" className="brand">
            <ClaudeMark />
            <span>Prompts</span>
          </a>
          <div className="nav-links">
            <a href="#prompts">Prompts</a>
            <a href="#how">How it works</a>
            <a className="btn small" href="https://claude.ai" target="_blank" rel="noreferrer">
              Open Claude <ArrowIcon />
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="wrap">
            <span className="eyebrow"><ClaudeMark size={16} /> Prompts for Claude</span>
            <h1>Make Claude write like a real person.</h1>
            <p className="lead">
              Copy a prompt, paste it into Claude, and get notes and documents
              that read like you wrote them. No fluff. No robotic phrasing.
            </p>
            <div className="hero-actions">
              <a className="btn primary lg" href="#prompts">Browse prompts</a>
              <a className="btn ghost lg" href="#how">How it works</a>
            </div>
            <dl className="stats">
              <div><dt>{prompts.length}</dt><dd>ready prompt{prompts.length > 1 ? "s" : ""}</dd></div>
              <div><dt>1 click</dt><dd>to copy</dd></div>
              <div><dt>Free</dt><dd>no sign up</dd></div>
            </dl>
          </div>
        </section>

        <section id="prompts" className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>Prompt library</h2>
              <p>Pick a prompt and copy it. Each one sets the tone before you ask for anything.</p>
            </div>
            {prompts.map((p) => (
              <PromptCard key={p.id} prompt={p} onCopied={showToast} />
            ))}
          </div>
        </section>

        <section id="how" className="section alt">
          <div className="wrap">
            <div className="section-head">
              <h2>How it works</h2>
              <p>Three steps. Takes under a minute.</p>
            </div>
            <ol className="steps">
              {steps.map(([title, body], i) => (
                <li key={title}>
                  <span className="num">{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span className="brand small"><ClaudeMark size={20} /> Prompts</span>
          <span>Created by <strong>Lakshay Kumar</strong></span>
          <span>Built for use with Claude. Not affiliated with Anthropic.</span>
        </div>
      </footer>

      <div className={`toast${toast ? " show" : ""}`} role="status">
        <CheckIcon /> Copied. Now paste it into Claude.
      </div>
    </>
  );
}
