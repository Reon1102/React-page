import Contact from "../components/Contact";

export default {
  title: "Sections/Contact",
  component: Contact,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Contact form card with transparent inputs, focus glow, and gradient submit button." } },
  },
};

export const Default = { name: "Default" };

export const Mobile = {
  name: "Mobile",
  parameters: { viewport: { defaultViewport: "mobile1" } },
};
