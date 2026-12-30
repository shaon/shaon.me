// Site-wide content.

const linkedIn = "https://www.linkedin.com/in/mdshaonimran";

export const site = {
  name: "Shaon Hossain",
  url: "https://shaon.me",
  description: "Shaon Hossain builds reliable software and large-scale distributed systems.",

  // Where the "Let's talk" button goes.
  contact: linkedIn,

  // The two topics named in the intro, each highlighted.
  focusAreas: ["AI/ML infrastructure", "platform engineering"] as const,

  socials: [
    { label: "GitHub", href: "https://github.com/shaon" },
    { label: "X", href: "https://x.com/mdshaonimran" },
    { label: "LinkedIn", href: linkedIn },
  ],
};
