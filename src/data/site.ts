/* ===========================================================================
 * SINGLE SOURCE OF TRUTH FOR PERSONAL INFORMATION
 *
 * Everything the page says about Joel lives here. Projects live separately in
 * src/content/projects/.
 * ======================================================================== */

export interface Link {
  readonly id: 'email' | 'github' | 'linkedin' | 'orcid' | 'scholar' | 'telegram';
  readonly label: string;
  readonly href: string;
}

export interface Role {
  readonly org: string;
  readonly title: string;
  readonly period: string;
  readonly summary: string;
}

export interface Study {
  readonly degree: string;
  readonly org: string;
  readonly period: string;
}

export interface Publication {
  readonly id: string;
  readonly title: string;
  readonly authors: string;
  readonly citation: string;
  readonly status: 'Published' | 'Accepted and presented' | 'Manuscript under review';
  readonly pdf: string;
  readonly doi?: string;
  readonly summary: string;
}

export interface SkillGroup {
  readonly name: string;
  readonly items: readonly string[];
}

/* --------------------------------------------------------------- identity */

export const person = {
  fullName: 'Joel Chidike Okore',
  /** The name used in visible copy, titles and social metadata. */
  displayName: 'Joel Okore',
  title: 'Security Engineer & Researcher',
  email: 'okorejoel2017@gmail.com',
  metaDescription:
    'Joel Okore researches machine learning for cybersecurity, explainable intrusion detection, and statistical methods for graphs.',
} as const;

export const cv = {
  pdf: '/documents/joel-okore-cv.pdf',
  updated: '2026-11',
  updatedLabel: 'November 2026',
} as const;

export const about: readonly string[] = [
  'I am an MSc student in Advanced Combinatorics at the Moscow Institute of Physics and Technology (MIPT) and a teaching assistant at Innopolis University, where I completed an MSc in Security and Network Engineering.',
  'My research focuses on explainable machine learning for network intrusion detection, automated incident response, and statistical methods for graph learning.',
];

/* ------------------------------------------------------------------ links */

export const links: readonly Link[] = [
  {
    id: 'scholar',
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=t1JDwE8AAAAJ&hl=en',
  },
  { id: 'orcid', label: 'ORCID', href: 'https://orcid.org/0009-0003-9896-6902' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/Joellots' },
  { id: 'email', label: 'Email', href: `mailto:${person.email}` },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/joel-okore/' },
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/JoelOkore' },
];

/* -------------------------------------------------------------- interests */

/*
 * Verbatim from the RESEARCH INTERESTS section of _CV-OKORE.pdf, with
 * "Explainable AI" written out in full.
 */
export const interests: readonly string[] = [
  'Machine Learning',
  'Cybersecurity',
  'Graph Representation Learning',
  'Temporal and Random Graphs',
  'Network Anomaly Detection',
  'Explainable Artificial Intelligence (XAI)',
  'Distributed Systems',
];

/* ------------------------------------------------------------- experience */

export const experience: readonly Role[] = [
  {
    org: 'Innopolis University',
    title: 'Teaching Assistant',
    period: 'Jan 2026 – Present',
    summary:
      'Lead practical and laboratory sessions in cybersecurity, network engineering, and digital forensics.',
  },
  {
    org: 'Afrimoll',
    title: 'Application Security and DevSecOps Contributor',
    period: 'Mar – Jun 2026',
    summary:
      'Integrated application and container security checks into the deployment pipeline and reviewed findings for remediation.',
  },
  {
    org: 'Innopolis University',
    title: 'DevOps Engineer Intern',
    period: 'May – Sep 2025',
    summary:
      'Developed GitOps workflows for Kubernetes with Argo CD and Kustomize and added monitoring with Prometheus and Grafana.',
  },
  {
    org: 'CFSS Cyber Forensic Security Solutions',
    title: 'Penetration Tester Intern',
    period: 'Mar – May 2024',
    summary: 'Assessed web and API security and documented findings and remediation guidance.',
  },
  {
    org: 'Laboratory of the Faculty of Control and Automation, KNRTU',
    title: 'Machine Learning Research Intern',
    period: 'Jan – Apr 2024',
    summary:
      'Anomaly detection models on the KDD Cup ’99 dataset, benchmarked against Zeek, Snort and Suricata.',
  },
];

/* ----------------------------------------------------------- publications */

export const publications: readonly Publication[] = [
  {
    id: 'explainable-ml-encrypted-traffic',
    title:
      'Explainable Machine Learning for Effective Malware Detection in Encrypted Network Traffic',
    authors: 'J. C. Okore, I. Womoakor, and I. V. Kotenko',
    citation: 'IEEE USBEREIT, 2026',
    status: 'Published',
    pdf: '/documents/papers/explainable-ml-encrypted-traffic.pdf',
    doi: 'https://doi.org/10.1109/USBEREIT70063.2026.11580625',
    summary:
      'This paper compares feature selection and explainability methods for detecting malicious activity from encrypted traffic metadata. A nine-feature subset preserved detection performance on the benchmark and improved the consistency of explanations.',
  },
  {
    id: 'automated-memory-forensics',
    title: 'Automated Memory Forensics for Malware Detection and Incident Response',
    authors: 'J. C. Okore, A. Petrovski, and I. V. Kotenko',
    citation: 'IEEE SIBIRCON, 2026',
    status: 'Accepted and presented',
    pdf: '/documents/papers/automated-memory-forensics.pdf',
    summary:
      'An event-driven workflow connects endpoint alerts, memory acquisition, forensic analysis and incident response. The paper evaluates how the stages work together in an isolated case study and examines whether the classifier transfers across hosts.',
  },
  {
    id: 'trust-aware-detection-response',
    title: 'Trust-Aware Detection and Response Framework for Encrypted Malicious Network Traffic',
    authors: 'J. C. Okore, I. Womoakor, A. Petrovski, and I. V. Kotenko',
    citation: '2026',
    status: 'Manuscript under review',
    pdf: '/documents/papers/trust-aware-detection-response.pdf',
    summary:
      'The framework detects malicious encrypted traffic from network flow metadata and maps model explanations to MITRE ATT&CK techniques. It uses corroborating threat intelligence to guide which containment actions run automatically and which require analyst approval. The detector achieved a macro-F1 of 0.972 on a flow-level split and 0.790 when tested on held-out traffic captures.',
  },
];

/* ----------------------------------------------------------------- skills */

export const skills: readonly SkillGroup[] = [
  {
    name: 'Programming',
    items: ['Python', 'Bash', 'C/C++', 'JavaScript', 'SQL'],
  },
  {
    name: 'Machine Learning and XAI',
    items: ['PyTorch', 'Scikit-learn', 'PyTorch Geometric', 'EBMs', 'SHAP', 'LIME'],
  },
  {
    name: 'Statistical Methods',
    items: ['Bayesian inference', 'Gibbs sampling', 'Monte Carlo simulation', 'bootstrapping'],
  },
  {
    name: 'Data and Graph Analysis',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'NetworkX', 'Gensim'],
  },
  {
    name: 'Security and Forensics',
    items: [
      'NFStream',
      'Volatility',
      'Wazuh',
      'TheHive',
      'Cortex',
      'MISP',
      'Wireshark',
      'Zeek',
      'Snort',
      'Suricata',
      'Burp Suite',
      'OWASP ZAP',
      'ELK Stack',
    ],
  },
  {
    name: 'Systems and MLOps',
    items: [
      'Linux',
      'Git',
      'Docker',
      'Kubernetes',
      'Kafka',
      'ZenML',
      'MLflow',
      'Jenkins',
      'ArgoCD',
      'AWS',
      'GCP',
    ],
  },
];

/* -------------------------------------------------------------- education */

export const education: readonly Study[] = [
  {
    degree: 'MSc, Advanced Combinatorics',
    org: 'Moscow Institute of Physics and Technology',
    period: '2025 – 2027 (expected)',
  },
  {
    degree: 'MSc, Security and Network Engineering',
    org: 'Innopolis University',
    period: '2024 – 2026',
  },
  {
    degree: 'BSc, Computer Science and Engineering',
    org: 'Kazan National Research Technological University',
    period: '2020 – 2024',
  },
];

/* ------------------------------------------------------------ navigation */

export const navigation = [
  { path: '/#about', label: 'About' },
  { path: '/#projects', label: 'Projects' },
  { path: '/papers/', label: 'Papers' },
  { path: '/cv/', label: 'CV' },
  { path: '/#contact', label: 'Contact' },
] as const;
