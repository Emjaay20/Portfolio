import { projects, projectSlug, type Project } from "./projects";
import { github } from "./work";

export type Note = {
  id: "paint" | "host" | "incident" | "cache";
  slug: string;
  title: string;
  intro: string;
  category: string;
  published?: { date: string; url: string };
};

export const notes: Note[] = [
  {
    id: "paint",
    slug: "the-missing-roof",
    title: "A perfect score, a missing roof",
    category: "Computer vision",
    intro:
      "My model scored 1.00 on the labelled pixels and still left the roof of an SUV unpainted. To understand why, I had to look at what the test left out.",
  },
  {
    id: "host",
    slug: "before-the-switch",
    title: "When is a deployment ready for traffic?",
    category: "Infrastructure",
    intro:
      "A container can be running while the app inside it is still starting. I keep the old version serving requests until the new one answers.",
  },
  {
    id: "incident",
    slug: "who-approves-the-restart",
    title: "Who gets to restart a service?",
    category: "Incident response",
    intro:
      "An AI agent can find a failing pod and suggest a restart. I put the decision to act in the hands of the engineer on call.",
    published: {
      date: "19 Jul 2026",
      url: "/blog/building-sentinelops-ai-automating-site-reliability-with-multi-agent-orchestration-on-qwen-cloud",
    },
  },
  {
    id: "cache",
    slug: "when-to-reuse-an-answer",
    title: "How close is close enough for a cache hit?",
    category: "Semantic caching",
    intro:
      "At 0.90, the cache confused “what” with “why”. At 0.99, a typo could cost another model call. Here’s how I settled on 0.95.",
    published: {
      date: "29 May 2026",
      url: "/blog/beyond-the-wrapper-building-a-semantic-cache-with-pgvector-to-cut-llm-costs-by-40",
    },
  },
];

export function noteFor(id: Project["id"] | "host") {
  return notes.find((note) => note.id === id);
}

export function noteUrl(note: Note) {
  return "/notes/" + note.slug;
}

export function relatedWork(note: Note) {
  if (note.id === "host")
    return {
      name: "AetherHost",
      url: "/#aetherhost",
      source: github + "/AetherHost/blob/main/apps/agent-go/blue_green.go#L203",
      label: "Deployment code",
    };
  const project = projects.find((p) => p.id === note.id)!;
  const [label, path] = project.evidence;
  return {
    name: project.name,
    url: "/?project=" + projectSlug(project) + "#projects",
    source: github + "/" + project.repo + "/" + path,
    label,
  };
}
