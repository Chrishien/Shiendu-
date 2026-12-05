/**
 * Personal details and site-wide links.
 *
 * TODO(owner): replace the placeholder URLs below with your real ones.
 * Everything that shows your name, links or contact details reads from here.
 */
export const profile = {
  firstName: "Chrishien",
  lastName: "Villena",
  initials: "CV",
  role: "Aspiring Cybersecurity Student",
  nodeId: "0X7E2",
  bio: "Passionate about cybersecurity, identifying vulnerabilities, understanding cyber threats, and developing secure digital systems. Focused on continuously learning and applying security concepts through hands-on projects.",
  statusLine: "status: monitoring network packets // intrusion detection active",
  latency: "1.2ms",
  availability: "Available for roles & contracts",
  contactBlurb:
    "Available for security analyst internships, threat defense projects, CTF collaborations, and vulnerability research.",
} as const;

export const links = {
  /** Put your resume PDF at /public/resume.pdf */
  resume: "/resume.pdf",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  email: "mailto:",
} as const;

/** Anchor targets used by the header nav and calls to action. */
export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Automation", href: "#lab" },
  { label: "About & Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

/** Right-hand "stream" panel in the hero. */
export const heroPanel = {
  handle: "KURI",
  location: "ISE'S_WORLD",
  coordinates: "14°N 121°E",
  primaryRole: "Cybersecurity",
  coreFocus: "Vulnerability Analysis",
  engine: "v8_TURBO",
  fps: 120,
  /**
   * Optional photo/video for the panel. Drop a file in /public/media and set
   * e.g. { src: "/media/hero.jpg", alt: "Portrait of Chrishien" }.
   */
  media: null as { src: string; alt: string } | null,
};
