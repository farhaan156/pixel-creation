// ──────────────────────────────────────────────────────────────
//  All the editable content for the site lives in this file.
//  Add a project by adding an object to `projects` (live work)
//  or `upcoming`. Drop images/videos into /public/projects/.
// ──────────────────────────────────────────────────────────────

export const CONTACT_EMAIL = "PixelCreation@gmail.com";

export type Service = { name: string; description: string; fit: string };

export const services: Service[] = [
  { name: "Landing Pages", description: "Single-page sites for one goal: offers, calls, and campaigns.", fit: "Campaigns & offers" },
  { name: "Basic Websites", description: "Clean, budget-friendly websites for startups taking their first step online.", fit: "Startups" },
  { name: "Portfolio & Personal Sites", description: "Showcase your work, case studies, or personal brand.", fit: "Creatives & freelancers" },
  { name: "Blogs & Media Sites", description: "Publish articles, news, and guides with a platform built for your voice.", fit: "Writers & publishers" },
  { name: "Business & Brochure Websites", description: "Showcase your identity, services, and contact info. For local companies and consultants.", fit: "Local businesses" },
  { name: "Booking, Event & Directory Sites", description: "Scheduling, ticket sales, or business, job, and real estate listings.", fit: "Venues & listings" },
  { name: "Membership, Forum & Non-Profit Sites", description: "Paid subscriptions, communities, or donations. Bring people together.", fit: "Communities & NPOs" },
  { name: "E-Commerce Websites", description: "Online shops with carts and checkout. Turn browsers into customers.", fit: "Online stores" },
  { name: "Custom Web Apps", description: "Tools and platforms built around the way your business actually works.", fit: "Bespoke products" },
];

export type Founder = { name: string; linkedin: string; role: string; description: string; /** Optional photo, e.g. "/team/farhaan.jpg" (put it in /public/team/) */ photo?: string };

export const founders: Founder[] = [
  { name: "Jayden Dheaesh Nundlall", linkedin: "https://www.linkedin.com/in/jayden-dheaesh-nundlall-a095b92b3/", role: "CO-FOUNDER & LEAD CREATOR", description: "Passionate about leadership and innovation, pioneering digital solutions that bridge struggle and success." },
  { name: "Farhaan Amie", linkedin: "https://www.linkedin.com/in/farhaan-amie-256b97378/", role: "CO-FOUNDER & LEAD DESIGNER", description: "Turns rough sketches into masterpieces, over-delivering on extraordinary visual and user experiences." },
  { name: "Ghivarn Khiali", linkedin: "https://www.linkedin.com/in/ghivarn-khiali-336ba0428/", role: "CO-FOUNDER & LEAD PRODUCER", description: "Drives operations, marketing, design, and client relationships built on teamwork and trust." },
];

export const principles = ["CREATIVE THINKING", "PURPOSEFUL DESIGN", "THOUGHTFUL DEVELOPMENT", "BUILT TOGETHER"];

// ── Projects ──────────────────────────────────────────────────

export type Project = {
  id: string;
  name: string;
  kind: "website" | "app";
  tagline: string;
  description: string;
  tags: string[];
  highlights: string[];
  /** Poster / still image in /public/projects/ */
  image?: string;
  /** Optional video in /public/projects/ — plays muted on loop. e.g. "/projects/pedal-torque.mp4" */
  video?: string;
  /** Custom illustration used when there is no image or video yet. */
  visual?: "wedding";
  /** Small app icon shown next to the name, in /public/projects/. */
  icon?: string;
  /** Live link, if there is one. */
  link?: string;
};

export const projects: Project[] = [
  {
    id: "pedal-torque",
    name: "Pedal Torque",
    kind: "website",
    tagline: "Automotive culture, uncensored.",
    description:
      "A bold, editorial website for a car-culture brand. Oversized type, high-contrast colour and cinematic imagery turn the love of cars into a story-led experience.",
    tags: ["Website", "Brand-led design", "Editorial"],
    highlights: ["Oversized, high-impact typography", "Story, Verdict and Watch sections", "Cinematic hero with layered colour"],
    image: "/projects/pedal-torque.jpg",
    // video: "/projects/pedal-torque.mp4",
    // link: "https://...",
  },
  {
    id: "wedding-cam",
    name: "Wedding Cam",
    kind: "app",
    tagline: "A digital disposable camera for your big day.",
    description:
      "Every guest becomes a photographer. Guests scan a QR code, drop in their photos and videos, and the couple gets a live feed of the whole day, ready to download in full quality.",
    tags: ["Web app", "QR code", "Photo & video"],
    highlights: ["Couple setup with a unique, printable QR code", "Guests bulk-upload photos and videos, with no app to install", "Live photo feed and one-click zip download of every high-res file"],
    visual: "wedding",
    icon: "/projects/wedding-cam-icon.jpg",
  },
];

export type UpcomingProject = {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
};

export const businessPal = {
  name: "Business Pal",
  tagline: "An all-in-one, adaptable operational engine designed to eliminate daily business expenses and stress for every business owner.",
  image: "/projects/business-pal-poster.jpg",
  video: "/projects/business-pal.mp4",
  capabilities: [
    { title: "Inventory & Schedule", text: "Centralizes product tracking and unifies team schedules in one real-time operational dashboard.", icon: "box" },
    { title: "Automated Inquiries", text: "Instantly answers customer inquiries to maintain high engagement without manual intervention.", icon: "bot" },
    { title: "Streamlined Marketing", text: "Automates promotional campaigns to increase sales velocity and retain repeat buyers.", icon: "chart" },
  ],
  insideTheApp: ["Dashboard", "Cashflow AI", "Invoice Scanner", "Calendar", "AI Assistant"],
  industries: ["Retail stores", "Auto dealerships", "Restaurants", "Service providers"],
  design: [
    { title: "Flexible core architecture", text: "The engine dynamically morphs to fit diverse business models, with no custom coding." },
    { title: "Multi-industry reach", text: "Built for retail stores, auto dealerships, restaurants and service providers." },
    { title: "Zero-friction workflow", text: "The system tunes its workflows to your specific product catalog and operating style." },
  ],
  setup: [
    { title: "Sign up", text: "Create an account in seconds with zero complex upfront configuration." },
    { title: "Enter details", text: "Provide your business name and primary industry type." },
    { title: "Upload file", text: "Import your raw inventory dataset in standard spreadsheet formats." },
    { title: "Auto-configure", text: "Business Pal configures your catalog, rules, and workflows automatically." },
  ],
  takeaways: [
    { title: "Eliminate daily operational friction", text: "By bringing inventory, customer support, marketing, and scheduling under one roof, owners reclaim hours every day to focus on growth." },
    { title: "Universal adaptability, zero code", text: "Engineered to adapt to any business vertical out-of-the-box through intelligent, automated setup routines." },
  ],
};

export const service24 = {
  name: "Service /24",
  tagline: "A passion project, built the slow, careful way.",
  description:
    "Service /24 is a passion project that demands serious planning, design and security. We're taking our time to get every layer right before we show it off.",
  phases: ["Planning", "Design", "Security"],
};
