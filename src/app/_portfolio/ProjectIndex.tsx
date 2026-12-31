"use client";

import { useState, useRef } from "react";
import { Experiment } from "./Experiments";
import { projects, groups, type Group, type Project } from "./projects";
import { github } from "./work";
import { noteFor, noteUrl } from "./notes";
import { projectSlug } from "./projects";
import s from "./portfolio.module.css";
import c from "./projects.module.css";

const glyphs: Record<Project["id"], string> = {
  offline: "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  paint: "M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M6 12l2-4h8l2 4v4H6zM6 12h12m-10 4v1m8-1v1",
  cache: "M3 3h6v6H3zM15 15h6v6h-6zM4 13v4l4 3h3m1-15h4l4 3v4m-10 2 4-4",
  health: "M2 12h5l3-9 4 18 3-9h5",
  incident: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6",
  voice: "M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4",
  address: "M3 6 9 3l6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15",
  access: "M13 9a5 5 0 1 0-5 5l8 8 5-5-3-3-2 2-3-3 2-2zM7 8h1",
  chain: "M10 3h4v5h-4zM3 16h5v5H3zM16 16h5v5h-5zM12 8v4m-7 4v-4h14v4",
};
const external = { target: "_blank", rel: "noopener noreferrer" };

function ProjectPanel({ project }: { project: Project }) {
  const source = github + "/" + project.repo;
  const [label, path] = project.evidence;
  const note = noteFor(project.id);
  return (
    <article className={c.panel} id="project-study" aria-labelledby="project-question">
      <div className={c.byline}>
        {project.group} <span>/</span> <span className={c.name}>{project.name}</span>
        <span className={c.topic}>{project.topic}</span>
      </div>
      <h3 id="project-question">{project.headline}</h3>
      <p>{project.decision}</p>
      <div className={c.experiment}>
        <Experiment id={project.id} />
      </div>
      <h4>Trade-offs &amp; limits</h4>
      <p>{project.limit}</p>
      <div className={c.stack}>{project.stack}</div>
      <div className={c.links}>
        <a href={path.startsWith("https:") ? path : source + "/" + path} {...external}>
          {label} ↗
        </a>
        <a href={source} {...external}>
          {project.related ? "ResolveGrid" : "Source code"} ↗
        </a>
        {project.related && (
          <a href={github + "/" + project.related} {...external}>
            {project.related} ↗
          </a>
        )}
        {note && <a href={noteUrl(note)}>Engineering note →</a>}
        {project.demo && (
          <a href={project.demo} {...external}>
            Open demo ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default function ProjectIndex({ initialProject }: { initialProject?: string }) {
  const [group, changeGroup] = useState<Group>("All");
  const [id, select] = useState(
    () => (projects.find((p) => projectSlug(p) === initialProject) ?? projects[0]).id,
  );
  const section = useRef<HTMLElement>(null);
  const list = projects.filter((p) => group === "All" || p.group === group);
  const index = Math.max(
    list.findIndex((p) => p.id === id),
    0,
  );
  const project = list[index];

  function pick(next: Project) {
    select(next.id);
    const url = new URL(window.location.href);
    url.searchParams.set("project", projectSlug(next));
    url.hash = "projects";
    window.history.replaceState(null, "", url);
    // Keep the start of the case study visible when selecting a low row on a short display.
    if (section.current && section.current.getBoundingClientRect().top < -60)
      section.current.scrollIntoView({ block: "start" });
  }

  return (
    <section ref={section} id="projects" className={s.section}>
      <div className={s.heading}>
        <h2>
          <small>02</small>Personal projects
        </h2>
        <div className={s.filters} role="group" aria-label="Filter projects">
          {groups.map((name) => (
            <button
              key={name}
              onClick={() => {
                changeGroup(name);
                if (name !== "All" && name !== project.group) pick(projects.find((p) => p.group === name)!);
              }}
              aria-pressed={group === name}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <span aria-live="polite" className="sr-only">
        {project.name}. {project.headline}
      </span>
      <div className={c.layout}>
        <div className={c.sidebar}>
          <div className={c.index} role="group" aria-label="Choose a personal project">
            {list.map((item) => (
              <button
                key={item.id}
                aria-controls="project-study"
                aria-pressed={item === project}
                onClick={() => pick(item)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d={glyphs[item.id]} />
                </svg>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.topic}</small>
                </span>
                <span aria-hidden="true">{item === project ? "→" : "›"}</span>
              </button>
            ))}
          </div>
          <a
            className={c.moreGithub}
            href={github + "?tab=repositories"}
            {...external}
          >
            <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.23 1.88.88 2.34.67.07-.52.28-.88.51-1.08-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.55.74.55 1.5v2.18c0 .22.14.46.55.39A8 8 0 0 0 8 0Z" />
            </svg>
            <span>View more projects on GitHub</span>
            <span className={c.moreArrow} aria-hidden="true">↗</span>
          </a>
        </div>
        <div className={c.mobile}>
          <select
            aria-label="Choose a personal project"
            value={index}
            onChange={(e) => pick(list[Number(e.target.value)])}
          >
            {list.map((item, i) => (
              <option key={item.id} value={i}>
                {item.name}
              </option>
            ))}
          </select>
          <div className={c.pager}>
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => pick(list[(index + list.length - 1) % list.length])}
            >
              ←
            </button>
            <span>
              {index + 1} of {list.length}
            </span>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => pick(list[(index + 1) % list.length])}
            >
              →
            </button>
          </div>
        </div>
        <ProjectPanel project={project} key={project.id} />
        <a
          className={c.moreGithubMobile}
          href={github + "?tab=repositories"}
          {...external}
        >
          <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.23 1.88.88 2.34.67.07-.52.28-.88.51-1.08-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.55.74.55 1.5v2.18c0 .22.14.46.55.39A8 8 0 0 0 8 0Z" />
          </svg>
          <span>View more projects on GitHub</span>
          <span className={c.moreArrow} aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
