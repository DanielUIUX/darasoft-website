/** How a project runs, shown on the homepage and on the Services page. */
export const processSteps = [
  {
    title: "Conversation",
    text: "We listen to what you need, look at what you already have and agree on what the first version should do.",
    result: "A written scope and proposal.",
  },
  {
    title: "Design",
    text: "We map the user journeys and design the key screens as a prototype you can click through before any code is written.",
    result: "A clickable prototype.",
  },
  {
    title: "Development",
    text: "We build in stages and show you working software along the way, so changes happen early, when they are cheap.",
    result: "A test version you can use.",
  },
  {
    title: "Launch",
    text: "We launch the product and check that everything works. After that we can look after it, through a maintenance subscription.",
    result: "The live product.",
  },
] as const;
