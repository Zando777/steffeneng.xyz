import { useEffect, useRef, useCallback } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const LorenzAttractor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Point3D[]>([]);
  const animationRef = useRef<number>();
  const rotationRef = useRef({ x: 0.5, y: 0 });
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  // Lorenz system parameters
  const sigma = 10;
  const rho = 28;
  const beta = 8 / 3;
  const dt = 0.005;

  const initPoints = useCallback(() => {
    // Initialise multiple trajectories with slightly different starting conditions
    const trajectories: Point3D[][] = [];
    const numTrajectories = 3;

    for (let t = 0; t < numTrajectories; t++) {
      const points: Point3D[] = [];
      let x = 1 + t * 0.01;
      let y = 1;
      let z = 1;

      // Pre-compute trajectory
      for (let i = 0; i < 3000; i++) {
        const dx = sigma * (y - x);
        const dy = x * (rho - z) - y;
        const dz = x * y - beta * z;

        x += dx * dt;
        y += dy * dt;
        z += dz * dt;

        points.push({ x, y, z });
      }
      trajectories.push(points);
    }

    return trajectories;
  }, []);

  const trajectoriesRef = useRef<Point3D[][]>([]);
  const currentIndexRef = useRef(0);

  const project = useCallback(
    (point: Point3D, width: number, height: number, rotation: { x: number; y: number }) => {
      // Apply rotation
      const cosX = Math.cos(rotation.x);
      const sinX = Math.sin(rotation.x);
      const cosY = Math.cos(rotation.y);
      const sinY = Math.sin(rotation.y);

      // Rotate around X axis
      let y1 = point.y * cosX - point.z * sinX;
      let z1 = point.y * sinX + point.z * cosX;

      // Rotate around Y axis
      let x1 = point.x * cosY + z1 * sinY;
      let z2 = -point.x * sinY + z1 * cosY;

      // Project to 2D with perspective
      const scale = 8;
      const perspective = 100 / (100 + z2);

      return {
        x: width / 2 + x1 * scale * perspective,
        y: height / 2 - y1 * scale * perspective,
        z: z2,
        opacity: Math.max(0.2, Math.min(1, (z2 + 50) / 100)),
      };
    },
    []
  );

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;

    // Clear with fade effect for trails
    ctx.fillStyle = "rgba(0, 0, 0, 0.03)";
    ctx.fillRect(0, 0, width, height);

    // Update rotation based on mouse or auto-rotate
    if (mouseRef.current.active) {
      rotationRef.current.y += (mouseRef.current.x / width - 0.5) * 0.02;
      rotationRef.current.x += (mouseRef.current.y / height - 0.5) * 0.02;
    } else {
      rotationRef.current.y += 0.002;
    }

    const rotation = rotationRef.current;
    const trajectories = trajectoriesRef.current;

    // Draw trajectories
    const colors = [
      "hsla(192, 91%, 48%, ",
      "hsla(180, 91%, 48%, ",
      "hsla(210, 91%, 48%, ",
    ];

    trajectories.forEach((trajectory, tIndex) => {
      const maxIndex = Math.min(currentIndexRef.current, trajectory.length);
      const startIndex = Math.max(0, maxIndex - 500);

      ctx.beginPath();
      let firstPoint = true;

      for (let i = startIndex; i < maxIndex; i++) {
        const point = trajectory[i];
        const projected = project(point, width, height, rotation);
        const age = (i - startIndex) / (maxIndex - startIndex);

        if (firstPoint) {
          ctx.moveTo(projected.x, projected.y);
          firstPoint = false;
        } else {
          ctx.lineTo(projected.x, projected.y);
        }
      }

      ctx.strokeStyle = `${colors[tIndex]}${0.6})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw current point as glowing dot
      if (maxIndex > 0 && maxIndex < trajectory.length) {
        const currentPoint = trajectory[maxIndex - 1];
        const projected = project(currentPoint, width, height, rotation);

        const gradient = ctx.createRadialGradient(
          projected.x,
          projected.y,
          0,
          projected.x,
          projected.y,
          10
        );
        gradient.addColorStop(0, `${colors[tIndex]}1)`);
        gradient.addColorStop(0.5, `${colors[tIndex]}0.5)`);
        gradient.addColorStop(1, `${colors[tIndex]}0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(projected.x, projected.y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Increment animation
    currentIndexRef.current += 2;
    if (currentIndexRef.current > 3000) {
      currentIndexRef.current = 0;
      ctx.clearRect(0, 0, width, height);
    }

    animationRef.current = requestAnimationFrame(animate);
  }, [project]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    handleResize();
    trajectoriesRef.current = initPoints();

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initPoints, animate]);

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full bg-black/20 rounded-lg cursor-move"
      />
      <div className="absolute bottom-2 left-2 text-xs text-muted-foreground/60">
        Lorenz Attractor - Drag to rotate
      </div>
    </div>
  );
};

export default LorenzAttractor;
