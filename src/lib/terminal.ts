/**
 * Simulated shell for the CTF lab. Pure logic, no React: give it a command and
 * the current session, get back what to print and the next session.
 * Nothing here touches a network. All output is scripted.
 */

export type Line = { tone: "plain" | "dim" | "ok" | "warn"; text: string };

export type Output =
  | { kind: "lines"; lines: Line[] }
  | { kind: "flag"; flag: string; notes: string[] };

export type Session = { connected: boolean; authenticated: boolean };

export type RunResult = {
  output: Output | null;
  session: Session;
  clear?: boolean;
};

export const TARGET_HOST = "target.infra.corp";
export const TARGET_IP = "192.168.1.105";
export const FLAG = "FLAG{CONGRATS_YOU_HAVE_VISITED_MY_PORTFOLIO}";

export const initialSession: Session = { connected: true, authenticated: true };

export const shortcuts = [
  { label: "1. Run Nmap", command: `nmap -sV -sC -Pn -T4 ${TARGET_IP}` },
  { label: "2. FTP Connect", command: `ftp ${TARGET_HOST}` },
  { label: "3. Anonymous Auth", command: "anonymous" },
  { label: "4. cat francoise.txt", command: "cat francoise.txt" },
] as const;

export const banner: Line[] = [
  { tone: "plain", text: "Chrishien Villena Security Matrix [Version 2.4.0-release]" },
  { tone: "plain", text: `CTF Target: ${TARGET_HOST} | Status: HOST DETECTED` },
  {
    tone: "dim",
    text: "Tip: Click the shortcut buttons above or type commands: nmap, ftp target.infra.corp, anonymous, ls, cat francoise.txt",
  },
];

const lines = (tone: Line["tone"], ...text: string[]): Output => ({
  kind: "lines",
  lines: text.map((t) => ({ tone, text: t })),
});

const solved: Output = {
  kind: "flag",
  flag: FLAG,
  notes: [
    "Verified exploit vector: vsftpd 2.3.4 unauthenticated perimeter leak.",
    "Defensive recommendation: Disable anonymous FTP, enforce SFTP/SSH keys, restrict ingress port 21.",
  ],
};

export function runCommand(raw: string, session: Session): RunResult {
  const input = raw.trim();
  const [cmd = "", ...args] = input.split(/\s+/);
  const keep = (output: Output | null, next: Session = session): RunResult => ({ output, session: next });

  switch (cmd.toLowerCase()) {
    case "":
      return keep(null);

    case "clear":
      return { output: null, session, clear: true };

    case "help":
      return keep(
        lines("dim", "Available commands:", "  nmap <ip>            scan the target", `  ftp ${TARGET_HOST}   open an FTP session`, "  anonymous            log in as the anonymous user", "  ls                   list files", "  cat <file>           print a file", "  clear                clear the screen"),
      );

    case "nmap":
      return keep(
        lines(
          "plain",
          `Starting Nmap 7.94 ( https://nmap.org ) -- simulated lab output`,
          `Nmap scan report for ${TARGET_HOST} (${TARGET_IP})`,
          "Host is up (0.0012s latency).",
          "PORT   STATE SERVICE VERSION",
          "21/tcp open  ftp     vsftpd 2.3.4",
          "| ftp-anon: Anonymous FTP login allowed (FTP code 230)",
          "|_-rw-r--r--  1 0  0  58 Oct 12 francoise.txt",
          "22/tcp open  ssh     OpenSSH 4.7p1 Debian 8ubuntu1",
          "80/tcp open  http    Apache httpd 2.2.8",
          "Nmap done: 1 IP address (1 host up) scanned in 7.41 seconds",
        ),
      );

    case "ftp": {
      if (args[0] !== TARGET_HOST && args[0] !== TARGET_IP) {
        return keep(lines("warn", `ftp: usage: ftp ${TARGET_HOST}`));
      }
      return keep(
        lines("plain", `Connected to ${TARGET_HOST}.`, "220 (vsFTPd 2.3.4)", "Name: anonymous login is allowed. Type `anonymous` to continue."),
        { connected: true, authenticated: false },
      );
    }

    case "anonymous":
      if (!session.connected) {
        return keep(lines("warn", `Not connected. Run: ftp ${TARGET_HOST}`));
      }
      return keep(lines("ok", "230 Login successful.", "Remote system type is UNIX. Using binary mode to transfer files."), {
        connected: true,
        authenticated: true,
      });

    case "ls":
      return keep(
        session.authenticated
          ? lines("plain", "-rw-r--r--  1 0  0  58 Oct 12  francoise.txt")
          : lines("plain", "notes.md   scans/   wordlists/"),
      );

    case "cat":
      if (args[0] !== "francoise.txt") {
        return keep(lines("warn", `cat: ${args[0] ?? "(missing file)"}: No such file or directory`));
      }
      if (!session.authenticated) {
        return keep(lines("warn", "cat: francoise.txt: not found here. Connect with ftp first (shortcuts 2 and 3)."));
      }
      return keep(solved);

    default:
      return keep(lines("warn", `${cmd}: command not found. Type \`help\` for the list.`));
  }
}
