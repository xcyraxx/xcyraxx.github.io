export const site = {
  name: "XCYRAXX",
  // Canonical base for metadata & sitemap. Change this to the live domain
  // when the site is deployed.
  url: "https://xcyraxx.dev",
  handle: "xcyraxx",
  fullName: "Adil Jaffer Mohamed",
  role: "Offensive Security · Application Security",
  tagline: "Web, API, and Android security testing, backed by custom tooling.",
  summary:
    "B.Tech Cyber Security student graduating in 2027, focused on manual web, API, and Android penetration testing and security tooling. Open to entry-level AppSec, pentesting, and pre-graduation internship roles.",
  email: "adil05jafar@gmail.com",
  phone: "+91 73068 30924",
  location: "Thiruvananthapuram, India",
  education: {
    degree: "B.Tech, Computer Science and Engineering (Cyber Security)",
    school: "Rajadhani Institute of Engineering and Technology",
    place: "Thiruvananthapuram, India",
    period: "2023–2027",
  },
  links: {
    github: "https://github.com/xcyraxx",
    githubLabel: "GitHub",
    linkedin: "https://www.linkedin.com/in/xcyraxx",
    linkedinLabel: "LinkedIn",
    email: "mailto:adil05jafar@gmail.com",
    emailLabel: "Email",
    phone: "tel:+917306830924",
    phoneLabel: "Phone",
    resume: "/Adil_Jaffer_Mohamed_Resume.pdf",
    resumeLabel: "Resume (PDF)",
  },
  description:
    "Portfolio and technical writing of Adil Jaffer Mohamed. Web, API, and Android application security, offensive tooling, and CTF writeups.",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Experience", href: "/experience" },
  { label: "CTFs", href: "/ctfs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
