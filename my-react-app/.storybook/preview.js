import "../src/style/base.css";
import "../src/style/layout.css";
import "../src/style/components.css";

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#F7F9FC" },
        { name: "white", value: "#FFFFFF" },
        { name: "dark",  value: "#0f172a" },
      ],
    },
    a11y: { test: "todo" },
  },
};

export default preview;
