import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { projects, Project } from "@/data/projects";

const Projects = () => {
  const [activeTab, setActiveTab] = useState<Project["category"]>("personal");

  const personalProjects = projects.filter((p) => p.category === "personal");
  const universityProjects = projects.filter((p) => p.category === "university");
  const professionalProjects = projects.filter((p) => p.category === "professional");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="text-foreground">My</span>{" "}
              <span className="text-primary">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore my work across personal innovations, academic collaborations, and professional engineering solutions
            </p>
            <p className="text-sm text-muted-foreground/70 max-w-2xl mx-auto mt-4 italic">
              Note: This is a subset of my projects - those I have photos of or am permitted to discuss. Some are currently in progress.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as Project["category"])} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="personal" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Personal
              </TabsTrigger>
              <TabsTrigger value="university" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                University
              </TabsTrigger>
              <TabsTrigger value="professional" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Professional
              </TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                {personalProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    id={project.id}
                    title={project.title}
                    description={project.shortDescription}
                    tags={project.tags}
                    imageUrl={project.imageUrl}
                    category={project.category}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="university" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                {universityProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    id={project.id}
                    title={project.title}
                    description={project.shortDescription}
                    tags={project.tags}
                    imageUrl={project.imageUrl}
                    category={project.category}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="professional" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                {professionalProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.shortDescription}
                  tags={project.tags}
                  imageUrl={project.imageUrl}
                  category={project.category}
                  externalLinks={project.externalLinks}
                  />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Projects;
