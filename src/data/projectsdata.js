import switchsimDashboard from "../assets/projects/switchsim-dashboard.webp";
import switchsimDetail from "../assets/projects/switchsim-detail.webp";
import fraudguard from "../assets/projects/fraudguard-dashboard.webp";
import reconpay from "../assets/projects/reconpay-dashboard.webp";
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
    id: "fraudguard",
    status: "In progress",
    title: "FraudGuard",
    subtitle: "Real-time card fraud detection",
    year: "2026",
    categories: ["Payments", "Full-stack", "Backend"],
    description:
      "A fraud monitoring platform that scores every card transaction in real time and puts suspicious ones in front of an analyst.",
    moreDetails:
      "Transactions stream in through Kafka (fed by SwitchSim). A rule engine adds weighted points (velocity, risky country, unusual amount, risky MCC) using each card's recent history kept in Redis, and creates an alert from a score of 60. Analysts work the alert queue in React, with an AI copilot (Spring AI) that summarises each case and answers questions in plain language — the final decision always stays human. UI fully designed; backend in development.",
    highlights: [
      "Kafka stream scoring with a weighted rule engine",
      "Card profiles and velocity checks in Redis",
      "Alert queue, investigations and analyst decisions",
      "AI copilot: case summaries and natural-language search",
    ],
    stack: ["Java 21", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "Keycloak", "Spring AI", "React"],
    image: fraudguard,
    links: [],
  },
  {
    id: "reconpay",
    status: "In progress",
    title: "ReconPay",
    subtitle: "Authorization / clearing reconciliation",
    year: "2026",
    categories: ["Payments", "Backend"],
    description:
      "A back-office tool that matches each day's card authorizations against Visa BASE II and Mastercard IPM clearing files and flags every discrepancy.",
    moreDetails:
      "Nightly Spring Batch jobs import the clearing files, match each line to its authorization by ARN, card, amount and date, and classify what is left: clearing without authorization, authorization without clearing, amount difference or duplicate. Back-office users work the discrepancies in React, export Excel reports, and get help from an AI agent that suggests the likely cause (FX fees, partial refund…) and explains failed batches. UI fully designed; backend in development.",
    highlights: [
      "Spring Batch imports of BASE II and IPM files",
      "Matching rules with FX and partial-refund tolerances",
      "Discrepancy workflow and Excel exports",
      "AI agent that explains discrepancies and failed batches",
    ],
    stack: ["Java 21", "Spring Boot", "Spring Batch", "PostgreSQL", "Apache POI", "Spring AI", "React"],
    image: reconpay,
    links: [],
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
