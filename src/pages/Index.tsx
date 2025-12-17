import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Activity, Cog } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NeuralNetworkCanvas from "@/components/NeuralNetworkCanvas";
import FloatingElements from "@/components/FloatingElements";
import TypingText from "@/components/TypingText";
import CircuitPattern from "@/components/CircuitPattern";
import RobotArmIK from "@/components/RobotArmIK";
import DoublePendulum from "@/components/DoublePendulum";
import { Card, CardContent } from "@/components/ui/card";
import profileImage from "@/assets/profile.jpg";

const taglines = [
  "Building intelligent systems at the intersection of robotics, software, and machine learning",
  "Designing autonomous robots that perceive, think, and act",
  "Engineering the future with embedded systems and AI",
  "From sensors to algorithms - creating machines that learn",
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Background effects */}
      <NeuralNetworkCanvas />
      <FloatingElements />

      <Navbar />

      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(10,126,164,0.1),transparent_50%)]" />
        <CircuitPattern opacity={0.08} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-full blur-lg opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
                <img
                  src={profileImage}
                  alt="Alex Steffen"
                  className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full object-cover border-4 border-primary/20 shadow-lg-custom"
                />
              </div>
            </div>

            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 backdrop-blur-sm">
              <Cpu className="h-4 w-4 animate-pulse" />
              <span>Mechatronics & Robotics Engineer</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-foreground">Alex</span>{" "}
              <span className="text-primary bg-clip-text bg-gradient-to-r from-primary to-accent">Steffen</span>
            </h1>

            <div className="h-20 sm:h-16 flex items-center justify-center">
              <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                <TypingText
                  texts={taglines}
                  typingSpeed={50}
                  deletingSpeed={30}
                  pauseDuration={3000}
                />
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/projects">
                <Button size="lg" className="w-full sm:w-auto group shadow-glow hover:shadow-lg-custom transition-all hover:scale-105">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto hover:scale-105 transition-transform backdrop-blur-sm">
                  About Me
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Simulations Preview */}
      <section className="relative py-20 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Activity className="h-4 w-4" />
              <span>Interactive Demos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-foreground">Dynamical Systems &</span>{" "}
              <span className="text-primary">Control Theory</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore the mathematics behind robotics through real-time simulations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8">
            <Card className="overflow-hidden border-primary/10 hover:border-primary/30 transition-all group">
              <CardContent className="p-0">
                <div className="p-4 flex items-center gap-3 border-b border-primary/10">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Cog className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Inverse Kinematics</h3>
                    <p className="text-sm text-muted-foreground">FABRIK algorithm - move mouse to control</p>
                  </div>
                </div>
                <div className="h-[280px]">
                  <RobotArmIK />
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-primary/10 hover:border-primary/30 transition-all group">
              <CardContent className="p-0">
                <div className="p-4 flex items-center gap-3 border-b border-primary/10">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Activity className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Chaotic Dynamics</h3>
                    <p className="text-sm text-muted-foreground">Double pendulum - sensitive dependence</p>
                  </div>
                </div>
                <div className="h-[280px]">
                  <DoublePendulum />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Link to="/simulations">
              <Button size="lg" variant="outline" className="group hover:scale-105 transition-transform">
                Explore All Simulations
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
