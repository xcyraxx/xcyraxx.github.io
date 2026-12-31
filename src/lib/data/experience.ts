export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary?: string;
  points: string[];
};

/** Ordered reverse-chronologically (most recent first). */
export const experience: Role[] = [
  {
    company: "IrisWebX Global Technologies",
    title: "DevSecOps Engineer",
    period: "Dec 2026 – Present",
    points: [
      "Run and secure the production Linux server behind a multi-college learning platform, keeping each college's app and database isolated.",
      "Deploy with Docker Compose and PM2 behind Nginx with automatic HTTPS, using locked-down containers (non-root, read-only, no extra privileges).",
      "Test the platform's web apps and APIs for authentication, access control, and business logic flaws, and work through the fixes.",
      "Host live video classes on self-hosted Jitsi, with signed, per-room access tickets that keep uninvited users out.",
      "Automate college setup, backups, health checks, and server hardening with shell scripts, and maintain PostgreSQL and SQLite databases.",
    ],
  },
  {
    company: "Kerala Police",
    title: "Cyber Security Intern",
    period: "Jun 2026 – Jul 2026",
    location: "Thiruvananthapuram",
    points: [
      "Assisted cybercrime investigators with digital evidence documentation, phishing analysis, and malware case triage.",
    ],
  },
  {
    company: "CyberEthic",
    title: "Cyber Security Analyst Intern",
    period: "May 2026 – Jun 2026",
    location: "Remote",
    points: [
      "Penetration tested client web applications and reported critical SQL injection, hardcoded secrets, and broken authentication.",
    ],
  },
  {
    company: "Buffer Sec",
    title: "Cyber Security Engineer Intern",
    period: "Feb 2026 – Apr 2026",
    location: "Remote",
    summary:
      "Found auth, API, and logic flaws across six production apps via manual testing and Android instrumentation, with CVSS-scored remediation reports.",
    points: [
      "Identified authentication, authorization, API, and business logic flaws across six production applications through manual testing and Android instrumentation.",
      "Delivered remediation reports with CVSS scoring, reproducible PoCs, and fix guidance for engineering teams.",
    ],
  },
];

export const independentResearch: string[] = [
  "Responsibly disclosed three Android security issues that KeePassDX fixed and credited in v4.6.0–v4.6.1, including one rated High by the maintainers.",
  "Bounty recipient, Hack ShaktiDB 2026 (IITM Pravartak), one of 11 among 87 reporting researchers.",
  "Reported vulnerabilities in government web and mobile applications to CERT-In through its coordinated disclosure process.",
  "Found broken access control in a campus portal using only a low-privileged student account: cross-account data access, missing role checks, and exposed cloud configuration.",
];

export type Certification = { name: string; year: string };

export const certifications: Certification[] = [
  { name: "CWL Cloud Security Fundamentals (CSF)", year: "2026" },
  { name: "TryHackMe Junior Penetration Tester (PT1)", year: "2026" },
  { name: "EC-Council CPENT v2 AI", year: "2026" },
  { name: "CWL Certified Cyber Security Analyst (C3SA)", year: "2026" },
  { name: "ThunderCipher TC-VAPT", year: "2026" },
  { name: "Google Cybersecurity Professional Certificate", year: "2025" },
];

export const education = {
  degree:
    "Bachelor of Technology in Computer Science and Engineering (Cyber Security)",
  school: "Rajadhani Institute of Engineering and Technology",
  place: "Thiruvananthapuram, India",
  period: "2023–2027",
};

export const leadership = {
  title: "Campus Lead",
  org: "ROOT RIET",
  period: "Mar 2026 – Present",
  summary:
    "Built a 600+ member campus cybersecurity community and led LUN4R CTF 2026 (1,100+ participants, 500+ teams, ₹1,00,000 prize pool).",
  points: [
    "Built and led a student cybersecurity community of 600+ members through hands-on training and peer mentorship.",
    "Ran 10+ technical workshops on web exploitation, CTF strategy, and practical security testing.",
    "Led LUN4R CTF (₹1,00,000 prize): 12h qualifier (1,100+ participants, 500+ teams) and 24h onsite final.",
    "Designed competition challenges and deployed the CTF infrastructure.",
  ],
};

export type SkillGroup = { group: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    group: "Web & API",
    items: [
      "BOLA",
      "BFLA",
      "IDOR",
      "JWT",
      "Authentication & Authorization Testing",
      "SQL Injection",
      "Business Logic Flaws",
      "Burp Suite",
      "SQLMap",
      "FFUF",
    ],
  },
  {
    group: "Active Directory & Windows",
    items: [
      "Domain Enumeration",
      "Kerberoasting",
      "Pass-the-Hash",
      "Pass-the-Ticket",
      "Lateral Movement",
      "Windows Privilege Escalation",
      "Pivoting & Tunneling",
    ],
  },
  {
    group: "Red Team & Network",
    items: ["Havoc", "Sliver", "Nmap", "Metasploit", "Hashcat", "Hydra"],
  },
  {
    group: "Cloud",
    items: [
      "AWS / Azure / GCP Security",
      "IAM Misconfigurations",
      "Storage Misconfigurations",
      "Cloud Logging",
    ],
  },
  {
    group: "Mobile & Reverse Engineering",
    items: [
      "Android Static & Dynamic Analysis",
      "Frida",
      "JADX",
      "MobSF",
    ],
  },
  {
    group: "Development & Infrastructure",
    items: [
      "Python",
      "C",
      "C#",
      "Jython",
      "FastAPI",
      "Linux",
      "Docker",
      "Nginx",
      "PostgreSQL",
      "Shell Scripting",
      "Container & Server Hardening",
      "AWS EC2",
      "Embedded Firmware",
    ],
  },
];
