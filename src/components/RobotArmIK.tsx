import { useEffect, useRef, useCallback, useState } from "react";

interface Joint {
  x: number;
  y: number;
  angle: number;
}

const RobotArmIK = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const targetRef = useRef({ x: 200, y: 150 });
  const jointsRef = useRef<Joint[]>([]);
  const trailRef = useRef<{ x: number; y: number }[]>([]);

  // Arm configuration
  const numSegments = 4;
  const segmentLengths = [80, 60, 45, 35];
  const basePosition = { x: 0, y: 0 };

  const initJoints = useCallback((width: number, height: number) => {
    const joints: Joint[] = [];
    let x = width / 2;
    let y = height - 50;

    basePosition.x = x;
    basePosition.y = y;

    for (let i = 0; i < numSegments; i++) {
      joints.push({
        x,
        y: y - (i > 0 ? segmentLengths[i - 1] : 0),
        angle: -Math.PI / 2,
      });
      y -= segmentLengths[i];
    }

    jointsRef.current = joints;
    targetRef.current = { x: width / 2 + 100, y: height / 2 };
  }, []);

  // FABRIK (Forward And Backward Reaching Inverse Kinematics) algorithm
  const solveIK = useCallback((target: { x: number; y: number }) => {
    const joints = jointsRef.current;
    if (joints.length === 0) return;

    const tolerance = 1;
    const maxIterations = 10;

    for (let iter = 0; iter < maxIterations; iter++) {
      // Backward pass - start from end effector
      let positions = joints.map((j) => ({ x: j.x, y: j.y }));

      // Set end effector to target
      positions[positions.length - 1] = { ...target };

      // Work backwards
      for (let i = positions.length - 2; i >= 0; i--) {
        const segmentLength = segmentLengths[i];
        const dx = positions[i].x - positions[i + 1].x;
        const dy = positions[i].y - positions[i + 1].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0) {
          const scale = segmentLength / dist;
          positions[i].x = positions[i + 1].x + dx * scale;
          positions[i].y = positions[i + 1].y + dy * scale;
        }
      }

      // Forward pass - start from base
      positions[0] = { x: basePosition.x, y: basePosition.y };

      for (let i = 1; i < positions.length; i++) {
        const segmentLength = segmentLengths[i - 1];
        const dx = positions[i].x - positions[i - 1].x;
        const dy = positions[i].y - positions[i - 1].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0) {
          const scale = segmentLength / dist;
          positions[i].x = positions[i - 1].x + dx * scale;
          positions[i].y = positions[i - 1].y + dy * scale;
        }
      }

      // Update joints
      for (let i = 0; i < joints.length; i++) {
        joints[i].x = positions[i].x;
        joints[i].y = positions[i].y;

        if (i < joints.length - 1) {
          joints[i].angle = Math.atan2(
            positions[i + 1].y - positions[i].y,
            positions[i + 1].x - positions[i].x
          );
        }
      }

      // Check convergence
      const endEffector = positions[positions.length - 1];
      const dx = endEffector.x - target.x;
      const dy = endEffector.y - target.y;
      if (Math.sqrt(dx * dx + dy * dy) < tolerance) break;
    }
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;

    // Clear canvas
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    ctx.fillRect(0, 0, width, height);

    // Solve IK
    solveIK(targetRef.current);

    const joints = jointsRef.current;
    if (joints.length === 0) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }

    // Add to trail
    const endEffector = joints[joints.length - 1];
    trailRef.current.push({ x: endEffector.x, y: endEffector.y });
    if (trailRef.current.length > 100) {
      trailRef.current.shift();
    }

    // Draw trail
    if (trailRef.current.length > 1) {
      ctx.beginPath();
      ctx.moveTo(trailRef.current[0].x, trailRef.current[0].y);
      trailRef.current.forEach((point, i) => {
        ctx.lineTo(point.x, point.y);
      });
      ctx.strokeStyle = "hsla(192, 91%, 48%, 0.3)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw base
    ctx.fillStyle = "hsl(192, 91%, 30%)";
    ctx.fillRect(basePosition.x - 30, basePosition.y, 60, 20);

    // Draw arm segments
    for (let i = 0; i < joints.length - 1; i++) {
      const startJoint = joints[i];
      const endJoint = joints[i + 1];

      // Segment thickness decreases along arm
      const thickness = 12 - i * 2;

      // Draw segment
      ctx.beginPath();
      ctx.moveTo(startJoint.x, startJoint.y);
      ctx.lineTo(endJoint.x, endJoint.y);
      ctx.strokeStyle = `hsl(192, 91%, ${45 + i * 5}%)`;
      ctx.lineWidth = thickness;
      ctx.lineCap = "round";
      ctx.stroke();

      // Draw joint
      ctx.beginPath();
      ctx.arc(startJoint.x, startJoint.y, thickness / 2 + 2, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(192, 91%, 60%)";
      ctx.fill();
      ctx.strokeStyle = "hsl(192, 91%, 40%)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw end effector
    const endJoint = joints[joints.length - 1];
    ctx.beginPath();
    ctx.arc(endJoint.x, endJoint.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = "hsl(192, 91%, 70%)";
    ctx.fill();

    // Gripper
    const gripperAngle = joints[joints.length - 2]?.angle || 0;
    const gripperLength = 15;
    const gripperSpread = 0.4;

    ctx.strokeStyle = "hsl(192, 91%, 60%)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";

    // Left finger
    ctx.beginPath();
    ctx.moveTo(endJoint.x, endJoint.y);
    ctx.lineTo(
      endJoint.x + Math.cos(gripperAngle - gripperSpread) * gripperLength,
      endJoint.y + Math.sin(gripperAngle - gripperSpread) * gripperLength
    );
    ctx.stroke();

    // Right finger
    ctx.beginPath();
    ctx.moveTo(endJoint.x, endJoint.y);
    ctx.lineTo(
      endJoint.x + Math.cos(gripperAngle + gripperSpread) * gripperLength,
      endJoint.y + Math.sin(gripperAngle + gripperSpread) * gripperLength
    );
    ctx.stroke();

    // Draw target
    ctx.beginPath();
    ctx.arc(targetRef.current.x, targetRef.current.y, 12, 0, Math.PI * 2);
    ctx.strokeStyle = "hsla(0, 91%, 60%, 0.8)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Crosshair
    ctx.beginPath();
    ctx.moveTo(targetRef.current.x - 8, targetRef.current.y);
    ctx.lineTo(targetRef.current.x + 8, targetRef.current.y);
    ctx.moveTo(targetRef.current.x, targetRef.current.y - 8);
    ctx.lineTo(targetRef.current.x, targetRef.current.y + 8);
    ctx.strokeStyle = "hsla(0, 91%, 60%, 0.6)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw angle indicators
    ctx.font = "10px monospace";
    ctx.fillStyle = "hsla(192, 91%, 70%, 0.7)";
    joints.slice(0, -1).forEach((joint, i) => {
      const angleDeg = Math.round((joint.angle * 180) / Math.PI);
      ctx.fillText(`J${i}: ${angleDeg}°`, 10, 20 + i * 15);
    });

    animationRef.current = requestAnimationFrame(animate);
  }, [solveIK]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      initJoints(rect.width, rect.height);
      trailRef.current = [];
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      targetRef.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("touchmove", handleTouchMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initJoints, animate]);

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full bg-black/20 rounded-lg cursor-crosshair"
      />
      <div className="absolute bottom-2 left-2 text-xs text-muted-foreground/60">
        FABRIK Inverse Kinematics - Move mouse to control
      </div>
    </div>
  );
};

export default RobotArmIK;
