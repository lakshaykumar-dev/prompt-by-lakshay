"use client";

import { useRef, useState } from "react";
import { prompts } from "./prompts";

function ClaudeMark({ size = 24 }) {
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

const Icon = ({ d, size = 16, width = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const COPY = "M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1";
const CHECK = "M5 12l5 5L20 7";
const ARROW = "M7 17L17 7M8 7h9v9";
const CHEVRON = "M6 9l6 6 6-6";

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
  const timer = useRef();
  const lines = prompt.text.split("\n");
  const rules = lines.filter((l) => l.startsWith("* ")).length;
  const words = prompt.text.split(/\s+/).length;

  async function copy() {
    await copyText(prompt.text);
    setCopied(true);
    onCopied();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <article className="card" id={prompt.id}>
      <header className="card-head">
        <div className="card-info">
          <p className="kicker">{prompt.category}</p>
          <h2>{prompt.title}</h2>
          <p className="desc">{prompt.description}</p>
          <p className="meta">
            {rules} rules <span aria-hidden="true">/</span> {words} words <span aria-hidden="true">/</span> {lines.length} lines
          </p>
        </div>
        <button className={`btn primary copy${copied ? " done" : ""}`} onClick={copy}>
          <span className="swap" data-on={copied}>
            <Icon d={COPY} />
            <Icon d={CHECK} width={2.4} />
          </span>
          <span>{copied ? "Copied" : "Copy prompt"}</span>
        </button>
      </header>

      <div className={`preview${open ? " open" : ""}`}>
        <pre tabIndex={0} aria-label={`${prompt.title} prompt text`}>{prompt.text}</pre>
        <button className="expand" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Collapse" : "Show full prompt"}
          <Icon d={CHEVRON} />
        </button>
      </div>

      {prompt.example && (
        <div className="compare">
          <figure className={`sample before${prompt.example.beforeLabel ? " raw" : ""}`}>
            <figcaption>{prompt.example.beforeLabel || "Typical AI output"}</figcaption>
            <p>{prompt.example.before}</p>
          </figure>
          <figure className="sample after">
            <figcaption>{prompt.example.afterLabel || "With this prompt"}</figcaption>
            <p>{prompt.example.after}</p>
          </figure>
        </div>
      )}
    </article>
  );
}

export default function Home() {
  const [toast, setToast] = useState(false);
  const timer = useRef();

  function showToast() {
    setToast(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(false), 2200);
  }

  return (
    <>
      <a className="skip" href="#prompts">Skip to prompts</a>
      <nav className="nav">
        <div className="wrap nav-inner">
          <a href="#" className="brand">
            <ClaudeMark />
            <span>Prompts</span>
          </a>
          <a className="nav-link" href="https://claude.ai" target="_blank" rel="noreferrer">
            Open Claude <Icon d={ARROW} size={14} />
          </a>
        </div>
      </nav>

      <main>
        <header className="intro wrap">
          <h1>Prompts that make Claude sound like a person.</h1>
          <p className="lead">
            Copy one, paste it at the start of a Claude chat, then ask for your
            note or document. Claude keeps the style for the whole chat.
          </p>
          <ol className="steps">
            <li><span>1</span>Copy a prompt</li>
            <li><span>2</span>Paste it into a new chat</li>
            <li><span>3</span>Ask for what you need</li>
          </ol>
        </header>

        <section id="prompts" className="library wrap" aria-label="Prompt library">
          <aside className="index">
            <p className="index-title">{prompts.length} prompts</p>
            <ul>
              {prompts.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>
                    <span>{p.title}</span>
                    <small>{p.category}</small>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <div className="cards">
            {prompts.map((p) => (
              <PromptCard key={p.id} prompt={p} onCopied={showToast} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>Created by <strong>Lakshay Kumar</strong></span>
          <span>Built for use with Claude. Not affiliated with Anthropic.</span>
        </div>
      </footer>

      <div className={`toast${toast ? " show" : ""}`} aria-hidden="true">
        <Icon d={CHECK} width={2.4} /> Copied. Paste it into Claude.
      </div>
      <span className="sr-only" role="status">{toast ? "Prompt copied" : ""}</span>
    </>
  );
}
