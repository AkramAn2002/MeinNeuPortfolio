import switchsimDashboard from "../assets/projects/switchsim-dashboard.webp";
import switchsimDetail from "../assets/projects/switchsim-detail.webp";
import chatapp from "../assets/projects/chatapp.webp";
import comfystore from "../assets/projects/comfystore.webp";
import flightsimulation from "../assets/projects/flightsimulation.webp";

/**
 * Projects shown in the Projects section.
 * - `featured: true` puts the project in the large 3D showcase at the top.
 * - `categories` feed the filter pills (built automatically from this list).
 */
export const projects = [
  {
    id: "switchsim",
    featured: true,
    title: "SwitchSim",
    subtitle: "Card authorization switch · ISO 8583",
    year: "2026",
    categories: ["Payments", "Full-stack", "Backend"],
    description:
      "A payment authorization switch that receives real ISO 8583 messages over TCP and approves or declines every transaction in milliseconds.",
    moreDetails:
      "The Spring Boot + jPOS backend decodes each 0100 request, runs an ordered rule engine and answers with the right DE 39 response code. Reversals (0400) restore the account balance. Every ISO message is stored with the PAN masked and the PIN block removed, and each transaction is pushed live to a React dashboard over WebSocket/STOMP.",
    highlights: [
      "8-rule authorization engine with DE 39 codes",
      "ISO 9564 format 0 PIN block verification",
      "0400 reversals and masked ISO message journal",
      "Real-time dashboard over WebSocket / STOMP",
    ],
    stack: ["Java 21", "Spring Boot", "jPOS", "PostgreSQL", "React", "TypeScript", "WebSocket", "Docker"],
    image: switchsimDashboard,
    secondaryImage: switchsimDetail,
    links: [
      { label: "Backend", href: "https://github.com/AkramAn2002/switchsim-backend" },
      { label: "Frontend", href: "https://github.com/AkramAn2002/switchsim-frontend" },
    ],
  },
  {
    id: "akan-chat",
    title: "Akan Chat",
    subtitle: "Real-time messaging",
    year: "2024",
    categories: ["Full-stack", "Backend"],
    description:
      "A real-time chat application designed to enable seamless communication between users.",
    moreDetails:
      "The back-end is built using Jakarta EE and Spring Boot, providing efficient management of message exchanges. Asynchronous communication ensures instant messaging without delays.",
    highlights: ["Instant messaging over WebSockets", "Asynchronous message handling"],
    stack: ["Spring Boot", "Jakarta EE", "WebSockets", "MySQL"],
    image: chatapp,
    links: [{ label: "GitHub", href: "https://github.com/AkramAn2002/ChatApp" }],
  },
  {
    id: "comfy-store",
    title: "Comfy Store",
    subtitle: "E-commerce platform",
    year: "2024",
    categories: ["Full-stack"],
    description:
      "An e-commerce website built using the MERN stack for a smooth shopping experience.",
    moreDetails:
      "The back-end API is powered by Express and Node.js with MongoDB for data storage. The React front-end includes navigation, search, and shopping cart features.",
    highlights: ["Product search and filters", "Shopping cart with Redux"],
    stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "REST API"],
    image: comfystore,
    links: [{ label: "GitHub", href: "https://github.com/AkramAn2002/ComfyStore" }],
  },
  {
    id: "flight-simulation",
    title: "Flight Simulation",
    subtitle: "Ticket reservation system",
    year: "2025",
    categories: ["Desktop", "Backend"],
    description:
      "Java Swing-based flight ticket reservation system with an interactive UI.",
    moreDetails:
      "Users can search, book, and manage flights. MySQL stores flight schedules, customers, and reservations for efficient management.",
    highlights: ["Search, booking and management of flights", "Relational model for schedules and reservations"],
    stack: ["Java", "Swing", "MySQL"],
    image: flightsimulation,
    links: [{ label: "GitHub", href: "https://github.com/AkramAn2002/FlightSimulation" }],
  },
];
