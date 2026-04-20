import Services from "../components/Services";

export default {
  title: "Sections/Services",
  component: Services,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "3-column service cards. Stays 3-col until 450px breakpoint." } },
  },
};

export const Default = { name: "Desktop (3 columns)" };

export const Tablet = {
  name: "Tablet (stays 3 columns)",
  parameters: { viewport: { defaultViewport: "tablet" } },
};

export const Mobile = {
  name: "Mobile ≤450px (1 column)",
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
