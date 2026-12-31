import Link from "next/link";
import { noteUrl, notes, relatedWork, type Note } from "./notes";
import { MaskFigure } from "./MaskFigure";
import s from "./portfolio.module.css";
import c from "./notes.module.css";

function Story({ note, lead = false }: { note: Note; lead?: boolean }) {
  const work = relatedWork(note);
  return (
    <article className={lead ? c.cover : c.story}>
      {lead && <MaskFigure />}
      <div className={c.meta}>
        <a href={work.url} aria-label={"View " + work.name + " project"}>
          {work.name} <span aria-hidden="true">↗</span>
        </a>
        <span>{note.category}</span>
      </div>
      <h3>
        <a href={noteUrl(note)}>{note.title}</a>
      </h3>
      <p>{note.intro}</p>
      <a href={noteUrl(note)} className={c.more} aria-label={"Read note on " + work.name}>
        Read note <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

export function EngineeringNotes() {
  const [first, ...others] = notes;
  return (
    <section id="writing" className={s.section}>
      <div className={s.heading}>
        <h2>
          <small>03</small>Engineering notes
        </h2>
      </div>
      <div className={c.spread}>
        <Story note={first} lead />
        <div className={c.column}>
          {others.map((note) => (
            <Story key={note.id} note={note} />
          ))}
        </div>
      </div>
      <div className={c.archiveBar}>
        <p>Read full articles and write-ups on other projects I’ve built.</p>
        <Link href="/blog" className={c.archiveLink}>
          View all writing <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
