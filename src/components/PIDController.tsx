import { useEffect, useRef, useCallback, useState } from "react";
import { Slider } from "@/components/ui/slider";

interface SystemState {
  position: number;
  velocity: number;
  integral: number;
  prevError: number;
}

const PIDController = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const historyRef = useRef<{ time: number; position: number; setpoint: number; error: number }[]>([]);
  const stateRef = useRef<SystemState>({ position: 0, velocity: 0, integral: 0, prevError: 0 });
  const timeRef = useRef(0);

  const [kp, setKp] = useState(2.0);
  const [ki, setKi] = useState(0.5);
  const [kd, setKd] = useState(1.0);
  const [setpoint, setSetpoint] = useState(1.0);

  // System parameters (second-order system)
  const mass = 1.0;
  const damping = 0.5;
  const dt = 0.016;

  const resetSystem = useCallback(() => {
    stateRef.current = { position: 0, velocity: 0, integral: 0, prevError: 0 };
    historyRef.current = [];
    timeRef.current = 0;
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    const state = stateRef.current;

    // PID control
    const error = setpoint - state.position;
    state.integral += error * dt;
    state.integral = Math.max(-10, Math.min(10, state.integral)); // Anti-windup
    const derivative = (error - state.prevError) / dt;
    state.prevError = error;

    const controlForce = kp * error + ki * state.integral + kd * derivative;

    // System dynamics: m*a = F - b*v
    const acceleration = (controlForce - damping * state.velocity) / mass;
    state.velocity += acceleration * dt;
    state.position += state.velocity * dt;

    // Record history
    timeRef.current += dt;
    historyRef.current.push({
      time: timeRef.current,
      position: state.position,
      setpoint: setpoint,
      error: error,
    });

    // Keep only last 500 samples
    if (historyRef.current.length > 500) {
      historyRef.current.shift();
    }

    // Clear canvas
    ctx.fillStyle = "rgba(0, 0, 0, 0.95)";
    ctx.fillRect(0, 0, width, height);

    const history = historyRef.current;
    if (history.length < 2) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }

    const padding = 40;
    const graphWidth = width - padding * 2;
    const graphHeight = height - padding * 2;

    // Draw grid
    ctx.strokeStyle = "hsla(192, 91%, 48%, 0.1)";
    ctx.lineWidth = 1;

    // Horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = padding + (graphHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Vertical grid lines
    for (let i = 0; i <= 8; i++) {
      const x = padding + (graphWidth / 8) * i;
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();
    }

    // Scale factors
    const timeWindow = 8; // seconds
    const minTime = Math.max(0, timeRef.current - timeWindow);
    const maxValue = 1.5;
    const minValue = -0.5;

    const scaleX = (time: number) =>
      padding + ((time - minTime) / timeWindow) * graphWidth;
    const scaleY = (value: number) =>
      padding + ((maxValue - value) / (maxValue - minValue)) * graphHeight;

    // Draw setpoint line
    ctx.beginPath();
    ctx.moveTo(padding, scaleY(setpoint));
    ctx.lineTo(width - padding, scaleY(setpoint));
    ctx.strokeStyle = "hsla(60, 91%, 48%, 0.5)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw zero line
    ctx.beginPath();
    ctx.moveTo(padding, scaleY(0));
    ctx.lineTo(width - padding, scaleY(0));
    ctx.strokeStyle = "hsla(192, 91%, 48%, 0.3)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw position response
    ctx.beginPath();
    let started = false;
    history.forEach((point) => {
      if (point.time >= minTime) {
        const x = scaleX(point.time);
        const y = scaleY(point.position);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      }
    });
    ctx.strokeStyle = "hsl(192, 91%, 48%)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw error (scaled down)
    ctx.beginPath();
    started = false;
    history.forEach((point) => {
      if (point.time >= minTime) {
        const x = scaleX(point.time);
        const y = scaleY(point.error * 0.5 + 0.5);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      }
    });
    ctx.strokeStyle = "hsla(0, 91%, 48%, 0.5)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw current position indicator
    const currentPoint = history[history.length - 1];
    if (currentPoint) {
      const x = scaleX(currentPoint.time);
      const y = scaleY(currentPoint.position);

      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(192, 91%, 48%)";
      ctx.fill();

      // Glow
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 15);
      gradient.addColorStop(0, "hsla(192, 91%, 48%, 0.5)");
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(x - 15, y - 15, 30, 30);
    }

    // Draw axes labels
    ctx.font = "10px monospace";
    ctx.fillStyle = "hsla(192, 91%, 70%, 0.7)";
    ctx.fillText("Position", padding, padding - 10);
    ctx.fillText("Time (s)", width - padding - 40, height - padding + 15);

    // Draw Y-axis values
    ctx.fillText("1.5", padding - 25, padding + 5);
    ctx.fillText("1.0", padding - 25, scaleY(1.0) + 3);
    ctx.fillText("0.5", padding - 25, scaleY(0.5) + 3);
    ctx.fillText("0.0", padding - 25, scaleY(0) + 3);

    // Legend
    ctx.fillStyle = "hsl(192, 91%, 48%)";
    ctx.fillRect(width - 120, 15, 15, 3);
    ctx.fillStyle = "hsla(192, 91%, 70%, 0.7)";
    ctx.fillText("Response", width - 100, 18);

    ctx.fillStyle = "hsla(60, 91%, 48%, 0.5)";
    ctx.fillRect(width - 120, 28, 15, 3);
    ctx.fillStyle = "hsla(192, 91%, 70%, 0.7)";
    ctx.fillText("Setpoint", width - 100, 31);

    // Performance metrics
    const steadyStateError = Math.abs(currentPoint?.error || 0);
    const overshoot =
      history.length > 0
        ? Math.max(0, (Math.max(...history.map((h) => h.position)) - setpoint) / setpoint) * 100
        : 0;

    ctx.fillText(`Error: ${steadyStateError.toFixed(3)}`, 10, height - 35);
    ctx.fillText(`Overshoot: ${overshoot.toFixed(1)}%`, 10, height - 20);

    animationRef.current = requestAnimationFrame(animate);
  }, [kp, ki, kd, setpoint]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  // Reset when gains change significantly
  useEffect(() => {
    resetSystem();
  }, [kp, ki, kd, setpoint, resetSystem]);

  return (
    <div className="relative w-full h-full flex flex-col">
      <canvas ref={canvasRef} className="flex-1 bg-black/20 rounded-lg" />

      <div className="p-3 space-y-2 bg-black/10 rounded-b-lg">
        <div className="grid grid-cols-4 gap-3 text-xs">
          <div className="space-y-1">
            <label className="text-muted-foreground">Kp: {kp.toFixed(1)}</label>
            <Slider
              value={[kp]}
              onValueChange={([v]) => setKp(v)}
              min={0}
              max={5}
              step={0.1}
              className="h-1"
            />
          </div>
          <div className="space-y-1">
            <label className="text-muted-foreground">Ki: {ki.toFixed(1)}</label>
            <Slider
              value={[ki]}
              onValueChange={([v]) => setKi(v)}
              min={0}
              max={2}
              step={0.1}
              className="h-1"
            />
          </div>
          <div className="space-y-1">
            <label className="text-muted-foreground">Kd: {kd.toFixed(1)}</label>
            <Slider
              value={[kd]}
              onValueChange={([v]) => setKd(v)}
              min={0}
              max={3}
              step={0.1}
              className="h-1"
            />
          </div>
          <div className="space-y-1">
            <label className="text-muted-foreground">Setpoint: {setpoint.toFixed(1)}</label>
            <Slider
              value={[setpoint]}
              onValueChange={([v]) => setSetpoint(v)}
              min={0}
              max={1.2}
              step={0.1}
              className="h-1"
            />
          </div>
        </div>
      </div>

      <div className="absolute top-2 left-2 text-xs text-muted-foreground/60">
        PID Controller - Step Response
      </div>
    </div>
  );
};

export default PIDController;
