import App from "../App";

export default {
  title: "Integration/Full Page",
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Complete single-page render — all sections composed together." } },
  },
};

export const Default = {
  name: "All sections",
  render: () => <App />,
};
