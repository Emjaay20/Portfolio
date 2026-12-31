"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { ContactRequest } from "./contact";
import ContactDialog from "./ContactDialog";
import s from "./portfolio.module.css";

const ContactModalContext = createContext<(request?: ContactRequest) => void>(() => {});

export function useContactModal() {
  return useContext(ContactModalContext);
}

const nav = ["About", "Products", "Projects", "Writing"];

// Keep the server and the visitor on the same calendar year around midnight.
const abujaYear = new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: "Africa/Lagos" });

export function AbujaYear() {
  return abujaYear.format(new Date());
}

export function AbujaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return <span>Abuja, NG{time && " · " + time + " WAT"}</span>;
}

export function Mark() {
  return (
    <svg width="20" height="19" viewBox="0 0 80 74" fill="currentColor" aria-hidden="true">
      <path d="M0 3H20L40 25 60 3H80L40 46Z" />
      <path d="M1 20L32 53V72L1 39ZM79 20L48 53V72L79 39Z" />
    </svg>
  );
}

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d={down ? "M10 2v15M3 10l7 7 7-7" : "M4 16 16 4M4 4h12v12"} />
    </svg>
  );
}

function Theme() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      aria-hidden="true"
    >
      <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
    </svg>
  );
}

export default function PortfolioShell({
  children,
  reader = false,
}: {
  children: ReactNode;
  reader?: boolean;
}) {
  const home = reader ? "/" : "";
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(reader ? "writing" : "about");
  const menu = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    if (reader) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter((section) => section.getBoundingClientRect().top <= 115).pop();
      setActive(atEnd ? "contact" : (current?.id ?? "about"));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reader]);
  useEffect(() => {
    if (!open) return;
    navigation.current?.querySelector("a")?.focus({ preventScroll: true });
    function dismiss(event: Event) {
      const target = event.target;
      if (
        target instanceof Node &&
        !navigation.current?.contains(target) &&
        !menu.current?.contains(target)
      )
        setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  const [contactOpen, setContactOpen] = useState(false);
  const [request, setRequest] = useState<ContactRequest>({ topic: "general" });
  const openContact = useCallback((request: ContactRequest = { topic: "general" }) => {
    setRequest(request);
    setOpen(false);
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => {
    setContactOpen(false);
  }, []);
  useEffect(() => {
    const id = requestAnimationFrame(() => setDark(localStorage.getItem("ys-preview-theme") === "dark"));
    return () => cancelAnimationFrame(id);
  }, []);
  function toggle() {
    setDark(!dark);
    localStorage.setItem("ys-preview-theme", dark ? "light" : "dark");
  }
  return (
    <ContactModalContext.Provider value={openContact}>
      <div
        className={s.site}
        data-dark={dark}
        id="top"
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <header className={s.header}>
          <div className={s.wrap}>
            <a href={home + "#top"} className={s.brand} onClick={() => setOpen(false)}>
              <Mark />
              Yusuf Saka
            </a>
            <nav ref={navigation} id="ys-nav" aria-label="Main" data-open={open}>
              {nav.map((n) => (
                <a
                  key={n}
                  aria-current={active === n.toLowerCase() ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  href={reader && n === "Writing" ? "/blog" : home + "#" + n.toLowerCase()}
                >
                  {n}
                </a>
              ))}
            </nav>
            <div className={s.tools}>
              <button
                id="ys-theme"
                className={s.icon}
                aria-label={dark ? "Use light theme" : "Use dark theme"}
                onClick={toggle}
              >
                {dark ? <span aria-hidden="true">☼</span> : <Theme />}
              </button>
              <button
                type="button"
                className={s.contact}
                data-active={active === "contact"}
                aria-haspopup="dialog"
                onClick={() => openContact()}
              >
                Get in touch <Arrow />
              </button>
              <button
                ref={menu}
                className={s.menu}
                onClick={() => setOpen(!open)}
                aria-controls="ys-nav"
                aria-expanded={open}
                aria-label="Toggle navigation"
              >
                <svg
                  width="23"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d={open ? "M4 3l15 16M4 19L19 3" : "M1 8h21M1 15h21"} />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {children}
        <ContactDialog request={request} open={contactOpen} onClose={closeContact} />
      </div>
    </ContactModalContext.Provider>
  );
}
