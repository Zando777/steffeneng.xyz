export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: "personal" | "university" | "professional";
  tags: string[];
  imageUrl: string;
  images: string[];
  githubUrl?: string;
  cadModelUrl?: string;
  detailedSections?: {
    title: string;
    content: string;
  }[];
}

export const projects: Project[] = [
  // Personal Projects
  {
    id: "autonomous-rover",
    title: "Autonomous Navigation Rover",
    shortDescription: "Self-navigating robot with SLAM and obstacle avoidance using ROS2 and computer vision.",
    fullDescription: "A comprehensive autonomous navigation system built from scratch, featuring real-time SLAM mapping, dynamic obstacle avoidance, and path planning algorithms. The rover uses a combination of LiDAR, cameras, and IMU sensors for localization and navigation in unknown environments.",
    category: "personal",
    tags: ["ROS2", "Python", "C++", "Computer Vision", "SLAM", "Embedded Linux", "Raspberry Pi"],
    imageUrl: "https://images.unsplash.com/photo-1563207153-f403bf289096?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1563207153-f403bf289096?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop",
    ],
    githubUrl: "https://github.com",
    cadModelUrl: "https://example.com/model",
    detailedSections: [
      {
        title: "Technical Implementation",
        content: "The rover utilizes a custom-designed chassis with differential drive kinematics. The navigation stack is built on ROS2 Humble, leveraging Nav2 for autonomous navigation. Sensor fusion combines data from a 2D LiDAR scanner, stereo camera pair, and 9-DOF IMU to build accurate environmental maps and localize the robot in real-time.",
      },
      {
        title: "Key Challenges & Solutions",
        content: "One major challenge was achieving reliable localization in feature-sparse environments. This was solved by implementing a hybrid localization approach combining AMCL with visual odometry. Another challenge was real-time processing on limited computational resources, addressed through optimization of perception pipelines and strategic use of edge computing.",
      },
    ],
  },
  {
    id: "robotic-arm",
    title: "6-DOF Robotic Manipulator",
    shortDescription: "Custom-built robotic arm with inverse kinematics and computer vision-based object manipulation.",
    fullDescription: "A precision robotic arm designed for pick-and-place operations, featuring 6 degrees of freedom, custom inverse kinematics solver, and vision-guided manipulation. The system can identify, localize, and manipulate objects with millimeter-level accuracy.",
    category: "personal",
    tags: ["Robotics", "Kinematics", "Computer Vision", "Arduino", "Python", "OpenCV", "3D Printing"],
    imageUrl: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=800&h=600&fit=crop",
    ],
    githubUrl: "https://github.com",
  },
  
  // University Projects
  {
    id: "multi-agent-system",
    title: "Multi-Agent Coordination System",
    shortDescription: "Distributed system for coordinating multiple autonomous robots in warehouse environments.",
    fullDescription: "A sophisticated multi-agent system developed as part of final year project, enabling multiple robots to collaborate in task allocation, path planning, and collision avoidance. The system uses distributed algorithms and implements a custom communication protocol for real-time coordination.",
    category: "university",
    tags: ["Multi-Agent Systems", "ROS", "Python", "Distributed Systems", "Path Planning", "Optimization"],
    imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop",
    ],
    githubUrl: "https://github.com",
    detailedSections: [
      {
        title: "System Architecture",
        content: "The system employs a decentralized architecture where each robot agent makes independent decisions based on local information and communication with nearby agents. A consensus algorithm ensures global coordination without requiring a central controller, making the system robust to individual agent failures.",
      },
    ],
  },
  {
    id: "drone-swarm",
    title: "Autonomous Drone Swarm Control",
    shortDescription: "Formation control and task allocation for swarm of quadcopters using distributed algorithms.",
    fullDescription: "Group project developing a drone swarm system capable of maintaining formations, avoiding obstacles collectively, and executing coordinated tasks. The system demonstrates emergent behavior through simple local rules and showcases scalability up to 10 drones.",
    category: "university",
    tags: ["Drone Control", "Swarm Intelligence", "Formation Control", "C++", "Simulation", "PID Control"],
    imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop",
    ],
  },
  
  // Professional Projects
  {
    id: "airbus-navigation",
    title: "Multi-Robot Navigation System for Airbus",
    shortDescription: "Developed autonomous navigation solutions for industrial mobile robots in aircraft assembly facilities.",
    fullDescription: "Led the development of advanced navigation algorithms for autonomous mobile robots operating in complex aircraft manufacturing environments. The system handles dynamic obstacles, narrow passages, and coordinates multiple robots working simultaneously in shared spaces. Successfully deployed across three Airbus facilities.",
    category: "professional",
    tags: ["Industrial Robotics", "ROS", "SLAM", "Motion Planning", "C++", "Python", "Safety Systems"],
    imageUrl: "https://images.unsplash.com/photo-1581092918484-8313e1f7f404?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1581092918484-8313e1f7f404?w=800&h=600&fit=crop",
    ],
    detailedSections: [
      {
        title: "Project Scope",
        content: "This project involved designing and implementing a complete autonomous navigation stack for AGVs (Automated Guided Vehicles) in aircraft assembly facilities. The robots needed to navigate around active assembly operations, workers, and large aircraft components while maintaining strict safety requirements and operational efficiency.",
      },
      {
        title: "Key Achievements",
        content: "Achieved 99.7% navigation success rate in production environments. Reduced material transport time by 35% compared to manual operations. Implemented comprehensive safety systems including safety-rated scanners and emergency stop mechanisms, ensuring zero safety incidents over 18 months of operation.",
      },
    ],
  },
  {
    id: "manufacturing-test-rig",
    title: "Precision Manufacturing Test Equipment",
    shortDescription: "Designed and built automated test rigs for quality control in high-precision manufacturing.",
    fullDescription: "Led the complete development cycle of automated test equipment for precision manufacturing applications. System performs sub-micron measurements and automated quality control checks, reducing inspection time by 60% while improving measurement accuracy and repeatability.",
    category: "professional",
    tags: ["Test Engineering", "Automation", "LabVIEW", "Motion Control", "Precision Measurement", "CAD"],
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
    ],
    detailedSections: [
      {
        title: "Design Process",
        content: "The project began with comprehensive requirements gathering from quality engineers and production staff. Designed the mechanical system using SolidWorks, incorporating precision linear stages, force sensors, and vision systems. Developed custom control software in LabVIEW with automated data logging and analysis capabilities.",
      },
    ],
  },
];

export const getProjectsByCategory = (category: Project["category"]) => {
  return projects.filter((project) => project.category === category);
};

export const getProjectById = (id: string) => {
  return projects.find((project) => project.id === id);
};
