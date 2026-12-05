export type Credential = {
  id: string;
  issuer: string;
  /** Short label shown on the tab. */
  tabLabel: string;
  title: string;
  /** Everything below is optional; the detail card hides rows that are missing. */
  status?: string;
  credentialId?: string;
  accreditationDate?: string;
  skills?: string[];
  proofHash?: string;
  ledger?: string;
  verifyUrl?: string;
};

/**
 * TODO(owner): only CompTIA Security+ has full details (copied from the design
 * mockup). Fill in the other credentials once you have the real IDs, dates and
 * verification links. Do not publish details you cannot back up.
 */
export const credentials: Credential[] = [
  {
    id: "security-plus",
    issuer: "CompTIA",
    tabLabel: "Sec+ SY0-701",
    title: "CompTIA Security+ (SY0-701)",
    status: "Active // 2024-2027",
    credentialId: "COMP-SEC-9924810-CV",
    accreditationDate: "Oct 2024 // Validated",
    skills: ["Network Security", "Threat Intelligence", "Incident Response", "Risk Mitigation"],
    proofHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    ledger: "ETH-SEC",
  },
  {
    id: "jr-pen",
    issuer: "TryHackMe",
    tabLabel: "JPT / Jr Pen",
    title: "TryHackMe Jr Penetration Tester",
  },
  {
    id: "cc",
    issuer: "ISC2",
    tabLabel: "Certified CC",
    title: "ISC2 Certified in Cybersecurity (CC)",
  },
  {
    id: "btl1",
    issuer: "BTL1",
    tabLabel: "Blue Team Lvl1",
    title: "Blue Team Level 1 (BTL1)",
  },
];
