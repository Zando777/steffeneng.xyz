import { useEffect, useState } from "react";

const MouseGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-50 transition-opacity duration-300"
      style={{
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        opacity: 0.6,
      }}
    >
      {/* Outer glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: "300px",
          height: "300px",
          left: "-150px",
          top: "-150px",
          background:
            "radial-gradient(circle, hsla(192, 91%, 48%, 0.08) 0%, transparent 70%)",
        }}
      />
      {/* Inner glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: "100px",
          height: "100px",
          left: "-50px",
          top: "-50px",
          background:
            "radial-gradient(circle, hsla(192, 91%, 48%, 0.15) 0%, transparent 70%)",
        }}
      />
      {/* Center dot */}
      <div
        className="absolute rounded-full bg-primary/30"
        style={{
          width: "8px",
          height: "8px",
          left: "-4px",
          top: "-4px",
        }}
      />
    </div>
  );
};

export default MouseGlow;
