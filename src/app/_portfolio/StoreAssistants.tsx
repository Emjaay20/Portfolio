"use client";

import { useState } from "react";
import { Arrow } from "./PortfolioShell";
import { github, products } from "./work";
import s from "./portfolio.module.css";
import c from "./assistants.module.css";

const stores = products.filter((product) => product.assistant);

export default function StoreAssistants() {
  const [selected, select] = useState(stores[0]);
  const assistant = selected.assistant!;
  return (
    <div id="store-assistants" className={s.hostedHeading}>
      <h3>How my AI store assistants work</h3>
      <p>
        A shopper can ask for a chair, a skincare routine or a laptop. Here’s how I use each store’s data to
        narrow the options.
      </p>
      <div className={c.switcher} role="group" aria-label="Choose a store assistant">
        {stores.map((store) => (
          <button
            key={store.domain}
            type="button"
            aria-pressed={selected === store}
            aria-controls="assistant-example"
            onClick={() => select(store)}
          >
            {store.assistant!.store}
          </button>
        ))}
      </div>
      <div id="assistant-example" className={c.example} aria-live="polite" aria-atomic="true">
        <div className={c.question}>
          <span className={s.mono}>Example request</span>
          <blockquote>“{assistant.request}”</blockquote>
          <a href={"https://" + selected.domain} target="_blank" rel="noopener noreferrer">
            {assistant.name} <Arrow />
          </a>
        </div>
        <div className={c.trace}>
          <h4>{assistant.title}</h4>
          <ol>
            {assistant.steps.map(([label, text]) => (
              <li key={label}>
                <strong>{label}</strong> {text}
              </li>
            ))}
          </ol>
          {selected.repo && (
            <a
              href={github + "/" + selected.repo + "/blob/main/ai-service/src/agent/agent-engine.ts"}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the matching code <Arrow />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
