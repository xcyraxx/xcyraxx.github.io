export type Project = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  contribution: string;
  github?: string;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "airsentinel",
    title: "AirSentinel",
    category: "Wireless Security",
    tagline:
      "Passive Wi-Fi Evil Twin detection using unsupervised anomaly modeling on 802.11 traffic.",
    description:
      "Detects rogue access points by modeling normal network behavior instead of matching known signatures, then confirms candidates through sequential zero-trust validation on a Raspberry Pi.",
    problem:
      "Signature-based Evil Twin detectors only flag access points they have seen before, and supervised ML models trained on labeled datasets degrade under dense RF interference or unseen environments.",
    approach:
      "AirSentinel passively captures 802.11 beacon and probe response frames over 30s, 120s, and 300s sliding windows. An Isolation Forest trained solely on legitimate AP behavior scores an 18-dimensional behavioral vector, and a stateful Zero-Trust engine requires k = 2 consecutive anomalous windows or SSID–BSSID shadowing mismatch before escalating.",
    highlights: [
      "45 passive physical, data-link, and network-logic features (18 feeding Isolation Forest)",
      "98.49% accuracy, 0.996 AUC, 0.99 recall, and 0.97 precision across 30,368 windows",
      "Stateful Zero-Trust confirmation (k = 2) and SSID–BSSID shadowing checks suppress RF noise",
      "13.55 ms average inference latency (73.78 inf/sec, 140 MB RSS) on a Raspberry Pi 5",
    ],
    stack: ["Python", "Isolation Forest", "802.11", "Raspberry Pi"],
    metrics: [
      { label: "Accuracy", value: "98.49%" },
      { label: "AUC", value: "0.996" },
      { label: "Recall", value: "0.99" },
      { label: "Latency", value: "13.55 ms" },
    ],
    contribution:
      "Co-authored the research paper and detection pipeline, built the behavioral feature workflow, and benchmarked Raspberry Pi 5 deployment.",
    github: "https://github.com/xcyraxx/AirSentinel",
    year: "2026",
  },
  {
    slug: "vectraforge",
    title: "VectraForge",
    category: "AppSec Tooling",
    tagline:
      "Burp Suite extension streaming live HTTP traffic to a local Llama-3-8B model for vulnerability analysis.",
    description:
      "Intercepts engagement HTTP requests via Jython and streams them to a FastAPI backend running Llama-3-8B locally, flagging IDOR and business logic patterns without sending client traffic off-device.",
    problem:
      "Manual application engagements generate hundreds of similar requests where object references and state transitions drift subtly across endpoints. Cloud LLM tools cannot receive sensitive client traffic.",
    approach:
      "A Jython extension hooks Burp Suite's live HTTP proxy stream and forwards normalized request context to a local FastAPI service hosting Llama-3-8B. Keeping inference on-device preserves engagement confidentiality while triaging IDOR and business logic candidates.",
    highlights: [
      "Jython Burp Suite extension capturing live HTTP requests during testing",
      "Local FastAPI inference backend running quantized Llama-3-8B",
      "Flags contextual IDOR and workflow-logic patterns across requests",
      "Zero external network calls, keeping client traffic strictly on-device",
    ],
    stack: ["Burp Suite", "Jython", "FastAPI", "Llama-3-8B", "Python"],
    metrics: [
      { label: "Proxy", value: "Burp Suite" },
      { label: "Model", value: "Llama-3-8B" },
      { label: "Backend", value: "FastAPI" },
      { label: "Inference", value: "Local" },
    ],
    contribution:
      "Built the Jython Burp extension, the FastAPI streaming service, and the prompt-formatting pipeline connecting live traffic to local inference.",
    github: "https://github.com/xcyraxx/VectraForge",
    year: "2026",
  },
  {
    slug: "qurion",
    title: "Qurion",
    category: "Protocol Security",
    tagline:
      "Post-quantum application-layer protection for LTE Diameter S6a authentication vectors.",
    description:
      "Protects subscriber authentication vectors across roaming Diameter S6a links using ML-KEM-768, ML-DSA-65, and AES-256-GCM inside a containerized Open5GS and srsRAN LTE testbed.",
    problem:
      "In LTE roaming, the MME and HSS exchange sensitive subscriber authentication vectors over Diameter S6a. Hop-by-hop transport security like TLS or IPsec still leaves payloads readable to intermediate Diameter agents and vulnerable to future quantum key compromise.",
    approach:
      "Qurion wraps Diameter S6a authentication payloads in an application-layer ProtectedAVP envelope using ML-KEM-768 for key encapsulation, ML-DSA-65 for operator signatures, HKDF-SHA-256 for key derivation, and AES-256-GCM for AEAD encryption, validated inside a Dockerized Open5GS and srsRAN stack with downgrade detection.",
    highlights: [
      "Post-quantum key encapsulation (ML-KEM-768) and signatures (ML-DSA-65) via liboqs",
      "AES-256-GCM + HKDF-SHA-256 ProtectedAVP envelopes bound to SHA-256 transcripts",
      "Capability negotiation, TrustStore certificate validation, and downgrade detection",
      "Containerized Open5GS EPC, freeDiameter, and srsRAN testbed with automated pytest suites",
    ],
    stack: ["Python", "ML-KEM-768", "ML-DSA-65", "Open5GS", "Docker"],
    metrics: [
      { label: "KEM", value: "ML-KEM-768" },
      { label: "Signatures", value: "ML-DSA-65" },
      { label: "Cipher", value: "AES-256-GCM" },
      { label: "Interface", value: "Diameter S6a" },
    ],
    contribution:
      "Team project co-built across LTE/EPC testbed setup, post-quantum Diameter protection design, and security evaluation.",
    github: "https://github.com/Nx7n/Qurion",
    year: "2026",
  },
  {
    slug: "picoducky",
    title: "PicoDucky",
    category: "Hardware / USB HID",
    tagline:
      "Raspberry Pi Pico USB HID payload platform with an on-device OLED selector.",
    description:
      "Delivers keystroke-injection payloads over the trusted USB HID channel, bypassing controls scoped only to removable storage, with embedded C firmware for field payload switching without reflashing.",
    problem:
      "Endpoint policies often restrict USB mass storage through GPO or device control while leaving Human Interface Device (HID) keyboards unrestricted. Standard microcontroller boards also force operators to connect to a laptop whenever switching scripts.",
    approach:
      "PicoDucky enumerates as a standard USB keyboard on a Raspberry Pi Pico and injects DuckyScript sequences over HID. Custom embedded C firmware drives an on-device OLED menu so operators pick payloads directly on the board before insertion.",
    highlights: [
      "Embedded C firmware written for the Raspberry Pi Pico RP2040",
      "Keystroke injection over the trusted USB HID channel",
      "On-device OLED menu for switching DuckyScript payloads in the field",
      "Validated payload execution on Windows 11 (AutoPlay disabled) over the trusted HID channel",
    ],
    stack: ["Raspberry Pi Pico", "Embedded C", "USB HID", "OLED"],
    metrics: [
      { label: "Target", value: "Windows 11" },
      { label: "Channel", value: "USB HID" },
      { label: "Firmware", value: "Embedded C" },
      { label: "Interface", value: "OLED Menu" },
    ],
    contribution:
      "Wrote the embedded C firmware, built the OLED payload-selection menu, and validated execution behavior against default Windows 11 host controls.",
    github: "https://github.com/xcyraxx/picoBoard",
    year: "2026",
  },
  {
    slug: "droidsieve",
    title: "DroidSieve",
    category: "Android Security",
    tagline:
      "Offline Android APK attack surface analyzer and evidence-driven Frida hook generator.",
    description:
      "Performs offline static analysis across Android manifests, IPC surfaces, DEX bytecode, and network security configs via Androguard, then emits a tailored Frida hooks.js containing only instrumentation backed by verified invocation evidence.",
    problem:
      "Standard APK scanners dump noisy checklists and generic Frida bypass scripts regardless of what the app actually invokes. Separating bundled SDK classes from real call sites is tedious during manual Android security assessments.",
    approach:
      "DroidSieve validates archive integrity against ZipSlip, parses binary AXML manifests and network_security_config.xml, and walks DEX method cross-references (get_xref_from) in Androguard to distinguish library_present indicators from invocation_evidence. Verified targets—OkHttp CertificatePinner, Conscrypt TrustManagerImpl, and WebView.addJavascriptInterface—drive template selection into an observation-only hooks.js alongside JSON and Markdown reports.",
    highlights: [
      "Offline manifest, IPC, deep-link, and network_security_config.xml audit without an emulator or device",
      "DEX xref verification separating library_present from invocation_evidence across TLS pinning, root checks, and WebView sinks",
      "Evidence-driven Frida hooks.js generation (Frida 16.x/17.x) defaulting to observation-only with argument redaction",
      "Masked secret, endpoint, and cloud resource extraction with rich terminal, report.json, and report.md outputs",
    ],
    stack: ["Python", "Androguard", "Frida", "Pydantic", "Typer"],
    metrics: [
      { label: "Analysis", value: "Offline" },
      { label: "Engine", value: "Androguard" },
      { label: "Hooks", value: "Frida 16/17" },
      { label: "Tests", value: "13 Passing" },
    ],
    contribution:
      "Designed and built the static analysis pipeline, DEX cross-reference scanner, evidence-driven Frida template generator, CLI, and synthetic APK test suite.",
    year: "2026",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
