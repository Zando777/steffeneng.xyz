// Import LiDAR project images
import lidarOutput from "@/assets/projects/lidar-esp32/LiDAROutput.jpg";
import lidarPerfboard from "@/assets/projects/lidar-esp32/perfBoardMotDriver.jpg";
import lidarBreadboard from "@/assets/projects/lidar-esp32/breadboardCircuit.jpg";
import lidarSchematic from "@/assets/projects/lidar-esp32/schematic.png";

// Import ESP-NOW Controller project images
import espNowImg8160 from "@/assets/projects/esp-now-controller/IMG_8160.jpg";
import espNowImg8159 from "@/assets/projects/esp-now-controller/IMG_8159.jpg";
import espNowImg8156 from "@/assets/projects/esp-now-controller/IMG_8156.jpg";
import espNowImg8153 from "@/assets/projects/esp-now-controller/IMG_8153.jpg";
import espNowImg8150 from "@/assets/projects/esp-now-controller/IMG_8150.jpg";
import espNowImg8148 from "@/assets/projects/esp-now-controller/IMG_8148.jpg";
import espNowCad1 from "@/assets/projects/esp-now-controller/CAD1.png";
import espNowCad2 from "@/assets/projects/esp-now-controller/CAD2.png";
import espNowCad3 from "@/assets/projects/esp-now-controller/CAD3.png";
import espNowCad4 from "@/assets/projects/esp-now-controller/CAD4.png";
import espNowCad5 from "@/assets/projects/esp-now-controller/CAD5.png";
import espNowCad6 from "@/assets/projects/esp-now-controller/CAD6.png";
import espNowCad7 from "@/assets/projects/esp-now-controller/CAD7.png";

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
  externalLinks?: {
    title: string;
    url: string;
  }[];
  detailedSections?: {
    title: string;
    content: string;
  }[];
}

export const projects: Project[] = [
  // Personal Projects
  {
    id: "fpv-drones",
    title: "FPV Drones",
    shortDescription: "High-performance racing and cinematic FPV drones, built and piloted since age 13.",
    fullDescription: "I've spent most of my life immersed in the world of FPV drones—an obsession that started when I built my first quadcopter at 13. From that shaky maiden flight (captured on video as both the first and last flight of that airframe) to designing, building, and tuning high-performance racing drones and cinematic rigs, I've continuously pushed the limits of what's possible with custom UAVs. Over the years, I've refined my skills in electronics, aerodynamics, radio systems, and flight control tuning, mastering the balance between raw speed, precision handling, and silky-smooth cinematic capture. Whether ripping through racetracks at high-G turns or choreographing aerial shots that feel like they belong in a film, FPV drones have been my testbed for engineering creativity, hands-on problem solving, and precision piloting—skills that directly fuel my approach to robotics and automation today.",
    category: "personal",
    tags: ["Drones", "FPV", "Electronics", "Flight Control", "Aerodynamics", "PID Tuning", "Racing"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7287.jpg",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7287.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_4037.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7345.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7348.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7350.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7353.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7354.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7355.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7356.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/FPV Drones/images/IMG_7357.jpg",
    ],
  },
  {
    id: "6dof-amr-platform",
    title: "6DOF AMR Test Platform",
    shortDescription: "Intelligent autonomous mobile robot with 6-DOF arm, LiDAR, vision, and voice command integration.",
    fullDescription: "This project explores the development of an intelligent Autonomous Mobile Robot (AMR) equipped with a 6-degree-of-freedom robotic arm, capable of navigating and interacting with both the environment and a user through verbal commands. The idea is to have a helper robot to assist with retrieving and delivering tools to me when I'm working underneath my car. The platform integrates 2D LiDAR and camera-based perception for object detection and environmental awareness.\n\nThe rover's drive system repurposes motors from hoverboards, with STM32-based ESCs re-flashed to accept control commands from an Arduino (or equivalent) using the SimpleFOC library to achieve precise closed-loop motor control. Custom mecanum wheels replace standard tires to enable omnidirectional movement.\n\nI have begun the CAD design of the robot, as well as the design of a custom stepper driver board, including end-stop and encoder integration, Bluetooth and Wi-Fi connectivity, and power step-down circuitry. On the software side, I have deployed YOLO object recognition on a Raspberry Pi 5 and am working to integrate voice command comprehension through a large language model. The complete system is planned to operate under ROS 2 to unify perception, control, and motion planning. This project is ongoing and was started in August 2025.",
    category: "personal",
    tags: ["ROS2", "YOLO", "LiDAR", "Mecanum Wheels", "SimpleFOC", "LLM", "Raspberry Pi", "CAD", "STM32"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/6DOF AMR Test Platform/images/1.jpg",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/6DOF AMR Test Platform/images/1.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/6DOF AMR Test Platform/images/2.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/6DOF AMR Test Platform/images/3.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/6DOF AMR Test Platform/images/4.webp",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/6DOF AMR Test Platform/images/5.jpg",
    ],
    // cadModelUrl temporarily disabled due to loading issues
    // cadModelUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/6DOF AMR Test Platform/cad/6DOF AMR Test Platform.obj",
  },
  {
    id: "rl-solar-heating",
    title: "RL Solar Water Heating IoT System",
    shortDescription: "Solar water heating optimization using reinforcement learning and IoT hardware.",
    fullDescription: "This project is a solar water heating optimization system that combines IoT hardware with reinforcement learning to intelligently control water circulation between solar water panels and a water storage tank. Temperature sensors monitor the system's conditions, while an Arduino Mega handles data collection, water pump relay control, and temperature and pump status outputs on a screen. An ESP32 bridges the hardware to an MQTT broker running on a laptop, where Python scripts process sensor data and apply an RL agent that learns the most efficient pump operation strategies. By integrating external factors such as time of day and weather forecasts through APIs, the system not only reacts to current conditions but also anticipates changes, improving energy efficiency and maximizing the use of solar heating. A simulator/digital twin is being developed to allow testing and training the RL agent without hardware, accelerating development and ensuring robustness before real-world deployment. The aim here is to test the efficacy of a RL system on a graspable real world control problem and see if it can produce improved control methods, thus improving the energy harnessed from the sun and reducing pump power consumption.",
    category: "personal",
    tags: ["Reinforcement Learning", "IoT", "MQTT", "Arduino", "ESP32", "Python", "ML", "Optimization"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/RL Solar Water Heating IoT System/images/3.jpeg",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/RL Solar Water Heating IoT System/images/3.jpeg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/RL Solar Water Heating IoT System/images/1.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/RL Solar Water Heating IoT System/images/2.jpeg",
    ],
  },
  {
    id: "quadruped-force-sensing",
    title: "Robotic Quadruped Paw Force Sensing",
    shortDescription: "Novel paw-level force sensing prototype for robotic quadruped locomotion control.",
    fullDescription: "I am fascinated by robotic quadrupeds, particularly in enabling natural and agile gaits. A key challenge I've identified in robot dogs is accurately quantifying the force on each foot, which is essential for tuning control systems to achieve running, jumping, and other dynamic motions.\n\nTo explore this problem without building a full robot dog—which requires twelve actuators (three per leg) and is prohibitively expensive—I developed a paw-level sensing prototype. I embedded a Hall effect sensor into a paw structure, with a flexible TPU \"paw pad\" containing a magnet that deflects under load toward the sensor. I characterized the system by correlating Hall effect readings with the applied force, measured using a scale and a leg stand, to understand the compression behavior of the TPU pad under load.\n\nThis work forms the foundation for future development, and once sufficient resources are available, I plan to integrate this sensing system into a full quadruped platform.",
    category: "personal",
    tags: ["Robotics", "Force Sensing", "Hall Effect", "TPU", "3D Printing", "Control Systems", "Quadruped"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Robotic Quadruped Paw Force Sensing/images/1 copy.jpg",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Robotic Quadruped Paw Force Sensing/images/1 copy.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Robotic Quadruped Paw Force Sensing/images/2 copy.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Robotic Quadruped Paw Force Sensing/images/3 copy.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Robotic Quadruped Paw Force Sensing/images/4 copy.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Robotic Quadruped Paw Force Sensing/images/5 copy.jpg",
    ],
  },
  {
    id: "iot-alexa-blinds",
    title: "IoT Alexa Auto-blinds",
    shortDescription: "ESP32-based smart blind actuator with Alexa integration and home automation.",
    fullDescription: "While studying in England, I noticed how much of a difference sunlight made to my daily routine and wanted a way to optimize natural light in my room. This led me to design and build an ESP32-based smart blind actuator that could intelligently open and close my blinds. The system interfaced with my smart lighting setup to ensure my room was always lit when I was home, allowed me to close blinds remotely if I had forgotten, and ensured I woke up with natural light whenever possible.\n\nThe device used a geared stepper motor mechanically coupled to the blinds, replacing one of the existing mounts and the pull chain. An ESP32 microcontroller managed control logic and integrated with Amazon Alexa, enabling scheduling, voice control, and full integration into my home automation system.\n\nThis project combined mechanical design, embedded programming, and IoT integration, resulting in a practical device that enhanced everyday comfort through small-scale automation.",
    category: "personal",
    tags: ["ESP32", "IoT", "Alexa", "Home Automation", "Stepper Motor", "Smart Home", "3D Printing"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/IoT Alexa Auto-blinds/images/Autoblinds1.png",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/IoT Alexa Auto-blinds/images/Autoblinds1.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/IoT Alexa Auto-blinds/images/Autoblinds2.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/IoT Alexa Auto-blinds/images/esp32-drv8825-stepper-motor-driver-wiring-diagram.png",
    ],
  },
  {
    id: "lidar-esp32",
    title: "LiDAR LDS02RR ESP32 Interface",
    shortDescription: "Complete solution for interfacing Xiaomi LDS02RR LiDAR with ESP32, including motor control and visualization.",
    fullDescription: "This project is an extension of the LDS02RR library, developed to enable the use of cheap LiDAR sensors from robot vacuums in robotics projects. It provides a complete solution for interfacing with the Xiaomi LDS02RR LiDAR sensor using an ESP32 microcontroller, including motor control and real-time data visualization.\n\nThe hardware consists of an ESP32 microcontroller connected to the LDS02RR LiDAR sensor via UART, with a custom motor driver circuit built on perfboard to enable precise control of the LiDAR motor. The system reads 360-degree scan data, outputs scan points with angle and distance measurements, features configurable scan frequency (set to 5 Hz), and includes debug options for missed angles and packet inspection. A real-time data processing and plotting script in Processing enables live visualization of the LiDAR data.",
    category: "personal",
    tags: ["ESP32", "LiDAR", "Embedded Systems", "PWM", "UART", "Arduino", "Sensor Integration"],
    imageUrl: lidarOutput,
    images: [
      lidarOutput,
      lidarPerfboard,
      lidarBreadboard,
      lidarSchematic,
    ],
    githubUrl: "https://github.com/Zando777/LiDAR_lds02rr_esp32",
  },
  {
    id: "esp-now-controller",
    title: "ESP-NOW Wireless Controller",
    shortDescription: "Compact ESP32-C3 remote controller with dual joysticks, OLED display, and ESP-NOW communication.",
    fullDescription: "A compact, battery-powered remote controller based on the ESP32-C3 microcontroller, featuring ESP-NOW wireless communication for controlling robots and other devices. This project was completed as a 1-day build, including circuit design, 3D-printed housing, programming, and assembly.\n\nThe controller features dual analog joysticks with full-range calibration, a 0.96\" OLED display providing real-time visual feedback with graphical bar indicators, and ESP-NOW communication enabling direct device-to-device wireless communication without requiring a WiFi network. It's powered by an 18650 rechargeable lithium-ion battery with efficient power management and features an automated joystick calibration system with persistent storage.\n\nThe ergonomic 3D-printed housing enables comfortable handheld operation, making it ideal for robotics projects requiring wireless control.",
    category: "personal",
    tags: ["ESP32-C3", "ESP-NOW", "Wireless", "OLED", "3D Printing", "IoT", "Battery Power", "Controller"],
    imageUrl: espNowImg8160,
    images: [
      espNowImg8160,
      espNowImg8159,
      espNowImg8156,
      espNowImg8153,
      espNowImg8150,
      espNowImg8148,
      espNowCad1,
      espNowCad2,
      espNowCad3,
      espNowCad4,
      espNowCad5,
      espNowCad6,
      espNowCad7,
    ],
    githubUrl: "https://github.com/Zando777/ESP-NOW-Controller",
  },
  
  // University Projects
  {
    id: "autonomous-drawing-robot",
    title: "Autonomous Mobile Drawing Robot",
    shortDescription: "Mecanum-wheeled robot with 3-DOF arm for autonomous navigation and precision drawing under £50 budget.",
    fullDescription: "As part of a university module challenge, I worked in a team of four to design and build a mobile manipulator under strict resource constraints, limited to a £50 budget and a defined set of components. Our solution was a mecanum-wheeled robot equipped with a 3-DOF arm, ultrasonic sensors, and line-following sensors, enabling it to autonomously navigate through gates, follow a track, and precisely draw a cross on a whiteboard.\n\nDespite the tight limitations, we delivered the fastest, most repeatable, and most reliable robot in our cohort—and even outperformed previous years' teams tackling the same challenge. The robot consistently executed the full brief with complete autonomy, showcasing not only robust design but also strong teamwork, problem-solving, and optimization under constraints.",
    category: "university",
    tags: ["Mecanum Wheels", "Arduino", "Ultrasonic Sensors", "Line Following", "Kinematics", "Teamwork", "CAD"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/1.png",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/1.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/2.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/3.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/4.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/5.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/6.JPG",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/7.JPG",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/8.JPG",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/9.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/10.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/11.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/12.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/13.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/images/14.png",
    ],
    cadModelUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Autonomous Mobile Drawing Robot Group Project/cad/Mechatronics robot for web viewing.obj",
  },
  {
    id: "mmr-aerostructure-dissertation",
    title: "Multi-Mobile Robots for Aerostructure Transportation",
    shortDescription: "Novel peer-to-peer relative positioning system using 2D LiDAR for coordinated robot formation control.",
    fullDescription: "For my final year dissertation, I tackled one of the biggest challenges in modern aerospace manufacturing: how to get fleets of autonomous mobile robots working together to transport massive aerostructures. Partnering with Airbus and the Advanced Manufacturing Research Centre (AMRC), I designed and implemented a novel peer-to-peer relative positioning system using only low-cost 2D LiDAR sensors—eliminating the need for expensive infrastructure or heavy computation. My system, built on ROS, Gazebo, and Python, enabled robots to identify each other, coordinate in formation, and navigate dynamic, obstacle-filled environments with centimetre-level accuracy. Tested in both simulation and on Clearpath Dingo robots, the work demonstrated a scalable and flexible solution that paves the way for Airbus to boost aircraft production efficiency through smarter, more adaptable automation.",
    category: "university",
    tags: ["ROS", "LiDAR", "Multi-Robot Systems", "Formation Control", "Python", "Gazebo", "SLAM", "Airbus"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/2.png",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/2.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/1.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/3 copy.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/4 copy.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/5.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/6.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/7.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/8.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/9.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/10.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/11.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/12.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/13.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/MMRs for Aerostructure Transportation/images/14 copy.jpg",
    ],
    externalLinks: [
      { title: "AMRC", url: "https://www.amrc.co.uk/" },
      { title: "Airbus", url: "https://www.airbus.com/en" },
    ],
  },
  {
    id: "project-falcon",
    title: "Project Falcon - Variable Incidence VTOL",
    shortDescription: "Student-led development of variable incidence wing quadcopter for extended range missions.",
    fullDescription: "This student-led project's focus was on developing a large proof of concept aircraft to test patent GB2554977, the efficacy of using a variable incidence wing mounted centrally on a quadcopter. The aim was to increase flight times to enable long range missions while retaining the extremely high maneuverability of a non-fixed wing multirotor. These dynamics would enable use cases in offshore wind, medical aid delivery, and military among many others. The team developed the airframe, wings, electronics and avionics, and control. My focus was on rapid actuation and control of the wing's incidence, and the wing incidence variance algorithm during flight (and accompanying programming).",
    category: "university",
    tags: ["VTOL", "Flight Control", "Patent Testing", "Avionics", "Arduino", "Control Systems", "CAD"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_rend2.png",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_rend2.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_group.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_imu.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_pat1.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_pat2.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_pat3.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_rend1.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_stuff.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Flacon_wing.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/IMG_8131 .jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Project Falcon - Student Led Project/images/Picture1.jpg",
    ],
    externalLinks: [
      { title: "Patent GB2554977", url: "https://www.search-for-intellectual-property.service.gov.uk/GB2554977" },
    ],
  },
  
  // Professional Projects
  {
    id: "magnomatics-gauss-probe",
    title: "Automated CNC Gauss Probe - Magnomatics",
    shortDescription: "3-DOF robotic system for automated magnetic flux mapping and verification in electric motors.",
    fullDescription: "Automated Gauss probing robot: The primary project of my internship with Magnomatics, this robot aimed to automate the tedious and commonly incorrectly executed method of verifying the correct magnet placement in electric motors, while also characterising and mapping the magnetic flux patterns of the magnets to ensure uniformity. The 3-degree-of-freedom robot was designed with integration with the current manufacturing environment, low cost of development and manufacturing, ease of use, and flexibility to assess the whole motor range in mind. I conducted the full CAD modelling, manufacturing (through machining and 3D printing), Actuation and sensing specification and sourcing, electronics design and assembly, and programming.",
    category: "professional",
    tags: ["Robotics", "CAD", "CNC", "Sensors", "Manufacturing", "Electronics", "Arduino", "Testing"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - CNC Gauss Probe/images/1.png",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - CNC Gauss Probe/images/1.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - CNC Gauss Probe/images/2.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - CNC Gauss Probe/images/3.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - CNC Gauss Probe/images/4.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - CNC Gauss Probe/images/5.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - CNC Gauss Probe/images/6.png",
    ],
    externalLinks: [
      { title: "Magnomatics", url: "https://www.magnomatics.com/" },
    ],
  },
  {
    id: "magnomatics-wire-tensioner",
    title: "FOC Wire Tensioning System - Magnomatics",
    shortDescription: "Novel closed-loop stepper motor tensioning system for precision motor winding applications.",
    fullDescription: "I developed a novel wire tensioning system concept as part of R&D efforts to improve electric motor precision winding. The existing winding method relied on short lengths of wire that required frequent replacement, disrupting the process and reducing efficiency. My goal was to enable the use of continuous spools of winding wire while maintaining precise and controlled tension, a critical factor in high-quality stator and coil production.\n\nThe concept employed a custom field-oriented controlled (FOC) closed-loop stepper motor to deliver finely regulated torque, which in turn modulated the force applied by a spring-based tensioning mechanism. This approach provided a dynamic, accurate means of maintaining wire tension. I successfully validated the idea through testing of the closed-loop motor system paired with an AS5600 magnetic rotary encoder.\n\nBeyond control validation, I designed a full preliminary CAD model of the tensioning assembly. This project highlighted the potential of applying advanced motor control strategies in manufacturing R&D.",
    category: "professional",
    tags: ["FOC", "Stepper Motors", "CAD", "R&D", "Control Systems", "Encoders", "Manufacturing"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/images/1.png",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/images/1.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/images/2.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/images/3.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/images/4.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/images/5.png",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/images/6.png",
    ],
    cadModelUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - Wire Tensioning RIg/cad/Roller tensioner system v7.obj",
    externalLinks: [
      { title: "Magnomatics", url: "https://www.magnomatics.com/" },
    ],
  },
  {
    id: "magnomatics-rvdt",
    title: "RVDT Signal Conditioning PCB - Magnomatics",
    shortDescription: "Custom PCB design for aerospace RVDT signal conditioning using AD598 IC.",
    fullDescription: "I designed a Rotary Variable Differential Transformer (RVDT) signal conditioning board for application in electric aerospace systems. Using the datasheet of the AD598 signal conditioning IC as my primary reference, I derived the required circuit architecture and selected the passive components to achieve the intended signal processing characteristics. This process demanded careful interpretation of the IC specifications and mathematical modeling of the circuit to ensure the intended function of the RVDT.\n\nTo validate the design, I first constructed a breadboard prototype, which allowed me to test the circuit's functionality and refine component values before committing to fabrication. Following successful bench testing, I designed and produced a custom PCB, ensuring reliable performance and seamless integration with the existing aerospace electronics stack.\n\nThis project gave me end-to-end experience in electronics design — from schematic development and component selection, through prototyping and debugging, to final PCB production. It also reinforced the importance of datasheet interpretation, practical testing, and iterative development when engineering circuits for high-reliability aerospace applications.",
    category: "professional",
    tags: ["PCB Design", "Aerospace", "Analog Electronics", "AD598", "Signal Processing", "Prototyping"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - RVDT Circuit design/images/1.jpg",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - RVDT Circuit design/images/1.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - RVDT Circuit design/images/2.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - RVDT Circuit design/images/3.jpg",
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/Magnomatics - RVDT Circuit design/images/4.jpg",
    ],
    externalLinks: [
      { title: "Magnomatics", url: "https://www.magnomatics.com/" },
    ],
  },
  {
    id: "aesseal-ocr-automation",
    title: "OCR PDM & SRM Automation - AESSEAL",
    shortDescription: "OCR and VBA automation system for material management and cost optimization in manufacturing.",
    fullDescription: "This project was developed to streamline the process of generating Supplier Relationship Management (SRM) codes for parts designed in Solid Edge, after identifying significant inefficiencies in the manual workflow. The solution leverages optical character recognition (OCR) to extract key characteristics directly from Solid Edge draft files, which are then processed through an Excel VBA script to automatically return the appropriate SRM code to the user's clipboard.\n\nBy automating what was previously a manual task—taking several minutes per drawing and repeated multiple times daily—the system enables rapid identification of the most cost-effective stock materials for manufacturing each assembly component.\n\nThe project was later expanded to include retrospective analysis of the Product Data Management (PDM) system, cataloguing material information for existing product designs. This effort produced a comprehensive materials library that can be integrated with the PDM system, significantly improving the efficiency of managing legacy seals, and saving tens of man hours monthly.",
    category: "professional",
    tags: ["OCR", "VBA", "Automation", "Excel", "PDM", "Manufacturing", "Optimization", "Process Improvement"],
    imageUrl: "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/AESSEAL - OCR PDM & SRM Automation/images/1.jpg",
    images: [
      "https://pub-e79ea034232e424ab9bd06e06778fe67.r2.dev/AESSEAL - OCR PDM & SRM Automation/images/1.jpg",
    ],
    externalLinks: [
      { title: "AESSEAL", url: "https://www.aesseal.com/en/" },
    ],
  },
];

export const getProjectsByCategory = (category: Project["category"]) => {
  return projects.filter((project) => project.category === category);
};

export const getProjectById = (id: string) => {
  return projects.find((project) => project.id === id);
};
