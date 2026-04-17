import Careers from "../components/Careers";

export default {
  title: "Sections/Careers",
  component: Careers,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "2×2 grid of job cards with employment-type tags and CTA button." } },
  },
};

export const Default = { name: "Desktop (2 columns)" };

export const Mobile = {
  name: "Mobile (1 column)",
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
