// Site-wide content. Every placeholder is marked with TODO.

const linkedIn = "https://www.linkedin.com/in/mdshaonimran";

export const site = {
  name: "Shaon Hossain",
  url: "https://shaon.me",
  description: "Shaon Hossain builds reliable software and large-scale distributed systems.",

  // Where the "Let's talk" button goes.
  contact: linkedIn,

  // TODO: [placeholder] Replace the focus areas; point each link at a post or page about it.
  focusAreas: [
    { label: "[focus area one]", href: "/blog/designing-for-failure" },
    { label: "[focus area two]", href: "/blog/idempotency-keys" },
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/shaon" },
    { label: "X", href: "https://x.com/mdshaonimran" },
    { label: "LinkedIn", href: linkedIn },
  ],
};
