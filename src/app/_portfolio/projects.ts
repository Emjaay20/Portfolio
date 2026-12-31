export const groups = ["All", "AI", "Research", "Systems"] as const;
export type Group = (typeof groups)[number];

export interface Project {
  id: "offline" | "paint" | "cache" | "health" | "incident" | "voice" | "address" | "access" | "chain";
  name: string;
  group: Exclude<Group, "All">;
  topic: string;
  stack: string;
  headline: string;
  decision: string;
  limit: string;
  repo: string;
  evidence: [string, string];
  demo?: string;
  related?: string;
}

export const projects: Project[] = [
  {
    id: "offline",
    name: "Africa Deep Tech Agent",
    group: "AI",
    topic: "Offline diagnostics",
    stack: "Python · llama.cpp · Qwen2.5 1.5B · 4-bit quantisation",
    headline: "Three offline agents, one shared model",
    decision:
      "How do you diagnose a service outage when the internet is down? I gave one small language model three jobs in sequence. It classifies the problem, searches local guides for a diagnosis and drafts a plan for a human to review.",
    limit:
      "The system peaked at about 2.1 GB of memory, well below my 8 GB limit. A full run took roughly 20 seconds on my development machine, with just six local guides to search.",
    repo: "africa-deep-tech-agent",
    evidence: ["Technical report", "blob/main/REPORT.md"],
  },
  {
    id: "paint",
    name: "AR Car Customizer",
    group: "Research",
    topic: "Computer vision",
    stack: "Unity · PyTorch · ONNX",
    headline: "Which pixels should change colour?",
    decision:
      "I wanted to change a car’s colour on camera while leaving the windows and wheels alone. I used three vision models to label 2,956 images, then trained a single model with 1.4 million parameters for 120 epochs.",
    limit:
      "The models that taught the student also labelled the 261 test images. That can flatter the student’s results. On six scenes used to tune the original model, the original did better.",
    repo: "ar-car-customizer",
    evidence: ["Benchmark tables", "blob/main/docs/BASELINE.md"],
  },
  {
    id: "cache",
    name: "Aether Control",
    group: "AI",
    topic: "Semantic caching",
    stack: "Node.js · pgvector · Transformers.js",
    headline: "When can two questions share an answer?",
    decision:
      "An exact match misses small changes in wording. I generate an embedding for each question in the Node.js gateway, then use pgvector to find similar prompts. Try lowering the threshold to see when the cache gets it wrong.",
    limit:
      "I set the gateway threshold to 0.95. Lowering it can save model calls, but two questions can sound similar and still need completely different answers.",
    repo: "Enterprise-Ai-Proxy",
    evidence: ["Gateway code", "blob/main/ai-gateway/src/controllers/gateway.controller.ts"],
    demo: "https://enterprise-ai-proxy.vercel.app",
  },
  {
    id: "health",
    name: "Remote patient monitoring",
    group: "Research",
    topic: "Postgraduate research",
    stack: "IoT · React · Node.js · Solidity",
    headline: "Can a forecast hold up on unseen readings?",
    decision:
      "For my postgraduate research, I built a dashboard that forecasts sensor readings using linear regression. I split the simulated data into 70% for training, 15% for validation and 15% for testing. Try changing the last three readings in this simplified example.",
    limit:
      "A straight line is easy to inspect, but it misses sudden changes. I tested the system with simulated data, so its accuracy with real patients remains unknown.",
    repo: "Final-Year-Project",
    evidence: ["Forecast code", "blob/master/client/src/scenes/prediction/index.tsx"],
  },
  {
    id: "incident",
    name: "SentinelOps AI",
    group: "AI",
    topic: "Incident response",
    stack: "LangGraph · FastAPI · Kubernetes",
    headline: "Who gets to restart a service?",
    decision:
      "I separated diagnosis from execution. The agent compares an alert with past incidents, checks logs and proposes a fix. An operator decides whether to apply it.",
    limit:
      "An approval step costs time. It also gives the engineer on call a chance to spot a wrong diagnosis before it affects a running service.",
    repo: "sentinelops-ai",
    evidence: ["Agent workflow", "blob/main/backend/graph.py"],
  },
  {
    id: "voice",
    name: "Voxa",
    group: "AI",
    topic: "Communication coaching",
    stack: "Next.js · TypeScript · Speech analysis",
    headline: "Can a speaker see what changed?",
    decision:
      "I designed a second attempt into the coaching flow. Voxa transcribes the recording, measures pace and filler words, then compares the next attempt against the first.",
    limit:
      "Pace is easy to calculate from words and duration. Confidence is a judgement. I keep the underlying speech metrics available so a speaker can check what changed.",
    repo: "Voxa-AI",
    evidence: ["Speech metrics", "blob/main/src/lib/intelligence/metrics.ts"],
    demo: "https://voxa-ai-beige.vercel.app",
  },
  {
    id: "address",
    name: "ResolveGrid × Trashify",
    group: "Systems",
    topic: "Address verification",
    stack: "Node.js · Redis GEO · FastAPI",
    headline: "Does a valid postcode locate a doorstep?",
    decision:
      "Our waste collection pilot needed a pickup point even when building-level verification was unavailable. I separated what Nigeria’s postcode service could confirm from what a resident supplied.",
    limit:
      "The pilot can confirm the postcode structure and administrative area. A resident’s pin is a useful pickup location, but the building still needs independent verification.",
    repo: "ResolveGrid",
    related: "Trashify",
    evidence: ["Pilot documentation", "https://github.com/Emjaay20/Trashify#current-pilot"],
  },
  {
    id: "access",
    name: "Keystone",
    group: "Systems",
    topic: "Identity & access",
    stack: "TypeScript · Next.js · MongoDB",
    headline: "One sign-in, separate permissions",
    decision:
      "I kept access rules in a standalone TypeScript package. I can test whether an organisation member has a grant for a particular product without starting the web app.",
    limit:
      "A shared service gives three products one consistent policy. It also concentrates responsibility, so the evaluator denies access by default and records permission changes.",
    repo: "keystone",
    evidence: ["Domain package", "tree/main/packages/domain"],
    demo: "https://keystone-web-lovat.vercel.app",
  },
  {
    id: "chain",
    name: "CertWatcher",
    group: "Systems",
    topic: "Certificate visualisation",
    stack: "TypeScript · React · Node.js",
    headline: "Who issued this site’s certificate?",
    decision:
      "I turned certificate records into a visual chain so a developer can follow the relationship between a site and each issuer. Select a link below to inspect its role.",
    limit:
      "The diagram explains the chain. A browser also checks the hostname, dates and trusted roots before accepting a certificate.",
    repo: "CertWatcher",
    evidence: ["Graph component", "blob/main/client/src/components/CertGraph.tsx"],
    demo: "https://cert-watcher.vercel.app",
  },
];

export function projectSlug(project: Project) {
  return project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
