import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Cpu, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import profileImage from "@/assets/profile.jpg";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(10,126,164,0.1),transparent_50%)]" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="flex justify-center mb-6">
              <img 
                src={profileImage} 
                alt="Alex Steffen" 
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-primary/20 shadow-lg-custom"
              />
            </div>
            
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Cpu className="h-4 w-4" />
              <span>Mechatronics & Robotics Engineer</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-foreground">Alex</span>{" "}
              <span className="text-primary">Steffen</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Building intelligent systems at the intersection of robotics, software, and machine learning
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/projects">
                <Button size="lg" className="w-full sm:w-auto group shadow-glow hover:shadow-lg-custom transition-all">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  About Me
                </Button>
              </Link>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
              <div className="flex flex-col items-center p-6 rounded-lg bg-card border border-border hover:shadow-lg-custom transition-all">
                <Code2 className="h-8 w-8 text-primary mb-3" />
                <div className="text-3xl font-bold text-foreground">6+</div>
                <div className="text-sm text-muted-foreground">Personal Projects</div>
              </div>
              <div className="flex flex-col items-center p-6 rounded-lg bg-card border border-border hover:shadow-lg-custom transition-all">
                <Rocket className="h-8 w-8 text-primary mb-3" />
                <div className="text-3xl font-bold text-foreground">4+</div>
                <div className="text-sm text-muted-foreground">Professional Projects</div>
              </div>
              <div className="flex flex-col items-center p-6 rounded-lg bg-card border border-border hover:shadow-lg-custom transition-all">
                <Cpu className="h-8 w-8 text-primary mb-3" />
                <div className="text-3xl font-bold text-foreground">15+</div>
                <div className="text-sm text-muted-foreground">Technical Skills</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
