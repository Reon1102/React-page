import Portfolio from "../components/Portfolio";

export default {
  title: "Sections/Portfolio",
  component: Portfolio,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "3 portfolio cards with floating animation. Collapses to 1-col at 450px." } },
  },
};

export const Default = { name: "Desktop (3 columns)" };

export const Mobile = {
  name: "Mobile ≤450px (1 column)",
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
