import Link from "next/link";
import { notFound } from "next/navigation";
import ContactFooter from "@/app/_portfolio/ContactFooter";
import PortfolioShell from "@/app/_portfolio/PortfolioShell";
import { notes, noteUrl, relatedWork, type Note } from "@/app/_portfolio/notes";
import { github } from "@/app/_portfolio/work";
import { Experiment } from "@/app/_portfolio/Experiments";
import { MaskFigure } from "@/app/_portfolio/MaskFigure";
import c from "@/app/_portfolio/notes.module.css";
import lab from "@/app/_portfolio/projects.module.css";

type Props = PageProps<"/notes/[slug]">;
export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}
async function getNote({ params }: Props) {
  const { slug } = await params;
  return notes.find((note) => note.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const note = await getNote(props);
  return {
    title: note.title + " — Yusuf Saka",
    description: note.intro,
    alternates: { canonical: noteUrl(note) },
  };
}

const external = { target: "_blank", rel: "noopener noreferrer" };

function Body({ id }: { id: Note["id"] }) {
  switch (id) {
    case "paint":
      return (
        <>
          <MaskFigure />
          <h2>Where the score came from</h2>
          <p>
            In AR Car Customizer, you pick a colour and the camera shows the car in that finish. The model
            draws a mask over the pixels to repaint. The windows and wheels should stay as they are. The
            roof should change colour.
          </p>
          <p>
            I compared the mask with a set of reference labels. The score, called intersection over union,
            measures how much the two areas overlap. A score of 1.00 means they agree everywhere the test
            checks.
          </p>
          <p>
            An AI assistant had marked up six images with rectangles. Those rectangles covered about 18% of
            the pixels on average. None covered the missing roof. The test gave the same score whether the
            model painted it or left it alone.
          </p>
          <h2>Two tests, two winners</h2>
          <p>
            I trained a smaller model and ran both versions on 261 more images. On that set, the new model
            painted 7% of the areas it should have protected. The original painted 18%. On the six earlier
            scenes, the original kept those areas completely clear while the smaller model painted 9%.
          </p>
          <p>
            I’d tuned the original while looking at those six scenes. The system that taught the smaller
            model also supplied the labels for the larger test. Each comparison favoured a different model.
          </p>
          <h2>What I’d test next</h2>
          <p>
            I’d set aside fresh images before tuning either model and have people trace whole cars,
            including the roof and pillars. Then I’d check the video frame by frame. A roof that flickers
            between two colours is easy to spot on a phone and easy to miss in an average score.
          </p>
        </>
      );
    case "host":
      return (
        <>
          <h2>Two versions, one address</h2>
          <p>
            Imagine you’re looking at a desk on Abhieze while I ship an update. You follow a link to the
            room planner. If the router sends you to the new container before the app can answer, you could
            get a gateway error. The old version was working a second ago.
          </p>
          <p>
            For supported single-service apps, I gave AetherHost two deployment slots, blue and green. If
            blue is serving the site, my Go worker builds the new version in green. Both versions share a
            Traefik routing rule, so the address stays the same.
          </p>
          <table className={c.rollout}>
            <caption>Example rollout with blue serving the site</caption>
            <thead>
              <tr>
                <th scope="col">Green slot</th>
                <th scope="col">What the worker does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Starting</th>
                <td>Keeps blue running while it probes green.</td>
              </tr>
              <tr>
                <th scope="row">Check fails</th>
                <td>Removes green and leaves blue in place.</td>
              </tr>
              <tr>
                <th scope="row">Check passes</th>
                <td>Allows time for Traefik to pick up green, then retires blue.</td>
              </tr>
            </tbody>
          </table>
          <h2>The check can be wrong, too</h2>
          <p>
            A healthy app with no <code>/api/health</code> route can return a perfectly reasonable 404 at
            that address. If I forced every app to answer there, the router could take a working service out
            of rotation.
          </p>
          <p>
            So the worker only adds a recurring HTTP check to Traefik when the app specifies a valid path or
            the repository declares one. The deployment still has its own readiness check.
          </p>
          <p>
            I used <Link href="/#abhiezelimited">Abhieze</Link> in the{" "}
            <a href={github + "/AetherHost/blob/main/apps/agent-go/blue_green_test.go#L40"} {...external}>
              routing tests
            </a>
            . One test checks the generated configuration with and without a health path. Another checks
            that the platform address, custom domain and www address all reach the same router.
          </p>
          <h2>What it costs</h2>
          <p>
            Both versions need capacity during the handover. That’s a trade I can make for a single web
            service. AetherHost takes a different deployment path for WordPress and custom Compose projects.
          </p>
        </>
      );
    case "incident":
      return (
        <>
          <h2>A timeout is a symptom</h2>
          <p>
            Suppose checkout starts returning 504 errors just after a release. One Kubernetes pod looks
            unhealthy. Restarting it sounds reasonable. But what if every new pod loads the same broken
            configuration?
          </p>
          <p>
            I built SentinelOps AI to help an engineer investigate that question. A triage agent looks for
            similar incidents. A second agent checks live signals such as pod health, logs and deployment
            state. A third combines the evidence into a diagnosis and a proposed action.
          </p>
          <h2>Where I stopped the automation</h2>
          <p>
            The diagnosis workflow ends with a proposal. The interface shows the action and its target
            together, so the engineer can check which service would change. Try rejecting the restart below.
          </p>
          <div className={lab.experiment}>
            <Experiment id={id} />
          </div>
          <p>
            In the{" "}
            <a href={github + "/sentinelops-ai/blob/main/frontend/app.py"} {...external}>
              operator interface
            </a>
            , approval sends the action and target to a separate execution endpoint. Rejection returns a
            message without sending that request.
          </p>
          <p>
            Waiting for a person adds time to an incident. I’m happy to spend that time on a specific
            question an engineer can answer quickly. Does the proposed action address what the logs actually
            show?
          </p>
        </>
      );
    case "cache":
      return (
        <>
          <h2>One extra word, two model calls</h2>
          <p>
            My first cache used the exact text of a prompt as its key. Ask for a summary of the same leads
            twice, add “please” the second time, and the gateway would pay for two answers.
          </p>
          <p>
            I wanted it to recognise a paraphrase. I also wanted to avoid calling another remote service to
            decide whether I could skip a model call. The Node.js gateway now converts the text into a
            vector of 384 numbers locally. A Postgres function uses pgvector to look up the nearest stored
            question.
          </p>
          <h2>Similar wording can hide a different question</h2>
          <p>
            In the example below, the cache already knows how many orders shipped. Lower the threshold to
            0.90 and watch what happens to the question about delays. Then try 0.99.
          </p>
          <div className={lab.experiment}>
            <Experiment id={id} />
          </div>
          <h2>Why I chose 0.95</h2>
          <p>
            I looked at the prompts that crossed the threshold alongside the token usage and latency in my
            logs. At the lower setting, a question asking for a reason could get a factual description
            instead. At the higher setting, tiny wording changes sent useful matches back to the model.
          </p>
          <p>
            For this workload, 0.95 let me reuse more paraphrases while avoiding some costly mistakes. If I
            changed the embedding model or the kind of questions coming in, I’d check those borderline pairs
            again before keeping the same number.
          </p>
        </>
      );
  }
}

export default async function Reader(props: Props) {
  const note = await getNote(props);
  const work = relatedWork(note);
  const next = notes[(notes.indexOf(note) + 1) % notes.length];
  return (
    <PortfolioShell reader>
      <article className={c.reader}>
        <Link className={c.back} href="/#writing">
          ← Engineering notes
        </Link>
        <header>
          <div className={c.eyebrow}>
            {work.name} / {note.category}
          </div>
          <h1>{note.title}</h1>
          <p>{note.intro}</p>
        </header>
        <div className={c.readGrid}>
          <div className={c.prose}>
            <Body id={note.id} />
          </div>
          <aside aria-label="Related work">
            <div className={c.eyebrow}>Related project</div>
            <a className={c.workTitle} href={work.url}>
              {work.name} →
            </a>
            <a href={work.source} {...external}>
              {work.label} ↗
            </a>
            {note.id === "host" && <Link href="/#deployment-demo">Try the rollout demo →</Link>}
            {note.published && (
              <div className={c.original}>
                <div className={c.eyebrow}>{note.published.date}</div>
                <a href={note.published.url} {...external}>
                  Original article ↗
                </a>
              </div>
            )}
          </aside>
        </div>
        <footer>
          <Link href="/#writing">← All notes</Link>
          <a href={noteUrl(next)}>Next · {relatedWork(next).name} →</a>
        </footer>
      </article>
      <ContactFooter about={work.name} />
    </PortfolioShell>
  );
}
