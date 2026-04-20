import {
  Logo, WebIcon, MobileIcon, AiIcon, EyeIcon,
  TargetIcon, StarIcon, HeartIcon, RocketIcon,
  BuildingIcon, PinIcon, BriefcaseIcon,
} from "../components/Icons";

export default {
  title: "Design System/Icons",
  parameters: { layout: "centered" },
};

const Row = ({ children }) => (
  <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
    {children}
  </div>
);

const Box = ({ label, children }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    {children}
    <span style={{ fontSize: 11, color: "#6B7280" }}>{label}</span>
  </div>
);

export const LogoSizes = {
  name: "Logo — sizes",
  render: () => (
    <Row>
      {[24, 32, 48, 56, 72, 96].map((s) => (
        <Box key={s} label={`${s}px`}><Logo size={s} /></Box>
      ))}
    </Row>
  ),
};

export const ServiceIcons = {
  name: "Service Icons",
  render: () => (
    <Row>
      <Box label="🌐 Web"><WebIcon size={40} color="#2F6BFF" /></Box>
      <Box label="📱 Mobile"><MobileIcon size={40} color="#2F6BFF" /></Box>
      <Box label="🧠 AI"><AiIcon size={40} color="#2F6BFF" /></Box>
    </Row>
  ),
};

export const MissionIcons = {
  name: "Mission Icons",
  render: () => (
    <div style={{ background: "#2F6BFF", padding: 32, borderRadius: 16, display: "flex", gap: 24 }}>
      <Box label="🎯 Target"><TargetIcon size={40} color="#fff" /></Box>
      <Box label="⭐ Star"><StarIcon size={40} color="#fff" /></Box>
      <Box label="❤️ Heart"><HeartIcon size={40} color="#fff" /></Box>
      <Box label="🚀 Rocket"><RocketIcon size={40} color="#fff" /></Box>
    </div>
  ),
};

export const VisionIcon = {
  name: "Vision — Eye",
  render: () => <EyeIcon size={48} color="#2F6BFF" />,
};

export const InfoIcons = {
  name: "CEO Info Icons",
  render: () => (
    <Row>
      <Box label="Building"><BuildingIcon size={20} color="#6B7280" /></Box>
      <Box label="Pin"><PinIcon size={20} color="#6B7280" /></Box>
      <Box label="Briefcase"><BriefcaseIcon size={20} color="#6B7280" /></Box>
    </Row>
  ),
};

export const ColorVariants = {
  name: "Icon — color variants",
  render: () => (
    <Row>
      {["#2F6BFF", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"].map((c) => (
        <Box key={c} label={c}><WebIcon size={32} color={c} /></Box>
      ))}
    </Row>
  ),
};
