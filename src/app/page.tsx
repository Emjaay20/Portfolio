import { after } from "next/server";
import { logEvent } from "@/lib/analytics";
import Portfolio from "./_portfolio/Portfolio";

export const metadata = {
  title: "Yusuf Saka — Software Engineer in Abuja",
  description:
    "I build cloud platforms, AI shopping assistants and commerce software. Explore live products, engineering notes and research by Yusuf Saka.",
  alternates: { canonical: "/" },
};

export default async function Home({ searchParams }: PageProps<"/">) {
  const { project } = await searchParams;
  after(() => logEvent("page_view", "/"));
  return <Portfolio initialProject={typeof project === "string" ? project : undefined} />;
}
