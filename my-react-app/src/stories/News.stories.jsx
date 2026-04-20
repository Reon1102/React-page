import News from "../components/News";

export default {
  title: "Sections/News",
  component: News,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Vertically stacked news cards with date, tag badge, title and description." } },
  },
};

export const Default = { name: "Default" };
