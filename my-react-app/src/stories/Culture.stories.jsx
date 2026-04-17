import Culture from "../components/Culture";

export default {
  title: "Sections/Culture",
  component: Culture,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "4 pastel culture blocks in one row on desktop. Text sits below each block. Collapses at 500px." } },
  },
};

export const Desktop = { name: "Desktop (4 columns)" };

export const Tablet = {
  name: "Tablet (2 columns)",
  parameters: { viewport: { defaultViewport: "tablet" } },
};

export const Mobile = {
  name: "Mobile ≤500px (1 column)",
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
