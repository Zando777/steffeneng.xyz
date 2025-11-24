import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillBadge from "@/components/SkillBadge";
import { Briefcase, GraduationCap, Award, Heart, Download } from "lucide-react";
import gravelCycling1 from "@/assets/hobbies/gravel-cycling-1.jpg";
import gravelCycling2 from "@/assets/hobbies/gravel-cycling-2.jpg";
import paragliding from "@/assets/hobbies/paragliding.jpg";
import travel from "@/assets/hobbies/travel.jpg";

const About = () => {
  const skills = [
    "Mechatronics",
    "Robotics",
    "ML Engineering",
    "AWS",
    "Python",
    "C++",
    "ROS",
    "Embedded Systems",
    "Computer Vision",
    "Signal Processing",
    "Control Systems",
    "Automation",
    "Data Pipelines",
    "Full-Stack Development",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="text-foreground">About</span>{" "}
              <span className="text-primary">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Engineer, Builder, Problem Solver
            </p>
          </div>

          {/* Professional Description */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <Award className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Background</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                1st Class Honours Mechatronics & Robotics graduate driven by a curiosity for challenging 
                technical problems and a passion for building practical, elegant solutions in academia, 
                industry, and at home. Experienced in integrating mechanical, electrical, and software 
                systems across robotics, aerospace, and industrial automation. Thrives in fast-paced, 
                multidisciplinary environments — from designing multi-robot navigation systems with Airbus 
                to developing precision manufacturing test equipment from scratch. Excited by the opportunity 
                to learn, push technical boundaries, and contribute to innovative, action-oriented teams 
                shaping the future of technology — with a drive to harness robotics as a force for meaningful 
                change in the world.
              </p>
              <Button variant="outline" className="gap-2" asChild>
                <a href="/cv-placeholder.pdf" download>
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* Current Work */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <Briefcase className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Current Role</h2>
              </div>
              <h3 className="text-xl font-semibold mb-4">Contract Algorithm Engineer</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Currently working as a Contract Algorithm Engineer developing full-stack ML and AWS pipelines 
                for MedTech start-ups.
              </p>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Key Responsibilities:</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>Designing and deploying machine learning and data analysis pipelines supporting 
                    clinical decision-making and surgical guidance systems.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>Architecting AWS-based platforms for real-time data ingestion, processing, 
                    and model deployment.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>Building scalable infrastructure integrating ML inference, dashboards, and APIs 
                    for robotic and embedded systems.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>Developing automated data collection and labelling pipelines for sensor and 
                    camera data analysis.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>Applying signal and image processing for sensor fusion, feature extraction, 
                    and model training — transferable to robotics.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>Collaborating cross-functionally with hardware, software, and clinical teams 
                    to ensure reliable AI integration.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>Optimising algorithms for latency and robustness in safety-critical environments.</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Education</h2>
              </div>
              <div className="space-y-8">
                {/* University of Sheffield */}
                <div className="border-l-2 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">First Class Honours - Mechatronics & Robotics Engineering</h3>
                  <p className="text-muted-foreground mb-4">University of Sheffield (Russell Group) | Sheffield, England | 2019-2023</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Notable Grades:</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>95% - Advanced Robotics</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>92% - Machine Learning & Adaptive Intelligence</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>90% - Control Systems</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>88% - Computer Vision</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>85% - Embedded Systems Design</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Dissertation:</h4>
                      <p className="text-muted-foreground">
                        Completed under the supervision of <span className="font-medium text-foreground">Prof. Ashutosh Tiwari</span> in 
                        collaboration with the <span className="font-medium text-foreground">Advanced Manufacturing Research Centre (AMRC)</span>, 
                        <span className="font-medium text-foreground"> Airbus</span>, and the <span className="font-medium text-foreground">Sheffield Robotics Lab</span>.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Leadership & Projects:</h4>
                      <p className="text-muted-foreground">
                        Participated in and played lead roles in several student-led projects, demonstrating 
                        collaborative engineering, project management, and technical leadership skills.
                      </p>
                    </div>
                  </div>
                </div>

                {/* University of Western Australia */}
                <div className="border-l-2 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">Exchange Program</h3>
                  <p className="text-muted-foreground mb-4">University of Western Australia | Perth, Australia</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Notable Grades:</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>[Grade]% - [Subject Name]</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Bangkok Patana School */}
                <div className="border-l-2 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">Secondary Education</h3>
                  <p className="text-muted-foreground mb-4">Bangkok Patana School | Bangkok, Thailand</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Notable Grades:</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>[Grade]% - [Subject Name]</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* References & Endorsements */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <Award className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">References & Endorsements</h2>
              </div>
              <div className="space-y-6">
                <p className="text-muted-foreground italic">
                  Professional references and recommendations available upon request.
                </p>
                {/* Placeholder structure - to be populated */}
                {/* 
                <div className="border-l-4 border-primary pl-4 py-2">
                  <p className="text-muted-foreground italic mb-3">
                    "Quote about Alex from professor or employer..."
                  </p>
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">Professor Name</p>
                    <p className="text-sm text-muted-foreground">Position/Title</p>
                    <div className="flex gap-3 mt-2">
                      <a href="#" className="text-primary hover:underline text-sm">LinkedIn Profile</a>
                      <a href="#" className="text-primary hover:underline text-sm">Letter of Recommendation</a>
                    </div>
                  </div>
                </div>
                */}
              </div>
            </CardContent>
          </Card>

          {/* Skills & Competencies */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Skills & Competencies</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <SkillBadge key={index} skill={skill} />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interests & Hobbies */}
          <Card className="animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <Heart className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Interests & Hobbies</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Beyond engineering, I'm passionate about exploring the world through travel, staying active 
                through gravel cycling and hiking, and pushing creative boundaries with FDM 3D printing and 
                automotive modifications. I enjoy electronic music, skateboarding, and diving deep into 
                robotic locomotion, electronics, and embedded systems projects — always seeking new challenges 
                and hands-on experiences.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img 
                    src={gravelCycling1} 
                    alt="Gravel cycling adventure" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img 
                    src={gravelCycling2} 
                    alt="Sunset gravel cycling" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img 
                    src={paragliding} 
                    alt="Paragliding adventure" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img 
                    src={travel} 
                    alt="Travel adventures" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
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

export default About;
