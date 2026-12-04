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

export const experience: readonly { title: string; roles: readonly Role[] }[] = [
  {
    title: 'Research and teaching',
    roles: [
      {
        org: 'Innopolis University',
        title: 'Teaching Assistant',
        period: 'Jan 2026 – Present',
        summary:
          'Lead cybersecurity, networking, and digital forensics labs for undergraduate and master’s students. Develop course materials and reproducible lab environments.',
      },
      {
        org: 'Laboratory of Combinatorial and Geometric Structures, MIPT',
        title: 'MSc Thesis Research',
        period: 'Sep 2025 – Present',
        summary:
          'Evaluate how well Bayesian models recover network structure when fitted with more communities than are present.',
      },
      {
        org: 'Laboratory of Information Security, Innopolis University',
        title: 'Cybersecurity Research',
        period: 'Jan – Oct 2026',
        summary:
          'Developed explainable machine learning for encrypted traffic detection and evaluated an automated memory forensics workflow for incident response.',
      },
      {
        org: 'Laboratory of the Faculty of Control and Automation, KNRTU',
        title: 'Machine Learning Research Intern',
        period: 'Jan – Apr 2024',
        summary:
          'Developed and evaluated models for binary and multiclass network intrusion detection on the KDD Cup ’99 dataset.',
      },
    ],
  },
  {
    title: 'Professional experience',
    roles: [
      {
        org: 'Afrimoll',
        title: 'Application Security and DevSecOps Contributor',
        period: 'Mar – Jun 2026',
        summary:
          'Built a Jenkins deployment pipeline with static analysis, secret detection, and dependency and container scanning. Reviewed findings and recommended fixes.',
      },
      {
        org: 'Virtually Testing Foundation',
        title: 'Cybersecurity Associate',
        period: 'Nov – Dec 2025',
        summary:
          'Analyzed incident response and infrastructure resilience scenarios, focusing on network defense, access control, and vulnerability mitigation.',
      },
      {
        org: 'Innopolis University',
        title: 'DevOps Engineer Intern',
        period: 'May – Sep 2025',
        summary:
          'Developed GitOps workflows with Argo CD and Kustomize, automated Jenkins agent scaling on Kubernetes, and added Prometheus and Grafana monitoring.',
      },
      {
        org: 'CFSS Cyber Forensic Security Solutions',
        title: 'Penetration Tester Intern',
        period: 'Mar – May 2024',
        summary:
          'Assessed web applications and APIs, documented security findings, and recommended fixes.',
      },
    ],
  },
];

/* ----------------------------------------------------------- publications */

export const publications: readonly Publication[] = [
  {
    id: 'explainable-ml-encrypted-traffic',
    title:
      'Explainable Machine Learning for Effective Malware Detection in Encrypted Network Traffic',
    authors: 'Joel C. Okore, Isaac Womoakor, Igor V. Kotenko',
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
    authors: 'Joel C. Okore, Andrei Petrovski, Igor V. Kotenko',
    citation: 'IEEE SIBIRCON, 2026',
    status: 'Accepted and presented',
    pdf: '/documents/papers/automated-memory-forensics.pdf',
    summary:
      'An event-driven workflow connects endpoint alerts, memory acquisition, forensic analysis and incident response. The paper evaluates how the stages work together in an isolated case study and examines whether the classifier transfers across hosts.',
  },
  {
    id: 'trust-aware-detection-response',
    title: 'Trust-Aware Detection and Response Framework for Encrypted Malicious Network Traffic',
    authors: 'Joel Chidike Okore, Isaac Womoakor, Andrei Petrovski, Igor Kotenko',
    citation: '2026',
    status: 'Manuscript under review',
    pdf: '/documents/papers/trust-aware-detection-response.pdf',
    summary:
      'The framework detects malicious encrypted traffic from network flow metadata and maps model explanations to MITRE ATT&CK techniques. It uses corroborating threat intelligence to guide which containment actions run automatically and which require analyst approval. The detector achieved a macro-F1 of 0.972 on a flow-level split and 0.790 when tested on held-out traffic captures.',
  },
];

/* ----------------------------------------------------------------- skills */

/*
 * Grouped as in the SKILLS section of the CV. "Research Areas & Methods" is
 * deliberately not repeated here — those already appear under interests.
 */
export const skills: readonly SkillGroup[] = [
  {
    name: 'Programming languages',
    items: ['Python', 'Bash', 'C / C++', 'JavaScript', 'SQL'],
  },
  {
    name: 'Machine learning & data science',
    items: ['PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'SHAP', 'LIME'],
  },
  {
    name: 'Cybersecurity & systems',
    items: [
      'Network security',
      'Malware analysis',
      'Intrusion detection',
      'Reverse engineering',
      'Distributed systems',
      'Linux systems programming',
    ],
  },
  {
    name: 'Infrastructure & observability',
    items: ['Docker', 'Kubernetes', 'Kafka', 'Git', 'CI/CD', 'Prometheus', 'Grafana', 'ELK Stack'],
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
