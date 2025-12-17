import { useEffect, useRef, useCallback } from "react";

interface PendulumState {
  theta1: number;
  theta2: number;
  omega1: number;
  omega2: number;
}

const DoublePendulum = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const statesRef = useRef<PendulumState[]>([]);
  const trailsRef = useRef<{ x: number; y: number }[][]>([]);

  // Physics constants
  const g = 9.81;
  const l1 = 100;
  const l2 = 100;
  const m1 = 10;
  const m2 = 10;
  const dt = 0.05;
  const numPendulums = 3;

  const initPendulums = useCallback(() => {
    const states: PendulumState[] = [];
    const trails: { x: number; y: number }[][] = [];

    for (let i = 0; i < numPendulums; i++) {
      // Slightly different initial conditions to show chaotic divergence
      states.push({
        theta1: Math.PI / 2 + i * 0.001,
        theta2: Math.PI / 2,
        omega1: 0,
        omega2: 0,
      });
      trails.push([]);
    }

    statesRef.current = states;
    trailsRef.current = trails;
  }, []);

  // Runge-Kutta 4th order integration
  const derivatives = useCallback(
    (theta1: number, theta2: number, omega1: number, omega2: number) => {
      const delta = theta1 - theta2;
      const sinDelta = Math.sin(delta);
      const cosDelta = Math.cos(delta);

      const denominator =
        (2 * m1 + m2 - m2 * Math.cos(2 * delta)) * l1;

      const alpha1 =
        (-g * (2 * m1 + m2) * Math.sin(theta1) -
          m2 * g * Math.sin(theta1 - 2 * theta2) -
          2 *
            sinDelta *
            m2 *
            (omega2 * omega2 * l2 + omega1 * omega1 * l1 * cosDelta)) /
        denominator;

      const alpha2 =
        (2 *
          sinDelta *
          (omega1 * omega1 * l1 * (m1 + m2) +
            g * (m1 + m2) * Math.cos(theta1) +
            omega2 * omega2 * l2 * m2 * cosDelta)) /
        ((2 * m1 + m2 - m2 * Math.cos(2 * delta)) * l2);

      return { dTheta1: omega1, dTheta2: omega2, dOmega1: alpha1, dOmega2: alpha2 };
    },
    []
  );

  const integrate = useCallback(
    (state: PendulumState): PendulumState => {
      const { theta1, theta2, omega1, omega2 } = state;

      // RK4 integration
      const k1 = derivatives(theta1, theta2, omega1, omega2);
      const k2 = derivatives(
        theta1 + (k1.dTheta1 * dt) / 2,
        theta2 + (k1.dTheta2 * dt) / 2,
        omega1 + (k1.dOmega1 * dt) / 2,
        omega2 + (k1.dOmega2 * dt) / 2
      );
      const k3 = derivatives(
        theta1 + (k2.dTheta1 * dt) / 2,
        theta2 + (k2.dTheta2 * dt) / 2,
        omega1 + (k2.dOmega1 * dt) / 2,
        omega2 + (k2.dOmega2 * dt) / 2
      );
      const k4 = derivatives(
        theta1 + k3.dTheta1 * dt,
        theta2 + k3.dTheta2 * dt,
        omega1 + k3.dOmega1 * dt,
        omega2 + k3.dOmega2 * dt
      );

      return {
        theta1:
          theta1 + (dt / 6) * (k1.dTheta1 + 2 * k2.dTheta1 + 2 * k3.dTheta1 + k4.dTheta1),
        theta2:
          theta2 + (dt / 6) * (k1.dTheta2 + 2 * k2.dTheta2 + 2 * k3.dTheta2 + k4.dTheta2),
        omega1:
          omega1 + (dt / 6) * (k1.dOmega1 + 2 * k2.dOmega1 + 2 * k3.dOmega1 + k4.dOmega1),
        omega2:
          omega2 + (dt / 6) * (k1.dOmega2 + 2 * k2.dOmega2 + 2 * k3.dOmega2 + k4.dOmega2),
      };
    },
    [derivatives]
  );

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    const pivotX = width / 2;
    const pivotY = height / 3;

    // Clear with slight fade for trail effect
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, width, height);

    const states = statesRef.current;
    const trails = trailsRef.current;

    const colors = [
      { main: "hsl(192, 91%, 48%)", trail: "hsla(192, 91%, 48%, 0.4)" },
      { main: "hsl(320, 91%, 48%)", trail: "hsla(320, 91%, 48%, 0.4)" },
      { main: "hsl(60, 91%, 48%)", trail: "hsla(60, 91%, 48%, 0.4)" },
    ];

    // Update and draw each pendulum
    states.forEach((state, i) => {
      // Integrate physics
      const newState = integrate(state);
      states[i] = newState;

      // Calculate positions
      const x1 = pivotX + l1 * Math.sin(newState.theta1);
      const y1 = pivotY + l1 * Math.cos(newState.theta1);
      const x2 = x1 + l2 * Math.sin(newState.theta2);
      const y2 = y1 + l2 * Math.cos(newState.theta2);

      // Add to trail
      trails[i].push({ x: x2, y: y2 });
      if (trails[i].length > 200) {
        trails[i].shift();
      }

      // Draw trail
      if (trails[i].length > 1) {
        ctx.beginPath();
        ctx.moveTo(trails[i][0].x, trails[i][0].y);
        trails[i].forEach((point, j) => {
          ctx.lineTo(point.x, point.y);
        });
        ctx.strokeStyle = colors[i].trail;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw rods
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = colors[i].main;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw masses
      ctx.beginPath();
      ctx.arc(x1, y1, 10, 0, Math.PI * 2);
      ctx.fillStyle = colors[i].main;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x2, y2, 8, 0, Math.PI * 2);
      ctx.fillStyle = colors[i].main;
      ctx.fill();

      // Glow effect on masses
      const gradient = ctx.createRadialGradient(x2, y2, 0, x2, y2, 20);
      gradient.addColorStop(0, colors[i].trail);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(x2 - 20, y2 - 20, 40, 40);
    });

    // Draw pivot
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 6, 0, Math.PI * 2);
    ctx.fillStyle = "hsl(192, 91%, 70%)";
    ctx.fill();

    // Energy display
    const state = states[0];
    const KE =
      0.5 * m1 * l1 * l1 * state.omega1 * state.omega1 +
      0.5 *
        m2 *
        (l1 * l1 * state.omega1 * state.omega1 +
          l2 * l2 * state.omega2 * state.omega2 +
          2 *
            l1 *
            l2 *
            state.omega1 *
            state.omega2 *
            Math.cos(state.theta1 - state.theta2));
    const PE =
      -m1 * g * l1 * Math.cos(state.theta1) -
      m2 * g * (l1 * Math.cos(state.theta1) + l2 * Math.cos(state.theta2));
    const totalE = KE + PE;

    ctx.font = "10px monospace";
    ctx.fillStyle = "hsla(192, 91%, 70%, 0.7)";
    ctx.fillText(`KE: ${KE.toFixed(1)}`, 10, 20);
    ctx.fillText(`PE: ${PE.toFixed(1)}`, 10, 35);
    ctx.fillText(`Total: ${totalE.toFixed(1)}`, 10, 50);

    animationRef.current = requestAnimationFrame(animate);
  }, [integrate]);

  const resetSimulation = useCallback(() => {
    initPendulums();
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [initPendulums]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    handleResize();
    initPendulums();

    window.addEventListener("resize", handleResize);

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initPendulums, animate]);

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full bg-black/20 rounded-lg" />
      <button
        onClick={resetSimulation}
        className="absolute top-2 right-2 px-2 py-1 text-xs bg-primary/20 hover:bg-primary/30 rounded transition-colors text-primary"
      >
        Reset
      </button>
      <div className="absolute bottom-2 left-2 text-xs text-muted-foreground/60">
        Double Pendulum - Chaotic Dynamics
      </div>
    </div>
  );
};

export default DoublePendulum;
