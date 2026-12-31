"use client";

import { useActionState, useCallback, useEffect, useId, useRef, useState } from "react";
import { submitContact } from "@/lib/actions/contact";
import { linkedin, topics, type ContactRequest } from "./contact";
import { github } from "./work";
import s from "./portfolio.module.css";

const external = { target: "_blank", rel: "noopener noreferrer" };

let cachedDisplayTransitionSupport: boolean | undefined;

function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) return cachedDisplayTransitionSupport;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  // Read the initial style before changing display so the browser starts the transition.
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

type Feedback = { success: boolean; error?: string; topic?: string };

function ContactFormFields({
  request,
  draft,
  onDraft,
  onClose,
  onReset,
}: {
  request: ContactRequest;
  draft: string;
  onDraft: (text: string) => void;
  onClose: () => void;
  onReset: () => void;
}) {
  const { topic, about } = request;
  const copy = topics[topic];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [result, action, isPending] = useActionState(
    async (_previous: Feedback, data: FormData): Promise<Feedback> => {
      const text = String(data.get("message") ?? "").trim();
      if (!text) return { topic, success: false, error: "Please write a short message before sending." };
      const context = about ? copy.label + " about " + about : copy.label;
      if (topic !== "general") data.set("message", "[" + context + "]\n\n" + text);
      try {
        const response = await submitContact({ success: false }, data);
        if (response.success) onDraft("");
        return { ...response, topic };
      } catch {
        return {
          topic,
          success: false,
          error: "Your message didn’t go through. Your draft is still here. Please try again.",
        };
      }
    },
    { success: false },
  );
  const state = result.topic === topic ? result : { success: false, error: "" };
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const errorId = useId();

  if (state.success) {
    return (
      <div className={s.contactSuccess} role="status" aria-live="polite">
        <div className={s.successMark} aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
          >
            <path d="M4 10.5 8.2 14.5 16 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 id="contact-dialog-title" className={s.contactTitle}>
          Thanks{name.trim() ? ", " + name.trim().split(/\s+/)[0] : ""}
          <em>.</em>
        </h2>
        <p className={s.contactLead}>
          I’ve received your message. I’ll use {email.trim()} to get back to you.
        </p>
        <div className={s.contactSuccessActions}>
          <button type="button" className={s.primary} onClick={onClose} autoFocus>
            Close
          </button>
          <button type="button" className={s.textAction} onClick={onReset}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <h2 id="contact-dialog-title" className={s.contactTitle}>
        {copy.heading} <em>{copy.emphasis}</em>
      </h2>
      <p className={s.contactLead}>
        {about ? (
          <>
            What would you like to know about <strong>{about}</strong>?
          </>
        ) : (
          copy.prompt
        )}
      </p>

      <form action={action} className={s.contactForm} aria-labelledby="contact-dialog-title">
        <div className={s.honeypot} aria-hidden="true">
          <label htmlFor="contact-gotcha">Leave this field empty</label>
          <input id="contact-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className={s.field}>
          <label htmlFor={nameId}>
            Name <span className={s.optional}>(optional)</span>
          </label>
          <input
            id={nameId}
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Your name"
            maxLength={100}
            disabled={isPending}
            autoFocus
          />
        </div>

        <div className={s.field}>
          <label htmlFor={emailId}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={emailId}
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="you@company.com"
            aria-describedby={state.error ? errorId : undefined}
            disabled={isPending}
          />
        </div>

        <div className={s.field}>
          <label htmlFor={messageId}>
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows={4}
            placeholder={copy.example}
            value={draft}
            onChange={(e) => onDraft(e.target.value)}
            aria-describedby={state.error ? errorId : undefined}
            disabled={isPending}
          />
        </div>

        {state.error ? (
          <div id={errorId} className={s.contactError} role="alert">
            {state.error}
          </div>
        ) : null}

        <div className={s.contactFooter}>
          <button type="submit" className={s.primary} disabled={isPending}>
            {isPending ? "Sending…" : "Send message"}
            <span aria-hidden="true">{isPending ? "" : "→"}</span>
          </button>

          <div className={s.contactAlt}>
            <a href={linkedin} {...external}>
              LinkedIn ↗
            </a>
            <a href={github} {...external}>
              GitHub ↗
            </a>
          </div>
        </div>
      </form>
    </>
  );
}

export default function ContactDialog({
  request,
  open,
  onClose,
}: {
  request: ContactRequest;
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [formKey, setFormKey] = useState(0);
  // Keep unsent drafts in memory only, even when a different topic is submitted.
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const closingRef = useRef(false);

  const animateClose = useCallback(async () => {
    const dialog = ref.current;
    if (!dialog || !dialog.open || closingRef.current) return;
    closingRef.current = true;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 350)),
        ]);
      }
      dialog.removeAttribute("data-closing");
    }

    dialog.close();
    closingRef.current = false;
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.removeAttribute("data-closing");
      closingRef.current = false;
      dialog.showModal();
      const sheet = dialog.querySelector("." + s.contactSheet);
      if (sheet) sheet.scrollTop = 0;
      dialog.querySelector<HTMLElement>('input[name="name"]')?.focus();
    } else if (!open && dialog.open) {
      void animateClose();
    }
  }, [open, animateClose]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      if (dialog.querySelector('[role="status"]')) setFormKey((k) => k + 1);
      onClose();
    };

    const handleCancel = (event: Event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void animateClose();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    // Light-dismiss pointer fallback for browsers without <dialog closedby="any">
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        void animateClose();
      }
      pressedOutside = false;
    };

    const needsLightDismissFallback = !("closedBy" in HTMLDialogElement.prototype);
    if (needsLightDismissFallback) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      if (needsLightDismissFallback) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, [onClose, animateClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="contact-dialog-title"
      className={s.contactDialog}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className={s.contactStripe} aria-hidden="true" />
      <div className={s.contactSheet}>
        <div className={s.contactTop}>
          <span className={s.mono}>
            <i />
            {topics[request.topic].label} <b /> <span>Abuja, NG</span>
          </span>
          <button
            type="button"
            className={s.icon}
            onClick={() => void animateClose()}
            aria-label="Close contact dialog"
          >
            ×
          </button>
        </div>

        <ContactFormFields
          request={request}
          draft={drafts[request.topic] ?? ""}
          onDraft={(text) => setDrafts((previous) => ({ ...previous, [request.topic]: text }))}
          key={formKey}
          onClose={() => void animateClose()}
          onReset={() => setFormKey((k) => k + 1)}
        />
      </div>
    </dialog>
  );
}
