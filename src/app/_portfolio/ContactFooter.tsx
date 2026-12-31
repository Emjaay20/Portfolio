"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrow, Mark, useContactModal, AbujaTime } from "./PortfolioShell";
import { github } from "./work";
import { linkedin, type ContactTopic } from "./contact";
import c from "./contact.module.css";
import s from "./portfolio.module.css";

const invitations = [
  {
    topic: "role",
    title: "I’m hiring",
    detail: "Tell me about the role and your team.",
    icon: "M3 7h18v13H3z M8 7V4h8v3 M3 11l9 3 9-3 M12 12v4",
  },
  {
    topic: "project",
    title: "I have a project in mind",
    detail: "Let’s work out where to start.",
    icon: "m12 2 10 5.5v10L12 23 2 17.5v-10L12 2Zm0 21V12.5M2 7.5l10 5 10-5M7 5l10 5v4",
  },
  {
    topic: "question",
    title: "I have a question",
    detail: "Ask about a project or a design decision.",
    icon: "M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 4v-4q-1 0-1-2V6a2 2 0 0 1 2-2Z M8 9h8M8 13h5",
  },
] as const;

function SignOff() {
  const [unavailable, setUnavailable] = useState(false);
  return (
    <div className={c.signoff}>
      <div className={c.portrait}>
        <Mark />
        {!unavailable && (
          <Image
            unoptimized
            width={68}
            height={68}
            alt=""
            referrerPolicy="no-referrer"
            src="https://avatars.githubusercontent.com/u/54776112?v=4&s=192"
            onError={() => setUnavailable(true)}
          />
        )}
      </div>
      <div>
        <strong>Yusuf Saka</strong>
        <AbujaTime />
      </div>
    </div>
  );
}

export default function ContactFooter({ about }: { about?: string }) {
  const openContact = useContactModal();
  function invite(topic: ContactTopic) {
    openContact({ topic, about: topic === "question" ? about : undefined });
  }
  return (
    <div className={s.wrap}>
      <section id="contact" className={c.contact} aria-labelledby="contact-heading">
        <div className={c.invite}>
          <div className={c.available}>
            <i />
            Available for work
          </div>
          <h2 id="contact-heading">
            What are you <br />
            <em>working on?</em>
          </h2>
          <p>
            I’d love to hear about the problem your team keeps coming back to. A few lines are enough to get
            us talking.
          </p>
          <SignOff />
        </div>
        <div className={c.choices} role="group" aria-label="Start a conversation">
          {invitations.map(({ topic, title, detail, icon }) => (
            <button key={topic} type="button" aria-haspopup="dialog" onClick={() => invite(topic)}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
              <span>
                <strong>{topic === "question" && about ? "Ask about this article" : title}</strong>
                <span>
                  {topic === "question" && about ? "Which decision would you like to explore?" : detail}
                </span>
              </span>
              <Arrow />
            </button>
          ))}
        </div>
      </section>
      <footer className={c.footer}>
        <span className={c.credit}>
          <Mark /> © {new Date().getFullYear()} Yusuf Saka
        </span>
        <div>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <Arrow />
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub <Arrow />
          </a>
        </div>
        <a href="#top">
          Back to top{" "}
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M10 18V3m-7 7 7-7 7 7" />
          </svg>
        </a>
      </footer>
    </div>
  );
}
