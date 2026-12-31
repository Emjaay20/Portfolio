export const linkedin = "https://www.linkedin.com/in/yusuf-saka/";

export const topics = {
  general: {
    label: "Direct message",
    heading: "Send me a",
    emphasis: "note.",
    prompt: "What’s on your mind? If it’s easier, start with the bit you’re still figuring out.",
    example: "Hi Yusuf, I wanted to talk to you about…",
  },
  role: {
    label: "Job opportunity",
    heading: "Tell me about",
    emphasis: "the role.",
    prompt:
      "What would you want me to tackle in my first few months? A link to the job description is welcome too.",
    example: "Hi Yusuf, we’re looking for someone to…",
  },
  project: {
    label: "Project enquiry",
    heading: "What do you want to",
    emphasis: "build?",
    prompt: "Who is it for, and what’s getting in their way today? A rough idea is enough.",
    example: "Hi Yusuf, we’re building a way for people to…",
  },
  question: {
    label: "Question",
    heading: "What made you",
    emphasis: "curious?",
    prompt: "If a project or note caught your eye, tell me which part you’d like to dig into.",
    example: "Hi Yusuf, I was wondering how you…",
  },
};
export type ContactTopic = keyof typeof topics;
export type ContactRequest = { topic: ContactTopic; about?: string };
