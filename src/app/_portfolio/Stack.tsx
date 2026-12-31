import { useEffect, useState } from "react";

import s from "./portfolio.module.css";

const ticks = Array.from({ length: 18 }, (_, i) => i);
const points = [
  [0, -69],
  [137, 0],
  [0, 69],
  [-137, 0],
];
const face =
  "M-162 -5 L-10 -81 Q0 -86 10 -81 L162 -5 Q172 0 162 5 L10 81 Q0 86 -10 81 L-162 5 Q-172 0 -162 -5Z";

function Plate({ level }: { level: number }) {
  const darkSlab = level === 1;
  const outline = darkSlab ? "#03072b" : "#536172";
  const ink = darkSlab ? "#767fa8" : "#98a5b3";
  return (
    <g>
      <use href="#ys-face" transform="translate(0 38)" fill="#14283c" opacity=".14" filter="url(#ys-fog)" />
      <path
        d="M-167 0v24q0 3 5 5l152 76q10 5 20 0l152-76q5-2 5-5V0Z"
        fill={darkSlab ? "url(#ys-obsidian-edge)" : "url(#ys-metal)"}
        stroke={outline}
        strokeWidth=".85"
      />
      <path
        d="M-166 19q0 3 5 5l151 76q10 5 20 0l151-76q5-2 5-5"
        fill="none"
        stroke={outline}
        opacity=".55"
      />
      <use
        href="#ys-face"
        fill={darkSlab ? "url(#ys-obsidian-top)" : "url(#ys-cap)"}
        stroke={outline}
        strokeWidth="1"
      />
      <use
        href="#ys-face"
        transform="scale(.965)"
        fill="none"
        stroke="#fff"
        opacity={darkSlab ? ".14" : ".8"}
      />
      <use href="#ys-face" transform="scale(.875)" fill="none" stroke={ink} strokeWidth=".85" />
      <g transform="matrix(1 .5 0 1 -146 15)">
        {ticks.map((i) => (
          <rect key={i} x={i * 4} width="1.9" height="9" rx=".95" fill={darkSlab ? "#050921" : "#465564"} />
        ))}
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={92 + i * 8}
            cy="4"
            r="2.1"
            fill={darkSlab ? "#e1e4f6" : i === 0 ? "#0b144a" : "#697e96"}
          />
        ))}
      </g>
      <g transform="matrix(1 -.5 0 1 18 88)">
        <text
          x="36"
          y="6"
          fontFamily="YSMono,monospace"
          fontSize="7"
          letterSpacing="1.1"
          fill={darkSlab ? "#ccd0df" : "#435465"}
        >
          YS–0{level + 1}
        </text>
        <rect width="26" height="7" fill={outline} rx="1.5" />
        <rect x="2" y="1" width="22" height="4.5" fill="#233244" />
        {ticks.slice(0, 12).map((i) => (
          <rect key={i} x={76 + i * 4} y="-2" width="2.1" height="10" rx="1" fill={outline} />
        ))}
      </g>
      {points.map(([x, dy]) => (
        <g key={x + ":" + dy} transform={`translate(${x} ${dy}) scale(1 .5)`}>
          <circle r="5" fill={ink} stroke={darkSlab ? "#353e6c" : "#ffffff"} strokeWidth=".8" />
          <path d="M-2 -2L2 2M-2 2L2 -2" stroke={outline} />
        </g>
      ))}
      <g transform="matrix(1 .5 -1 .5 0 0)">
        {level === 0 ? (
          <>
            {ticks.slice(0, 4).map((i) => (
              <g key={i} transform={`rotate(${i * 90})`}>
                <path d="M-54 -30v-24h24" stroke={ink} strokeWidth=".9" fill="none" />
                {ticks.slice(0, 8).map((k) => (
                  <circle key={k} cx={k * 6 - 21} cy="-57" r=".95" fill={ink} />
                ))}
              </g>
            ))}
            <g fill="#0b144a">
              <path d="M-40 -30H-20L0 -8 20 -30H40L0 13Z" />
              <path d="M-39 -13L-8 20V39L-39 6ZM39 -13L8 20V39L39 6Z" />
            </g>
          </>
        ) : (
          ticks.slice(0, 4).map((i) => (
            <g key={i} transform={`rotate(${i * 90})`}>
              {ticks.slice(0, 9).map((k) => (
                <path
                  key={k}
                  fill="none"
                  stroke={darkSlab ? "#737fa9" : ink}
                  strokeWidth=".9"
                  d={`M${k * 5 - 20} -20v-${12 + k}l12 -12v-12`}
                />
              ))}
            </g>
          ))
        )}
      </g>
    </g>
  );
}

const stages = [
  {
    label: "1. Prepare",
    text: "AetherHost starts a new copy of the site. Visitors keep using the original.",
  },
  { label: "2. Test", text: "AetherHost checks whether the new copy can load a page." },
  { label: "3. Switch", text: "The new copy works. AetherHost now sends visitors to it." },
];

type Run = { failure: boolean; step: number };
export default function Stack({ openCase }: { openCase: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [run, setRun] = useState<Run | null>(null);
  const done = run !== null && run.step >= (run.failure ? 2 : stages.length);
  const running = run !== null && !done;

  const active = run ? (done ? (run.failure ? 1 : 2) : run.step) : (hovered ?? selected);

  useEffect(() => {
    if (!run || done) return;
    const timer = window.setTimeout(() => setRun({ ...run, step: run.step + 1 }), 3000);
    return () => window.clearTimeout(timer);
  }, [run, done]);

  function inspect(level: number) {
    setRun(null);
    setHovered(null);
    setSelected(level === selected ? null : level);
  }

  function play(failure: boolean) {
    setSelected(null);
    setHovered(null);
    setRun({ failure, step: 0 });
  }

  const step = run?.step ?? hovered ?? selected;
  const updated = step !== null && step >= 2 && !run?.failure;
  const message = done
    ? run.failure
      ? "The new page wouldn’t load, so AetherHost kept everyone on the working version."
      : "Visitors now see the new page. The site stayed open the whole time."
    : step !== null
      ? stages[step].text
      : "AetherHost tests a copy before switching visitors over. Try both outcomes.";

  return (
    <figure
      id="deployment-demo"
      className={s.figure}
      aria-label="AetherHost interactive deployment simulation"
      data-running={running}
    >
      <div className={s.simTitle}>
        <button onClick={openCase} aria-haspopup="dialog">
          AetherHost ↗
        </button>
        <span>Website update demo</span>
      </div>
      <div className={s.machine} onPointerLeave={() => setHovered(null)}>
        <Diagram
          active={active}
          running={running}
          failed={done && run.failure}
          onInspect={inspect}
          onHover={setHovered}
        />
        {stages.map(({ label: title }, i) => (
          <button
            key={title}
            type="button"
            className={s.callout}
            style={{ top: ((108 + i * 96 - 7) / 445) * 100 + "%" }}
            aria-pressed={selected === i}
            data-lit={active === i}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(i);
            }}
            onPointerLeave={() => setHovered(null)}
            onClick={() => inspect(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <figcaption className={s.console}>
        <div className={s.readout}>
          <div className={s.legend}>
            <span className={s.online}>Site online</span>
            <span>{updated ? "New version" : "Original version"}</span>
          </div>
          <div role="status" aria-live="polite" aria-atomic="true">
            <strong>
              {done
                ? run.failure
                  ? "Update blocked. Site still online."
                  : "Update complete."
                : step !== null
                  ? stages[step].label
                  : "How do I update a site without taking it offline?"}
            </strong>
            <p>{message}</p>
          </div>
        </div>
        <div className={s.controls}>
          <button
            type="button"
            className={s.run}
            onClick={() => {
              if (running) setRun(null);
              else play(false);
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
              <path d={running ? "M2 2H10V10H2Z" : "M2 0L12 6L2 12Z"} />
            </svg>
            {running
              ? "Stop"
              : done
                ? run.failure
                  ? "Try a working update"
                  : "Replay update"
                : "Watch an update"}
          </button>
          {!running && (
            <button
              className={s.alternate}
              onClick={() => {
                if ((done && run.failure) || selected !== null) {
                  setRun(null);
                  setSelected(null);
                } else play(true);
              }}
            >
              {(done && run.failure) || selected !== null ? "Reset" : "Try a broken update"}
            </button>
          )}
        </div>
      </figcaption>
    </figure>
  );
}

type DiagramProps = {
  active: number | null | undefined;
  failed: boolean;
  running: boolean;
  onInspect: (level: number) => void;
  onHover: (level: number | null) => void;
};

function Diagram({ active, failed, running, onInspect, onHover }: DiagramProps) {
  return (
    <svg className={s.stack} viewBox="0 0 550 445" fill="none" aria-hidden="true">
      <defs>
        <path id="ys-face" d={face} />
        <pattern id="ys-mesh" width="54" height="27" patternUnits="userSpaceOnUse">
          <path d="M0 0L54 27M54 0L0 27" stroke="currentColor" strokeWidth=".55" opacity=".24" />
        </pattern>
        <radialGradient id="ys-shade">
          <stop offset=".42" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="ys-fade">
          <rect width="550" height="445" fill="url(#ys-shade)" />
        </mask>
        <linearGradient id="ys-cap" x2="1" y2=".7">
          <stop stopColor="#dfe4e9" />
          <stop offset=".45" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbe2e9" />
        </linearGradient>
        <linearGradient id="ys-metal">
          <stop stopColor="#b1bbc8" />
          <stop offset=".025" stopColor="#f4f6f7" />
          <stop offset=".46" stopColor="#d5dde5" />
          <stop offset=".5" stopColor="#f0f4f8" />
          <stop offset=".54" stopColor="#9eaaba" />
          <stop offset=".97" stopColor="#bcc7d3" />
          <stop offset="1" stopColor="#818fa2" />
        </linearGradient>
        <linearGradient id="ys-obsidian-edge">
          <stop stopColor="#293469" />
          <stop offset=".48" stopColor="#0b144a" />
          <stop offset=".52" stopColor="#04092e" />
          <stop offset="1" stopColor="#0c164a" />
        </linearGradient>
        <linearGradient id="ys-obsidian-top" x2=".35" y2="1">
          <stop stopColor="#060d36" />
          <stop offset=".55" stopColor="#0b144a" />
          <stop offset="1" stopColor="#192462" />
        </linearGradient>
        <filter id="ys-fog" x="-50%" y="-60%" width="200%" height="240%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <rect width="550" height="445" fill="url(#ys-mesh)" mask="url(#ys-fade)" />
      <g stroke="currentColor" strokeWidth=".85" opacity=".58">
        <path d="M46 21h12m-6 -6v12M494 21h12m-6 -6v12M46 422h12m-6 -6v12M494 422h12m-6 -6v12" />
        <path d="M78 57V350M412 57V350M245 12V432M25 334L448 122M34 109L448 316" strokeDasharray="3 5" />
      </g>
      <g className={s.wires} data-active={active != null}>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(95 ${122 + i * 96})`} data-flow={running && active === i + 1}>
            <path d="M0 0L-43 22V74L0 96" className={s.trace} />
            <path d="M0 0L-43 22V74L0 96" className={s.packet} />
          </g>
        ))}
      </g>
      {[2, 1, 0].map((i) => (
        <g
          key={i}
          transform={`translate(245 ${108 + i * 96})`}
          onClick={() => onInspect(i)}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") onHover(i);
          }}
          onPointerLeave={() => onHover(null)}
          className={s.plate}
          data-layer={i}
          data-lit={active === i}
          data-failed={failed && active === i}
        >
          <path fill="transparent" d="M-167 0L0 -84L167 0V24L0 108L-167 24Z" />
          <g className={s.hardware}>
            <Plate level={i} />
            <path className={s.rim} d="M-166 18q0 3 5 5l151 76q10 5 20 0l151-76q5-2 5-5" />
            <circle className={s.led} cx="-54" cy="65" r="2.6" />
          </g>
        </g>
      ))}
      {[108, 204, 300].map((y, i) => (
        <g
          key={i}
          transform={`translate(395 ${y + 15})`}
          className={s.pin}
          data-lit={active === i}
          data-failed={failed && active === i}
        >
          <path d="M0 0H19L41 -22H141" stroke="currentColor" strokeWidth="1" opacity=".7" />
          <circle className={s.beacon} r="8" stroke="currentColor" strokeWidth="1.25" />
          <circle
            r="4.5"
            fill={i === 1 && active !== i ? "#e9ebfa" : "var(--signal)"}
            stroke="var(--ink)"
            strokeWidth=".8"
          />
        </g>
      ))}
    </svg>
  );
}
