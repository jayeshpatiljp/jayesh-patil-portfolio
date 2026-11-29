export type SystemLayerId =
  | 'cloud-architecture'
  | 'devops-automation'
  | 'security-compliance'
  | 'data-platforms'
  | 'technical-leadership';

export type ExperienceLayerId = 'alight' | 'wipro' | 'kakade';

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface CoreCapability {
  id: SystemLayerId;
  title: string;
  nodeLabel: string;
  description: string;
  evidence: string;
  technologies: string[];
  level: 1 | 2 | 3 | 4 | 5;
}

export interface SkillGroup {
  category: string;
  items: string[];
  level: 1 | 2 | 3 | 4 | 5;
}

export interface ExperienceItem {
  id: ExperienceLayerId;
  company: string;
  location: string;
  role: string;
  period: string;
  layerLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CredentialItem {
  id: string;
  kind: 'Certification' | 'Education';
  title: string;
  institution: string;
  period?: string;
  detail: string;
}

export const profile = {
  name: 'Jayesh Patil',
  title: 'Senior Cloud Engineer',
  subtitles: ['Senior Cloud Engineer', 'Cloud Platform Engineer', 'AWS', 'DevOps'],
  location: 'Pune, India',
  email: 'jayeshpatiljp@hotmail.com',
  phone: '+91 7083711171',
  phoneHref: 'tel:+917083711171',
  resumeUrl: '/resume.pdf',
  headline: 'Designing secure, scalable cloud systems that perform.',
  intro:
    'Senior Cloud Engineer and Technical Lead with 5+ years of experience in AWS cloud infrastructure, DevOps CI/CD automation, enterprise data platforms, security compliance, and offshore technical leadership.',
  summary:
    'Senior Cloud Engineer and Technical Lead with 5+ years of experience in cloud environments, cloud infrastructure, DevOps automation, platform support, cloud migration, CI/CD, and enterprise data platforms. Experienced in AWS, cloud infrastructure optimization, DevOps, Amazon Redshift, Cloudera, Hadoop administration, security compliance, and scalable cloud solutions. Proven experience leading offshore technical support, collaborating with cross-functional teams, troubleshooting complex technical issues, and delivering cost-efficient and reliable cloud solutions. AWS Certified Solutions Architect – Associate with strong experience in cloud platform operations and technical leadership.',
} as const;

export const impactMetrics: ImpactMetric[] = [
  {
    id: 'cost-reduction',
    value: '30%',
    label: 'annual cost reduction',
    context: 'Led cloud migration initiatives and infrastructure optimization at Alight Solutions India.',
  },
  {
    id: 'performance-improvement',
    value: '50%',
    label: 'performance improvement',
    context: 'Optimized cloud infrastructure and operational workloads for measurable throughput gains.',
  },
  {
    id: 'uptime-reliability',
    value: '99.9%',
    label: 'uptime and reliability',
    context: 'Enhanced security protocols and supported resilient enterprise production environments.',
  },
  {
    id: 'concurrent-users',
    value: '100K+',
    label: 'concurrent users supported',
    context: 'Developed scalable cloud-native solutions engineered for sustained enterprise concurrency.',
  },
];

export const coreCapabilities: CoreCapability[] = [
  {
    id: 'cloud-architecture',
    title: 'Cloud Architecture',
    nodeLabel: 'Cloud Architecture',
    description:
      'Designs resilient AWS and cloud-native platform architectures, cloud migrations, and high-concurrency infrastructure built for 99.9% reliability.',
    evidence: 'AWS Certified Solutions Architect – Associate; 30% annual cost reduction via cloud migration.',
    technologies: ['AWS', 'Cloud Platform Engineering', 'Cloud Migration', 'Scalable Solutions'],
    level: 5,
  },
  {
    id: 'devops-automation',
    title: 'DevOps Automation',
    nodeLabel: 'DevOps Automation',
    description:
      'Streamlines delivery with AWS DevOps, CI/CD pipelines, deployment automation, and continuous infrastructure optimization.',
    evidence: '50% system performance improvement through structured cloud and deployment optimization.',
    technologies: ['AWS DevOps', 'CI/CD', 'Deployment Automation', 'Infrastructure Optimization'],
    level: 5,
  },
  {
    id: 'security-compliance',
    title: 'Security Compliance',
    nodeLabel: 'Security Compliance',
    description:
      'Strengthens security protocols, platform governance, and system administration across regulated enterprise cloud operations.',
    evidence: 'Enhanced security posture supporting 99.9% uptime across production cloud environments.',
    technologies: ['Security Compliance', 'Platform Support', 'System Administration', 'Troubleshooting'],
    level: 4,
  },
  {
    id: 'technical-leadership',
    title: 'Collaborative Leadership',
    nodeLabel: 'Technical Leadership',
    description:
      'Leads offshore technical support teams, guides team-level architectural decisions, and aligns cross-functional delivery.',
    evidence: 'Senior Cloud Engineer / Technical Lead driving offshore operations and strategic analytics.',
    technologies: ['Technical Leadership', 'Cross-Functional Collaboration', 'Knowledge Sharing'],
    level: 5,
  },
  {
    id: 'data-platforms',
    title: 'CDP Administration',
    nodeLabel: 'Data Platforms',
    description:
      'Administers enterprise big data ecosystems including Cloudera, Hadoop clusters, and Amazon Redshift data platforms.',
    evidence: '3+ years administering enterprise Hadoop clusters plus Redshift & Agentic AI support.',
    technologies: ['Cloudera', 'Amazon Redshift', 'Hadoop', 'Big Data Administration', 'Agentic AI'],
    level: 5,
  },
];

export const technicalSkillGroups: SkillGroup[] = [
  {
    category: 'Cloud & Infrastructure',
    items: [
      'AWS',
      'Cloud Architecture',
      'Cloud Platform Engineering',
      'Cloud Infrastructure',
      'Cloud Migration',
      'Cloud-Native Technologies',
    ],
    level: 5,
  },
  {
    category: 'DevOps',
    items: [
      'AWS DevOps',
      'CI/CD',
      'DevOps Automation',
      'Deployment Automation',
      'Infrastructure Optimization',
    ],
    level: 5,
  },
  {
    category: 'Data Platforms',
    items: ['Amazon Redshift', 'Cloudera', 'Hadoop', 'Big Data Administration'],
    level: 5,
  },
  {
    category: 'Engineering & Operations',
    items: [
      'Platform Support',
      'Technical Troubleshooting',
      'Security Compliance',
      'System Administration',
      'Scalable Solutions',
    ],
    level: 4,
  },
  {
    category: 'Leadership & AI',
    items: [
      'Technical Leadership',
      'Team Collaboration',
      'Cross-Functional Collaboration',
      'Knowledge Sharing',
      'Agentic AI Solutions Development',
      'Data Analytics',
      'ERP Systems',
    ],
    level: 5,
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'alight',
    company: 'Alight Solutions India',
    location: 'Pune',
    role: 'Senior Cloud Engineer / Technical Lead',
    period: 'Sep 2025 – Present',
    layerLabel: 'Layer 03 · Cloud Architecture & Leadership',
    summary:
      'Leading offshore technical support, cloud migrations, AWS DevOps CI/CD, enterprise data platforms, and Agentic AI solutions.',
    highlights: [
      'Lead offshore technical support activities and provide technical leadership across cloud and platform environments.',
      'Support cloud platform operations and contribute to the evaluation and implementation of cloud technologies.',
      'Work with AWS, DevOps CI/CD, Amazon Redshift, Cloudera administration, and platform support.',
      'Develop and support Agentic AI solutions within enterprise technology environments.',
      'Led cloud migration initiatives that contributed to 30% annual cost reduction.',
      'Optimized cloud infrastructure, improving system performance by 50%.',
      'Enhanced security protocols and supported environments achieving 99.9% uptime and reliability.',
      'Developed scalable solutions capable of supporting 100K+ concurrent users.',
      'Collaborate with cross-functional teams to resolve technical issues and improve project outcomes.',
      'Provide technical guidance and contribute to team-level technical decisions and problem resolution.',
      'Utilize data analytics to generate insights supporting strategic decision-making.',
    ],
    stack: ['AWS', 'DevOps CI/CD', 'Amazon Redshift', 'Cloudera', 'Agentic AI', 'Security Compliance'],
  },
  {
    id: 'wipro',
    company: 'Wipro',
    location: 'Mumbai',
    role: 'Senior Engineer',
    period: 'Jun 2022 – Aug 2025',
    layerLabel: 'Layer 02 · Enterprise Data & AWS DevOps',
    summary:
      'Big Data Administrator in cloud environments, maintaining enterprise Hadoop clusters while supporting AWS DevOps projects.',
    highlights: [
      'Worked as a Big Data Administrator in cloud environments, supporting enterprise-scale data platforms.',
      'Administered and maintained Hadoop clusters and Hadoop ecosystem components.',
      'Performed troubleshooting and debugging of Hadoop ecosystem issues.',
      'Supported AWS DevOps projects and cloud-based technology initiatives.',
      'Contributed to deployment of cost-efficient cloud solutions.',
      'Supported cloud platform administration, maintenance, troubleshooting, and issue resolution.',
      'Collaborated with technical teams to resolve infrastructure and application-related problems.',
    ],
    stack: ['Hadoop', 'Big Data Administration', 'AWS DevOps', 'Cloud Platform Support', 'Debugging'],
  },
  {
    id: 'kakade',
    company: 'Kakade Laser',
    location: 'Pune',
    role: 'R&D Executive',
    period: 'Jan 2021 – Mar 2022',
    layerLabel: 'Layer 01 · Infrastructure & R&D Foundation',
    summary:
      'Supported foundational IT infrastructure, data management, ERP systems, and server environments across R&D operations.',
    highlights: [
      'Supported IT infrastructure, data management, ERP systems, and server environments.',
      'Collaborated with engineering and operations teams on technical and design activities.',
      'Supported infrastructure and data-related activities as part of the R&D function.',
    ],
    stack: ['IT Infrastructure', 'Data Management', 'ERP Systems', 'Server Environments'],
  },
];

export const credentials: CredentialItem[] = [
  {
    id: 'aws-saa',
    kind: 'Certification',
    title: 'AWS Certified Solutions Architect – Associate',
    institution: 'Amazon Web Services',
    detail: 'Validated expertise in designing secure, resilient, cost-optimized, and high-performing AWS architectures.',
  },
  {
    id: 'be-sppu',
    kind: 'Education',
    title: 'Bachelor of Engineering',
    institution: 'Savitribai Phule Pune University, Pune',
    period: '2016 – 2019',
    detail: 'Undergraduate engineering foundation supporting systems architecture, analytical problem solving, and platform delivery.',
  },
  {
    id: 'diploma-mech',
    kind: 'Education',
    title: 'Diploma in Mechanical Engineering',
    institution: 'Dr. D. Y. Patil Polytechnic, Kolhapur',
    period: '2014 – 2016',
    detail: 'Technical engineering fundamentals and disciplined systems design methodology.',
  },
];

export const navSections = [
  { id: 'hero', label: 'Overview' },
  { id: 'impact', label: 'Impact' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
] as const;
