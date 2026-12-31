"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { github, products, type Product } from "./work";
import Stack from "./Stack";
import StoreAssistants from "./StoreAssistants";
import PortfolioShell, { Arrow, AbujaTime } from "./PortfolioShell";
import ContactFooter from "./ContactFooter";
import { EngineeringNotes } from "./EngineeringNotes";
import { noteFor, noteUrl } from "./notes";
import ProjectIndex from "./ProjectIndex";
import RoleTypewriter from "./RoleTypewriter";
import s from "./portfolio.module.css";

const external = { target: "_blank", rel: "noopener noreferrer" };

const nexus = products.find((product) => product.repo === "Nexus-Integration")!;
const host = products.find((product) => product.repo === "AetherHost")!;

function SiteLink({ product }: { product: Product }) {
  return (
    <a
      href={"https://" + product.domain}
      className={product === nexus ? s.demoLink : undefined}
      {...external}
    >
      {product === nexus ? "Open Nexus demo" : product.domain} <Arrow />
    </a>
  );
}

function Showcase({ product, open }: { product: Product; open: () => void }) {
  const [flipped, setFlipped] = useState(false);
  const view = product.showcase!;
  const siteLink = "https://" + product.domain;
  const featureLink = siteLink + view.path;
  return (
    <article id={product.domain.split(".")[0]}>
      <a
        href={featureLink}
        {...external}
        className={s.flipStage}
        data-flipped={flipped}
        aria-label={`Open ${view.label.toLowerCase()} for ${product.name} (opens in new tab)`}
      >
        <span className={s.flipInner}>
          <span className={s.flipFront}>
            <Image
              src={"/portfolio/" + view.cover + ".jpg"}
              alt={product.name + " homepage"}
              width={1420}
              height={900}
              unoptimized
            />
            <span className={s.flipHint} aria-hidden="true" data-hint={`Hover for ${view.label}`} />
          </span>
          <span className={s.flipBack}>
            <Image
              src={"/portfolio/" + view.feature + ".jpg"}
              alt={product.name + " " + view.label}
              width={1360}
              height={840}
              unoptimized
            />
            <span className={s.flipAction} aria-hidden="true">
              Open {view.label.toLowerCase()} <Arrow />
            </span>
          </span>
        </span>
      </a>
      <div className={s.previewMeta}>
        <span className={s.category}>{product.category}</span>
        <button
          type="button"
          className={s.touchFlip}
          aria-pressed={flipped}
          aria-label={`${flipped ? "Overview" : view.label} preview for ${product.name}`}
          onClick={() => setFlipped(!flipped)}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3 9a7 7 0 0 1 12-4l2 2m0-5v5h-5m5 4a7 7 0 0 1-12 4l-2-2m0 5v-5h5" />
          </svg>
          {flipped ? "Overview" : view.label}
        </button>
      </div>
      <h3>
        <a href={siteLink} {...external}>
          {product.name}
          <Arrow />
        </a>
      </h3>
      <p>{product.description}</p>
      <div className={s.build}>
        <h4>{view.title}</h4>
        <p>{view.detail}</p>
      </div>
      <div className={s.tech}>{product.tech.join(" · ")}</div>
      <div className={s.links}>
        <button type="button" aria-haspopup="dialog" onClick={open}>
          How I built it <span aria-hidden="true">+</span>
        </button>
        <a href={siteLink} {...external}>
          Visit site <Arrow />
        </a>
      </div>
    </article>
  );
}

function ProductCase({ product, close }: { product: Product; close: () => void }) {
  const note = product === host || product.domain === "abhiezelimited.com" ? noteFor("host") : undefined;
  const ref = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflowY = overflow;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      className={s.dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <article>
        <div className={s.bar}>
          <span className={s.mono}>{product.category}</span>
          <button className={s.icon} onClick={close} aria-label="Close case study" autoFocus>
            ×
          </button>
        </div>
        <h2 id="case-title">{product.name}</h2>
        <p className={s.tags}>{product.tech.join("  /  ")}</p>
        <h3>The problem</h3>
        <p>{product.problem}</p>
        <h3>How it works</h3>
        <p>{product.decision}</p>
        {product.layers && (
          <div className={s.layers}>
            <div role="group" aria-label="Explore the implementation">
              {product.layers.map(([title], i) => (
                <button key={title} aria-pressed={i === step} onClick={() => setStep(i)}>
                  {title}
                </button>
              ))}
            </div>
            <p aria-live="polite">{product.layers[step][1]}</p>
          </div>
        )}
        {product.assistant && (
          <>
            <h3>{product.assistant.name}</h3>
            <p>{product.assistant.summary}</p>
          </>
        )}
        <div className={s.actions}>
          <SiteLink product={product} />
          {note && <a href={noteUrl(note)}>Deployment note →</a>}
          {product.repo && (
            <a href={github + "/" + product.repo} {...external}>
              Source <Arrow />
            </a>
          )}
        </div>
      </article>
    </dialog>
  );
}

export default function Portfolio({ initialProject }: { initialProject?: string }) {
  const [product, select] = useState<Product | null>(null);
  return (
    <PortfolioShell>
      <div className={s.wrap}>
        <section id="about" className={s.hero} aria-label="About me">
          <div className={s.copy}>
            <div className={s.mono}>
              <i />
              Yusuf Saka <b /> <AbujaTime />
            </div>
            <div className={s.heroTitle}>
              <h1>Hi, I’m Yusuf. I engineer products.</h1>
              <RoleTypewriter />
            </div>
            <p>
              I’m based in Abuja, Nigeria. I earned a{" "}
              <strong>master’s degree with distinction in Computer Engineering</strong>, specialising in
              Software Engineering. I design cloud infrastructure and build products in TypeScript, Go,
              Rust and Python.
            </p>
            <p>
              I built{" "}
              <button type="button" onClick={() => select(host)} aria-haspopup="dialog">
                AetherHost
              </button>{" "}
              to update client sites without interrupting visitors. My work spans container
              orchestration, multi-tenant backends and online stores, where I’ve built{" "}
              <a href="#store-assistants">AI assistants</a> that answer questions using live product
              catalogues.
            </p>
            <p>
              <a href="#deployment-demo">Watch the demo</a> to see what happens when an update fails.
            </p>
            <div className={s.actions}>
              <a href="#products" className={s.primary}>
                Explore products <Arrow down />
              </a>
              <a href={github} {...external}>
                <svg width="19" height="19" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.23 1.88.88 2.34.67.07-.52.28-.88.51-1.08-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.55.74.55 1.5v2.18c0 .22.14.46.55.39A8 8 0 0 0 8 0Z" />
                </svg>
                GitHub <Arrow />
              </a>
            </div>
          </div>
          <Stack openCase={() => select(host)} />
        </section>

        <section id="products" className={s.section}>
          <div className={s.heading}>
            <h2>
              <small>01</small>Live products
            </h2>
            <span className={s.mono}>
              Selected work <span className={s.dash} /> {new Date().getFullYear()}
            </span>
          </div>
          <div className={s.cards}>
            {products
              .filter((p) => p.showcase)
              .map((p) => (
                <Showcase key={p.name} product={p} open={() => select(p)} />
              ))}
          </div>
          <StoreAssistants />
          <div className={s.hostedHeading}>
            <h3>Built on AetherHost</h3>
            <p>Three tools I built and deployed on my own cloud platform.</p>
          </div>
          <div className={s.hosted}>
            {products
              .filter((p) => !p.showcase)
              .map((p) => (
                <article key={p.name}>
                  <div className={s.category}>{p.category}</div>
                  <h4>
                    <button aria-haspopup="dialog" onClick={() => select(p)}>
                      {p.name} <span aria-hidden="true">+</span>
                    </button>
                  </h4>
                  <p>{p.description}</p>
                  <div className={s.tech}>{p.tech.join(" · ")}</div>
                  <SiteLink product={p} />
                </article>
              ))}
          </div>
        </section>
        <ProjectIndex initialProject={initialProject} />
        <EngineeringNotes />
      </div>
      <ContactFooter />
      {product && <ProductCase product={product} close={() => select(null)} />}
    </PortfolioShell>
  );
}
