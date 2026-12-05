export type Project = {
  id: string;
  /** Short label on the card badge, e.g. "Project #01". */
  number: string;
  category?: string;
  title: string;
  /** Small caption in the card thumbnail corner. */
  caption: string;
  icon: "target" | "bug" | "network" | "zap";
  /** Shown in the detail dialog. */
  summary?: string;
  tags?: string[];
  /** Link to the repo, write-up or live demo. */
  href?: string;
};

/**
 * TODO(owner): these four entries reuse the cards from the original design as
 * placeholders. Replace them with your real projects: title, a one-line
 * summary, tags and a link. Cards without a summary or link say so in the dialog.
 */
export const projects: Project[] = [
  { id: "recon-scanner", number: "#01", title: "Nmap Recon Scanner", caption: "PORT_SWEEP", icon: "target" },
  { id: "burp-proxy", number: "#02", category: "AppSec", title: "Burp Suite Pro Proxy", caption: "WEB_PROXY", icon: "bug" },
  { id: "packet-analysis", number: "#03", category: "NetSec", title: "Wireshark Packet Analysis", caption: "DPI_STREAM", icon: "network" },
  { id: "metasploit", number: "#04", category: "Exploit", title: "Metasploit Framework", caption: "PAYLOAD_GEN", icon: "zap" },
];
