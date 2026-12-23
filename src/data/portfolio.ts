export type BufferId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'interests'
  | 'contact';

export interface BufferMeta {
  id: BufferId;
  index: number;
  filename: string;
  label: string;
}

export type ProjectCategory = 'All' | 'Full Stack & Backend' | 'AI / ML';

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  period: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  product: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface InterestItem {
  topic: string;
  tag: string;
  note: string;
}

export const BUFFERS: BufferMeta[] = [
  { id: 'about', index: 1, filename: 'about.md', label: 'About' },
  { id: 'experience', index: 2, filename: 'experience.md', label: 'Experience' },
  { id: 'projects', index: 3, filename: 'projects.md', label: 'Projects' },
  { id: 'skills', index: 4, filename: 'skills.md', label: 'Skills' },
  { id: 'interests', index: 5, filename: 'interests.md', label: 'Interests' },
  { id: 'contact', index: 6, filename: 'contact.md', label: 'Contact' },
];

export const PROFILE = {
  name: 'Eng Vireak Sathya',
  handle: 'mek-sans',
  title: 'Full Stack Developer · Backend & AI Engineering Intern',
  location: 'Phnom Penh / Ta Khmau, Cambodia',
  availability: 'Open to Internships (Remote, Abroad & Cambodia)',
  bio: 'Year 4 Computer Science (Software Engineering) student at CADT with Full Stack internship experience at Codingate and applied AI/Quantum ML research. Focused on building clean, maintainable backend systems, real-time web applications, and practical ML solutions.',
  email: 'eng.vireaksathya@gmail.com',
  githubUrl: 'https://github.com/mek-sans',
  avatarUrl: '/profile.jpg',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Codingate',
    product: 'GateKhmer.AI',
    period: 'May 2026 – Sept 2026',
    highlights: [
      'Rebuilt GateHR, an Odoo-inspired human resources management platform, streamlining core HR workflows and relational data management.',
      'Debugged and enhanced GateConnect, a Telegram-style real-time messaging experience, resolving functional issues and improving reliability.',
    ],
    stack: ['Node.js', 'Express.js', 'Sequelize', 'RESTful APIs', 'Full Stack'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'khmer-vqc',
    title: 'Khmer Voice Command Recognition',
    role: 'Quantum ML Developer',
    period: 'Oct 2026 – Dec 2026',
    category: 'AI / ML',
    featured: true,
    summary:
      '4-class Variational Quantum Classifier (VQC) for Khmer voice commands (72.00% test accuracy, 0.7035 macro F1-score).',
    highlights: [
      'Benchmarked LDA-3 and PCA-3/4/6/8 quantum feature circuits, achieving 72.00% test accuracy and 0.7035 macro F1-score.',
      'Simulated NISQ gate/readout noise with Qiskit Aer and applied readout error mitigation, maintaining 70.00% accuracy under noise.',
    ],
    stack: ['Python', 'Qiskit', 'Qiskit Aer', 'VQC'],
    githubUrl: 'https://github.com/sokundeny/Khmer-Voice-Command-Recognition',
    liveUrl: 'https://krs.muymethy.tech/',
  },
  {
    id: 'derleng',
    title: 'Derleng Web Application Platform',
    role: 'Backend Developer',
    period: 'Jan 2026 – Mar 2026',
    category: 'Full Stack & Backend',
    featured: true,
    summary:
      'E-commerce and order management platform with Socket.io real-time admin alerts and automated PDF invoice delivery.',
    highlights: [
      'Designed NoSQL data models for products and user orders in MongoDB with pagination, sorting, and clean RESTful endpoints.',
      'Built a real-time notification engine with Socket.io for instant admin alerts on new orders.',
      'Implemented a Node.js utility to generate PDF invoices and dispatch them automatically via email.',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Socket.io'],
    githubUrl: 'https://github.com/Undertale-12357/DerLeng-Web-application-platform',
  },
  {
    id: 'telegram-fraud-bot',
    title: 'Telegram Bot Fraud Detection',
    role: 'Developer',
    period: '2026',
    category: 'AI / ML',
    featured: true,
    summary:
      'Telegram bot for automated fraud detection and suspicious message screening.',
    highlights: [],
    stack: ['Python', 'Telegram Bot', 'Fraud Detection'],
    githubUrl: 'https://github.com/mek-sans/telegram-bot-fraud-detection',
  },
  {
    id: 'ir-codefinder',
    title: 'IR CodeFinder Search Engine',
    role: 'Developer',
    period: '2026',
    category: 'Full Stack & Backend',
    summary:
      'Information retrieval search engine for indexing and querying code repositories.',
    highlights: [],
    stack: ['Information Retrieval', 'Search Engine', 'Indexing'],
    githubUrl: 'https://github.com/Kengpu/IR_CodeFinder_SearchEngine',
  },
];

export const SKILL_GROUPS = [
  {
    label: 'Languages',
    items: ['JavaScript', 'Python', 'SQL', 'Dart'],
  },
  {
    label: 'Backend & Real-Time',
    items: ['Node.js', 'Express.js', 'Sequelize', 'Socket.io', 'RESTful APIs', 'MVC Architecture'],
  },
  {
    label: 'Frontend & Mobile',
    items: ['React.js', 'Tailwind CSS', 'Flutter'],
  },
  {
    label: 'Databases',
    items: ['MongoDB (NoSQL)', 'Relational Data Modeling', 'Pagination & Eager Loading'],
  },
  {
    label: 'AI / Machine Learning',
    items: ['Qiskit', 'Qiskit Aer', 'VQC', 'PCA / LDA', 'Noise Mitigation'],
  },
  {
    label: 'Tools & Cloud',
    items: ['Git & GitHub', 'Postman', 'AWS Academy', 'API Documentation'],
  },
];

export const INTERESTS: InterestItem[] = [
  {
    topic: 'Linux, Neovim & Developer Tooling',
    tag: 'workflow',
    note: 'Customizing terminal-first environments, keyboard-driven workflows, and lightweight dev tooling.',
  },
  {
    topic: 'Backend Architecture & Real-Time Systems',
    tag: 'systems',
    note: 'Designing clean data models, event-driven APIs, and reliable real-time messaging.',
  },
  {
    topic: 'Applied AI & Quantum Machine Learning',
    tag: 'research',
    note: 'Exploring hybrid quantum-classical models, noise mitigation, and practical AI engineering.',
  },
];
