import CeoMessage from "../components/CeoMessage";

export default {
  title: "Sections/CeoMessage",
  component: CeoMessage,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Two-column CEO section: profile card (left) + message card with SVG quote marks (right)." } },
  },
};

export const Default = { name: "Desktop (2 columns)" };

export const Mobile = {
  name: "Mobile (stacked)",
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
