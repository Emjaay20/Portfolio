"use client";

import { useState } from "react";
import type { Project } from "./projects";
import c from "./projects.module.css";

function Choice({
  items,
  value,
  choose,
  label,
}: {
  items: string[];
  value: number;
  choose: (i: number) => void;
  label: string;
}) {
  return (
    <div className={c.options} role="group" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} type="button" onClick={() => choose(i)} aria-pressed={i === value}>
          {item}
        </button>
      ))}
    </div>
  );
}

function Reading({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) {
  return (
    <div className={c.reading}>
      <span>{label}</span>
      <div className={c.track} aria-hidden="true">
        <div style={{ width: (value / max) * 100 + "%" }} />
      </div>
      <b>
        {value}
        {unit}
      </b>
    </div>
  );
}

function Offline() {
  const [step, change] = useState(0);
  return (
    <>
      <div className={c.caption}>Reported memory use · 8 GB limit</div>
      <Reading label="Model loaded" value={1.7} max={8} unit=" GB" />
      <Reading label="Peak usage" value={2.1} max={8} unit=" GB" />
      <hr />
      <div className={c.caption}>Example incident</div>
      <div className={c.scenario}>“My service won’t start after a configuration change.”</div>
      <Choice
        label="Explore the diagnostic workflow"
        items={["1. Triage", "2. Diagnose", "3. Plan"]}
        value={step}
        choose={change}
      />
      <p aria-live="polite">
        {
          [
            "The first agent identifies a startup failure. A local search pulls in the relevant troubleshooting guides.",
            "The second agent checks the symptoms against the guides. Two likely causes are an invalid setting and a port already in use.",
            "The last agent suggests checking the new settings and the port before restarting. In dry-run mode the operator stays in control.",
          ][step]
        }
      </p>
    </>
  );
}

const metrics = [
  {
    name: "Model size",
    before: 55.6,
    after: 5.6,
    max: 60,
    unit: " MB",
    note: "The student model takes about a tenth of the storage. File size alone can’t tell me how fast it runs on a phone.",
  },
  {
    name: "Unwanted paint",
    before: 18,
    after: 7,
    max: 100,
    unit: "%",
    note: "Share of protected areas incorrectly recoloured on 261 images labelled by the teacher model. Lower is better.",
  },
  {
    name: "Missing masks",
    before: 26,
    after: 0,
    max: 100,
    unit: "%",
    note: "Frames where the model found no paintable surface in one convertible video. A visible mask can still cover the wrong pixels.",
  },
  {
    name: "Six-image test",
    before: 0,
    after: 9,
    max: 100,
    unit: "%",
    note: "Unwanted paint increased on these six sparsely labelled scenes. The original model was tuned on them, which favours it here.",
  },
];
function Paint() {
  const [index, set] = useState(0);
  const metric = metrics[index];
  return (
    <>
      <div className={c.caption}>Model comparison · recorded results</div>
      <Choice label="Select a benchmark" items={metrics.map((m) => m.name)} value={index} choose={set} />
      <div aria-live="polite">
        <Reading label="Original" value={metric.before} max={metric.max} unit={metric.unit} />
        <Reading label="Student v1" value={metric.after} max={metric.max} unit={metric.unit} />
        <p>{metric.note}</p>
      </div>
    </>
  );
}

function Cache() {
  const [threshold, set] = useState(95);
  return (
    <>
      <div className={c.caption}>Illustrative matches · cached question</div>
      <div className={c.scenario}>“How many orders shipped in May?”</div>
      <label className={c.slider}>
        Similarity threshold <strong>{(threshold / 100).toFixed(2)}</strong>
        <input
          type="range"
          min="90"
          max="99"
          value={threshold}
          aria-label="Similarity threshold"
          aria-valuetext={(threshold / 100).toFixed(2)}
          onChange={(e) => set(e.target.valueAsNumber)}
        />
      </label>
      <div aria-live="polite">
        {[
          [97, "How many May orders shipped?"],
          [92, "Why were orders delayed in May?"],
        ].map(([score, text]) => (
          <div className={c.match} key={score}>
            <b>{Number(score) / 100}</b>
            <span>{text}</span>
            <strong>{Number(score) > threshold ? "Reuse" : "Ask model"}</strong>
          </div>
        ))}
        <p>
          {threshold < 92
            ? "The second question needs a reason, but it gets a count. That’s a false match."
            : threshold >= 97
              ? "Even the paraphrase needs a new model call at this setting."
              : "Only the paraphrase reuses the answer. The question about delays needs its own response."}
        </p>
      </div>
    </>
  );
}

const series = [
  [10, 12, 11, 14, 13, 16, 17, 17, 19, 20],
  [10, 12, 11, 14, 13, 16, 17, 13, 10, 9],
];
function Forecast() {
  const [index, set] = useState(0);
  const values = series[index];
  // Fit the first seven samples only, then evaluate against the three hidden observations.
  const training = values.slice(0, 7);
  const mean = training.reduce((a, b) => a + b) / training.length;
  const slope =
    training.reduce((sum, value, i) => sum + (i - 3) * (value - mean), 0) /
    training.reduce((sum, _, i) => sum + (i - 3) ** 2, 0);
  const estimate = (i: number) => mean + slope * (i - 3);
  const mae = values.slice(7).reduce((sum, n, i) => sum + Math.abs(n - estimate(i + 7)), 0) / 3;
  const point = (value: number, i: number) => [10 + i * 48, 114 - 4.6 * value];
  return (
    <>
      <div className={c.caption}>Synthetic readings · 7 to fit, 3 to test</div>
      <Choice
        label="Change the final three readings"
        items={["Trend continues", "Trend reverses"]}
        choose={set}
        value={index}
      />
      <svg
        viewBox="-24 0 476 110"
        className={c.graph}
        role="img"
        aria-label={"The same rising forecast against " + (index ? "falling" : "rising") + " test values."}
      >
        <rect x="322" width="130" height="108" fill="var(--signal)" opacity=".08" />
        {[20, 15, 10, 5].map((value) => (
          <g key={value} transform={`translate(0 ${point(value, 0)[1]})`}>
            <text x="-6" y="4" textAnchor="end" fill="currentColor" fontFamily="var(--mono)" fontSize="13">
              {value}
            </text>
            <path d="M0 0H452" stroke="var(--rule)" />
          </g>
        ))}
        <polyline points={values.map(point).join(" ")} stroke="currentColor" fill="none" strokeWidth="2" />
        {values.map((v, i) => (
          <circle key={i} cx={point(v, i)[0]} cy={point(v, i)[1]} r="3.5" fill="currentColor" />
        ))}
        <polyline
          points={values.map((_, i) => point(estimate(i), i)).join(" ")}
          stroke="var(--accent)"
          strokeDasharray="6 4"
          fill="none"
          strokeWidth="2.5"
        />
      </svg>
      <div className={c.key}>
        ● Observed <span>– – Fitted line and forecast</span>
      </div>
      <p aria-live="polite">
        The mean absolute error across the last three readings is <b>{mae.toFixed(2)} units</b>.{" "}
        {index
          ? "The forecast keeps climbing even as the observed values fall."
          : "The line tracks the new readings closely."}
      </p>
    </>
  );
}

function Incident() {
  const [status, set] = useState(0);
  return (
    <>
      <div className={c.caption}>Incident simulation · no live cluster</div>
      <div className={c.scenario}>Checkout requests are timing out.</div>
      <p>One instance stopped responding. The agent proposes restarting it. What should the operator do?</p>
      <Choice
        label="Operator decision"
        value={status}
        choose={set}
        items={["Review", "Approve restart", "Reject"]}
      />
      <p aria-live="polite">
        {
          [
            "Waiting for a decision. Nothing has changed.",
            "Simulated restart approved. The next step is to check whether requests recover.",
            "Restart cancelled. The operator can inspect the logs first.",
          ][status]
        }
      </p>
    </>
  );
}

function Speech() {
  const [seconds, set] = useState(75);
  const pace = Math.round((150 * 60) / seconds);
  return (
    <>
      <div className={c.caption}>Practice comparison · example transcript</div>
      <div className={c.scenario}>Same 150 words. Different delivery.</div>
      <label className={c.slider}>
        Second take <strong>{seconds} seconds</strong>
        <input
          type="range"
          min="45"
          max="120"
          value={seconds}
          onChange={(e) => set(e.target.valueAsNumber)}
          aria-label="Second take duration in seconds"
        />
      </label>
      <Reading label="First take" value={150} unit=" wpm" max={200} />
      <Reading label="Second take" value={pace} unit=" wpm" max={200} />
      <p aria-live="polite">
        {pace === 150
          ? "Both takes have the same pace."
          : `The second take is ${Math.abs(150 - pace)} words per minute ${pace < 150 ? "slower" : "faster"}.`}{" "}
        This calculation needs only the transcript length and recording time.
      </p>
    </>
  );
}

const paths = {
  address: {
    title: "Pilot pickup · example",
    steps: ["Postcode", "Area", "Pickup pin"],
    explanations: [
      "Check whether the code follows the expected structure.",
      "Compare its area with the official administrative lists. The building itself is still unverified.",
      "Record the point supplied by the resident so the collector has a location to use.",
    ],
  },
  access: {
    title: "Example · a member with access to MailGuard only",
    steps: ["MailGuard", "BrandWatch", "CertRadar"],
    explanations: [
      "Allowed. The member’s grant covers MailGuard.",
      "Denied. Signing in does not grant access to BrandWatch.",
      "Denied. The member would need a separate CertRadar grant.",
    ],
  },
  chain: {
    title: "Illustrative certificate chain",
    steps: ["Website", "Intermediate", "Root"],
    explanations: [
      "The site presents a certificate identifying its domain and naming the authority that issued it.",
      "The intermediate authority signs the site’s certificate and points to its own issuer.",
      "The browser checks the chain against a root it already trusts.",
    ],
  },
};
function Walkthrough({ id }: { id: keyof typeof paths }) {
  const path = paths[id];
  const [index, set] = useState(0);
  return (
    <>
      <div className={c.caption}>{path.title}</div>
      <Choice label="Explore the example" choose={set} value={index} items={path.steps} />
      <p aria-live="polite">{path.explanations[index]}</p>
    </>
  );
}
export function Experiment({ id }: { id: Project["id"] }) {
  switch (id) {
    case "offline":
      return <Offline />;
    case "paint":
      return <Paint />;
    case "cache":
      return <Cache />;
    case "health":
      return <Forecast />;
    case "incident":
      return <Incident />;
    case "voice":
      return <Speech />;
    default:
      return <Walkthrough id={id} />;
  }
}
