import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LorenzAttractor from "@/components/LorenzAttractor";
import RobotArmIK from "@/components/RobotArmIK";
import DoublePendulum from "@/components/DoublePendulum";
import PIDController from "@/components/PIDController";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Cog, Activity, Gauge } from "lucide-react";

const simulations = [
  {
    id: "robot-arm",
    title: "Inverse Kinematics",
    description: "FABRIK algorithm controlling a 4-DOF robot arm. Move your mouse to set the target position.",
    icon: Cog,
    component: RobotArmIK,
  },
  {
    id: "pid-controller",
    title: "PID Controller",
    description: "Interactive second-order system with tunable PID gains. Observe overshoot, settling time, and steady-state error.",
    icon: Gauge,
    component: PIDController,
  },
  {
    id: "lorenz-attractor",
    title: "Lorenz Attractor",
    description: "The famous chaotic system that sparked chaos theory. Drag to rotate the 3D view.",
    icon: Activity,
    component: LorenzAttractor,
  },
  {
    id: "double-pendulum",
    title: "Double Pendulum",
    description: "Three pendulums with nearly identical initial conditions demonstrate sensitive dependence on initial conditions.",
    icon: Cpu,
    component: DoublePendulum,
  },
];

const Simulations = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold">
              <span className="text-foreground">Interactive</span>{" "}
              <span className="text-primary">Simulations</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore dynamical systems, control theory, and robotics through interactive visualisations
            </p>
          </div>

          {/* Simulation Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {simulations.map((sim) => {
              const Icon = sim.icon;
              const Component = sim.component;

              return (
                <Card key={sim.id} className="overflow-hidden border-primary/10 hover:border-primary/30 transition-colors">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{sim.title}</CardTitle>
                        <CardDescription className="text-sm">{sim.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-2">
                    <div className="h-[350px] rounded-lg overflow-hidden">
                      <Component />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Technical Notes */}
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Technical Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm dark:prose-invert max-w-none">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-muted-foreground">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Inverse Kinematics</h4>
                  <p>
                    Uses the FABRIK (Forward And Backward Reaching Inverse Kinematics) algorithm,
                    an iterative solver that&apos;s computationally efficient and handles joint constraints naturally.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">PID Control</h4>
                  <p>
                    Demonstrates proportional-integral-derivative control on a second-order mass-damper system.
                    Includes anti-windup on the integral term to prevent controller saturation.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Lorenz System</h4>
                  <p>
                    The Lorenz equations with parameters sigma=10, rho=28, beta=8/3 exhibit strange attractor behaviour.
                    Multiple trajectories show sensitive dependence on initial conditions.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Double Pendulum</h4>
                  <p>
                    Integrated using 4th-order Runge-Kutta for numerical stability.
                    Displays kinetic, potential, and total energy to verify conservation laws.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Simulations;
