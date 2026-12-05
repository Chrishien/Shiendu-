export type SoftSkill = {
  protocol: string;
  name: string;
  chip: string;
  description: string;
  metric: string;
  score: number;
  icon: "search" | "file" | "radar" | "scale" | "users";
};

export const softSkills: SoftSkill[] = [
  {
    protocol: "P1",
    name: "Analytical Problem Solving",
    chip: "Root-cause isolation",
    description: "Systematic vulnerability discovery, fault-tree mapping, and attack vector isolation.",
    metric: "Tactical score",
    score: 98,
    icon: "search",
  },
  {
    protocol: "P2",
    name: "Incident Documentation",
    chip: "CVE / CVSS briefings",
    description: "Actionable CVE write-ups, incident debriefs, and executive disclosure transparency.",
    metric: "Clarity metric",
    score: 95,
    icon: "file",
  },
  {
    protocol: "P3",
    name: "Active Threat Research",
    chip: "Zero-day research",
    description: "Persistent CTF triumphs, home lab exploration, zero-day vector deep dives.",
    metric: "Research index",
    score: 99,
    icon: "radar",
  },
  {
    protocol: "P4",
    name: "Ethical Judgment",
    chip: "White-hat ethics",
    description: "Strict white-hat ethics, coordinated vuln disclosures, and rigorous integrity.",
    metric: "Ethics compliance",
    score: 100,
    icon: "scale",
  },
  {
    protocol: "P5",
    name: "Team Collaboration",
    chip: "Purple team synergy",
    description: "Red/Blue bridge building, cross-team security mentorship, purple team flow.",
    metric: "Synergy factor",
    score: 92,
    icon: "users",
  },
];

