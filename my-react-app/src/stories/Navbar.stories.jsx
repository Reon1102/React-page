import Navbar from "../components/Navbar";

export default {
  title: "Layout/Navbar",
  component: Navbar,
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Sticky navbar with scroll-driven active state and responsive hamburger menu." } },
  },
};

export const Default = {
  name: "Desktop",
  render: () => (
    <div style={{ height: 120 }}>
      <Navbar />
    </div>
  ),
};

export const MobileViewport = {
  name: "Mobile (≤1024px)",
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: () => (
    <div style={{ height: 120 }}>
      <Navbar />
    </div>
  ),
};
