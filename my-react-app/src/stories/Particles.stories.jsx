import Particles from "../components/Particles";

export default {
  title: "Design System/Particles",
  component: Particles,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "100 background particles: 4 large (30–38px) and 96 small (2–15px). Speed ≈1cm/s. Each moves independently.",
      },
    },
  },
};

export const Default = {
  name: "Live particles",
  render: () => (
    <div style={{ position: "relative", width: "100vw", height: "100vh", background: "#F7F9FC", overflow: "hidden" }}>
      <Particles />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7280", fontSize: 14 }}>
        Background particles (fixed position)
      </div>
    </div>
  ),
};
