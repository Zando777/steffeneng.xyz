import { useEffect, useRef } from "react";

interface CircuitPatternProps {
  className?: string;
  opacity?: number;
}

const CircuitPattern = ({ className = "", opacity = 0.1 }: CircuitPatternProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Animate the circuit paths with a flowing effect
    const paths = svg.querySelectorAll(".circuit-path");
    paths.forEach((path, index) => {
      const length = (path as SVGPathElement).getTotalLength();
      (path as SVGPathElement).style.strokeDasharray = `${length}`;
      (path as SVGPathElement).style.strokeDashoffset = `${length}`;
      (path as SVGPathElement).style.animation = `circuit-flow ${3 + index * 0.5}s ease-in-out ${index * 0.3}s infinite`;
    });
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes circuit-flow {
            0% { stroke-dashoffset: var(--path-length); opacity: 0; }
            20% { opacity: 1; }
            50% { stroke-dashoffset: 0; opacity: 1; }
            80% { opacity: 1; }
            100% { stroke-dashoffset: calc(var(--path-length) * -1); opacity: 0; }
          }
          @keyframes node-pulse {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.3); }
          }
          .circuit-node {
            animation: node-pulse 2s ease-in-out infinite;
          }
        `}
      </style>
      <svg
        ref={svgRef}
        className={`absolute inset-0 w-full h-full ${className}`}
        style={{ opacity }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(192, 91%, 48%)" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(192, 91%, 48%)" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(192, 91%, 48%)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal lines */}
        <path
          className="circuit-path"
          d="M 0 20 L 30 20 L 35 25 L 50 25"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "55" } as React.CSSProperties}
        />
        <path
          className="circuit-path"
          d="M 100 35 L 70 35 L 65 40 L 55 40"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "50" } as React.CSSProperties}
        />
        <path
          className="circuit-path"
          d="M 0 60 L 20 60 L 25 55 L 40 55 L 45 60 L 60 60"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "65" } as React.CSSProperties}
        />
        <path
          className="circuit-path"
          d="M 100 75 L 80 75 L 75 70 L 60 70"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "45" } as React.CSSProperties}
        />

        {/* Vertical lines */}
        <path
          className="circuit-path"
          d="M 25 0 L 25 15 L 30 20 L 30 35"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "45" } as React.CSSProperties}
        />
        <path
          className="circuit-path"
          d="M 75 100 L 75 85 L 70 80 L 70 65"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "45" } as React.CSSProperties}
        />
        <path
          className="circuit-path"
          d="M 50 0 L 50 20 L 55 25 L 55 45"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "55" } as React.CSSProperties}
        />
        <path
          className="circuit-path"
          d="M 85 0 L 85 25 L 80 30 L 80 50"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "60" } as React.CSSProperties}
        />
        <path
          className="circuit-path"
          d="M 15 100 L 15 80 L 20 75 L 20 55"
          stroke="url(#circuit-gradient)"
          strokeWidth="0.3"
          fill="none"
          style={{ "--path-length": "55" } as React.CSSProperties}
        />

        {/* Circuit nodes */}
        <circle className="circuit-node" cx="30" cy="20" r="1" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "0s" }} />
        <circle className="circuit-node" cx="50" cy="25" r="1" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "0.3s" }} />
        <circle className="circuit-node" cx="65" cy="40" r="1" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "0.6s" }} />
        <circle className="circuit-node" cx="25" cy="55" r="1" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "0.9s" }} />
        <circle className="circuit-node" cx="45" cy="60" r="1" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "1.2s" }} />
        <circle className="circuit-node" cx="75" cy="70" r="1" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "1.5s" }} />
        <circle className="circuit-node" cx="55" cy="25" r="0.8" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "1.8s" }} />
        <circle className="circuit-node" cx="80" cy="30" r="0.8" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "2.1s" }} />
        <circle className="circuit-node" cx="20" cy="75" r="0.8" fill="hsl(192, 91%, 48%)" style={{ animationDelay: "2.4s" }} />
      </svg>
    </>
  );
};

export default CircuitPattern;
