import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Github, ExternalLink, Box } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProjectById } from "@/data/projects";
import { ModelViewer, LoadingFallback } from "@/components/ModelViewer";
import { Suspense, useState, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const ProjectDetail = () => {
  const { category, id } = useParams();
  const project = getProjectById(id || "");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  // Create fresh autoplay plugin for each project - start paused, then play after images load
  const autoplayPlugin = useMemo(
    () => Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true, playOnInit: false }),
    [id]
  );

  useEffect(() => {
    setCurrentSlide(0);
  }, [id]);

  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setCurrentSlide(api.selectedScrollSnap());
    });

    // Start autoplay after a delay to allow images to load
    const timer = setTimeout(() => {
      autoplayPlugin.play();
    }, 500);

    return () => clearTimeout(timer);
  }, [api, autoplayPlugin]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
            <Link to="/projects">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <Link to="/projects">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Projects
            </Button>
          </Link>

          {/* Project Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center space-x-3 mb-4">
              <Badge variant="outline" className="capitalize border-primary text-primary">
                {project.category}
              </Badge>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl text-muted-foreground">{project.shortDescription}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="default" className="group">
                  <Github className="mr-2 h-4 w-4" />
                  View on GitHub
                  <ExternalLink className="ml-2 h-3 w-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                </Button>
              </a>
            )}
          </div>

          {/* 3D Model Viewer */}
          {project.cadModelUrl && (
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <Box className="h-5 w-5 text-primary" />
                <h2 className="text-2xl font-bold">3D Model</h2>
              </div>
              <Suspense fallback={<LoadingFallback />}>
                <ModelViewer modelUrl={project.cadModelUrl} />
              </Suspense>
            </div>
          )}

          {/* Image Carousel */}
          {project.images && project.images.length > 0 && (
            <Card className="mb-8 overflow-hidden">
              <CardContent className="p-0">
                <Carousel
                  key={id}
                  className="w-full"
                  setApi={setApi}
                  plugins={[autoplayPlugin]}
                  opts={{
                    loop: true,
                  }}
                >
                  <CarouselContent>
                    {project.images.map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="relative aspect-video bg-muted flex items-center justify-center">
                          <img
                            src={image}
                            alt={`${project.title} - Image ${index + 1}`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {project.images.length > 1 && (
                    <>
                      <CarouselPrevious className="left-4" />
                      <CarouselNext className="right-4" />
                    </>
                  )}
                </Carousel>
                {/* Carousel Indicators */}
                {project.images.length > 1 && (
                  <div className="flex justify-center gap-2 py-4">
                    {project.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => api?.scrollTo(index)}
                        className={cn(
                          "h-2 rounded-full transition-all",
                          currentSlide === index
                            ? "w-8 bg-primary"
                            : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Description */}
          <Card className="mb-8">
            <CardContent className="p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {project.detailedSections &&
                project.detailedSections.map((section, index) => (
                  <div key={index}>
                    <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                ))}
            </CardContent>
          </Card>

          {/* Technologies & Skills */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4">Technologies & Skills</h2>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="px-4 py-2">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProjectDetail;
