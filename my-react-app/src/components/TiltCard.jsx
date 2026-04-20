import { useRef } from "react";

export default function TiltCard({ children, className = "card", style = {}, onClick }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;
    // Tilt ±6deg, slight Z-rotation ±1.5deg based on horizontal position
    const rotateY  =  ((x - cx) / cx) * 6;
    const rotateX  = -((y - cy) / cy) * 6;
    const rotateZ  =  ((x - cx) / cx) * 1.5;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) translateY(-12px) scale(1.05)`;
    el.style.boxShadow = "0 32px 64px rgba(47,107,255,0.22), 0 12px 32px rgba(0,0,0,0.13)";
    el.style.zIndex = "10";
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.boxShadow = "";
    el.style.zIndex = "";
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, transition: "transform 0.2s ease, box-shadow 0.2s ease", willChange: "transform" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
