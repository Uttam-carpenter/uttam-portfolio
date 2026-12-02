export interface SocialLinks {
  github: string;
  linkedin: string; // Leave empty string '' until actual LinkedIn URL is provided
  email: string; // Leave empty string '' until actual email address is provided
}

export interface ProfileData {
  brandMark: string;
  fullName: string;
  shortName: string;
  headline: string;
  locationShort: string;
  locationFull: string;
  availabilityLabel: string;
  profileImageSrc: string; // e.g. '/images/profile.jpg' — leave '' for placeholder
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingHighlight: string;
    description: string;
    pillars: {
      title: string;
      icon: 'database' | 'chart' | 'cpu' | 'eye';
    }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    interests: string[];
    educationSummary: {
      degree: string;
      institution: string;
      status: string;
    }[];
  };
  socials: SocialLinks;
  resume: {
    filePath: string;
    downloadName: string;
    isPlaceholder: boolean; // Set to false after replacing public/resume.pdf
    placeholderNote: string;
  };
}

export interface SkillItem {
  name: string;
  iconKey:
    | 'python'
    | 'java'
    | 'sql'
    | 'numpy'
    | 'pandas'
    | 'matplotlib'
    | 'seaborn'
    | 'sklearn'
    | 'preprocessing'
    | 'evaluation'
    | 'ml'
    | 'jupyter'
    | 'anaconda'
    | 'git'
    | 'github'
    | 'vscode';
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  accentTone: 'cyan' | 'violet' | 'emerald' | 'amber';
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  categoryLabel: string;
  featured?: boolean;
  shortDescription: string;
  overview: string;
  highlights?: string[];
  technologies: string[];
  imageSrc: string; // Set to '/images/<file>.png' when a real screenshot is added; '' renders an interface preview
  imageAlt: string;
  previewType?: 'datacanvas' | 'placeholder';
  placeholderCaption: string;
  githubUrl: string; // Exact GitHub repository URL
  liveDemoUrl: string; // Set only when a real working live demo exists; '' hides the live demo button
  accent: 'cyan' | 'violet' | 'teal';
  iconType: 'analytics' | 'traffic' | 'hospital';
}

export interface JourneyEntry {
  id: string;
  type: 'education' | 'experience';
  title: string;
  organization: string;
  location: string;
  period: string;
  isPeriodPlaceholder?: boolean;
  description: string;
  isDescriptionPlaceholder?: boolean;
}

export interface LearningTopic {
  id: string;
  title: string;
  focusArea: string;
  description: string;
}

export const profileData: ProfileData = {
  brandMark: 'UTTAM',
  fullName: 'Uttam Carpenter',
  shortName: 'Uttam',
  headline: 'Aspiring Data Scientist | Python Developer | AI/ML Enthusiast',
  locationShort: 'Indore, India',
  locationFull: 'Indore, Madhya Pradesh, India',
  availabilityLabel: 'Open to Data Science & AI/ML Internships',
  profileImageSrc: '',
  hero: {
    eyebrow: 'ASPIRING DATA SCIENTIST',
    headingLine1: 'TURNING DATA INTO',
    headingHighlight: 'INTELLIGENCE.',
    description:
      "I'm Uttam Carpenter, an MCA student passionate about Data Science, Python and Machine Learning. I enjoy discovering patterns, extracting meaningful insights and building data-driven solutions.",
    pillars: [
      { title: 'Data Science', icon: 'database' },
      { title: 'Data Analytics', icon: 'chart' },
      { title: 'Machine Learning', icon: 'cpu' },
      { title: 'Data Visualization', icon: 'eye' },
    ],
  },
  about: {
    eyebrow: 'A LITTLE ABOUT ME',
    heading: 'Curious About Data. Driven By Discovery.',
    paragraphs: [
      "I am currently pursuing a Master of Computer Applications (MCA) at Shri Govindram Seksaria Institute of Technology and Science (SGSITS), Indore, building on my Bachelor of Computer Applications (BCA) foundation from SVIMS, Indore.",
      'My primary career direction is Data Science. I enjoy the process of collecting, cleaning, and analyzing datasets to uncover meaningful patterns and turn raw information into clear, actionable insights.',
      'Working primarily with Python and its data ecosystem, I am actively strengthening my foundations in exploratory data analysis, statistical thinking, and machine learning while exploring how predictive models solve practical, real-world problems.',
    ],
    interests: [
      'Data Science',
      'Data Analytics',
      'Python Programming',
      'Machine Learning',
      'Artificial Intelligence',
      'Data Visualization',
    ],
    educationSummary: [
      {
        degree: 'Master of Computer Applications (MCA)',
        institution: 'SGSITS, Indore',
        status: 'Ongoing · 2025–2027',
      },
      {
        degree: 'Bachelor of Computer Applications (BCA)',
        institution: 'SVIMS, Indore',
        status: 'Completed · 2022–2025',
      },
    ],
  },
  socials: {
    github: 'https://github.com/Uttam-carpenter',
    linkedin: 'https://www.linkedin.com/in/uttam-carpenter/',
    email: 'ut.carpenter030705@gmail.com',
  },
  resume: {
    filePath: '/resume.pdf',
    downloadName: 'Uttam_Carpenter_Resume.pdf',
    isPlaceholder: false,
    placeholderNote:
      'Placeholder file active at public/resume.pdf — replace it with your actual resume PDF before publishing.',
  },
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    category: 'Programming',
    description: 'Core languages used for data workflows, querying, and software logic.',
    accentTone: 'cyan',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Java', iconKey: 'java' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'data-science',
    category: 'Data Science',
    description: 'Libraries for tabular manipulation, numerical computing, and visual exploration.',
    accentTone: 'violet',
    items: [
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'Matplotlib', iconKey: 'matplotlib' },
      { name: 'Seaborn', iconKey: 'seaborn' },
    ],
  },
  {
    id: 'machine-learning',
    category: 'Machine Learning',
    description: 'Foundational modeling techniques, feature preparation, and validation.',
    accentTone: 'emerald',
    items: [
      { name: 'Scikit-learn', iconKey: 'sklearn' },
      { name: 'Data preprocessing', iconKey: 'preprocessing' },
      { name: 'Model evaluation', iconKey: 'evaluation' },
      { name: 'Machine Learning fundamentals', iconKey: 'ml' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Environments and version-control workflows for experimentation and development.',
    accentTone: 'amber',
    items: [
      { name: 'Jupyter Notebook', iconKey: 'jupyter' },
      { name: 'Anaconda', iconKey: 'anaconda' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'datacanvas',
    title: 'DataCanvas',
    subtitle: 'Interactive Data Exploration Studio',
    categoryLabel: 'Featured Full-Stack Analytics Project',
    featured: true,
    shortDescription:
      'A browser-based analytics and visualization workspace for uploading CSV datasets, profiling column statistics, cleaning records non-destructively, building drag-and-drop Recharts visualizations, and exporting PDF/PNG dashboard reports.',
    overview:
      'DataCanvas is a full-stack interactive data exploration studio built with deterministic statistical calculations. Users register isolated workspaces, upload CSV datasets (up to 25 MB) or load built-in sample datasets, inspect automatic column type detection and missing-value statistics, sort and filter records in a spreadsheet grid, apply reversible data-cleaning transformations with an audit trail, build six Recharts visualization types via drag-and-drop axis controls, and assemble customizable multi-chart dashboards with PNG, CSV, and PDF/print export.',
    highlights: [
      'Automatic CSV column type detection (integer, decimal, date, boolean, text) and statistical profiling',
      'Non-destructive Data Cleaning Studio with missing-value imputation, duplicate removal, and rollback',
      'Drag-and-drop Chart Builder supporting Bar, Line, Area, Pie/Donut, Scatter, and Histogram views',
      'Multi-chart Executive Dashboards with KPI cards, JWT user isolation, and PNG/PDF report export',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Tailwind CSS',
      'Recharts',
      'Papa Parse',
      'JWT',
      'Multer',
    ],
    imageSrc: '',
    imageAlt: 'DataCanvas Interactive Data Exploration Studio interface preview',
    previewType: 'datacanvas',
    placeholderCaption:
      'Interface Preview — Modeled on DataCanvas Studio UI (Sidebar, Profiler & Chart Builder). Add a live screenshot in public/images/ anytime.',
    githubUrl: 'https://github.com/Uttam-carpenter/Canvas',
    liveDemoUrl: '',
    accent: 'cyan',
    iconType: 'analytics',
  },
];

export const journeyEntries: JourneyEntry[] = [
  {
    id: 'mca-sgsits',
    type: 'education',
    title: 'Master of Computer Applications (MCA)',
    organization: 'Shri Govindram Seksaria Institute of Technology and Science (SGSITS)',
    location: 'Indore, Madhya Pradesh, India',
    period: '2025–2027',
    isPeriodPlaceholder: false,
    description:
      'Postgraduate computer applications program strengthening analytical computing, database systems, algorithms, and applied data science foundations.',
    isDescriptionPlaceholder: false,
  },
  {
    id: 'machit-internship',
    type: 'experience',
    title: 'Data Science Internship / Training',
    organization: 'Machit Bangalore',
    location: 'Bangalore',
    period: 'August 2023 – November 2023',
    isPeriodPlaceholder: false,
    description:
      'Completed a training-focused internship covering foundational concepts and tools in Data Science. Gained exposure to Python programming, data manipulation using Pandas and NumPy, and data visualization techniques. Developed foundational knowledge of the data science workflow and its supporting tools, building a foundation for further practical learning and project development.',
    isDescriptionPlaceholder: true,
  },
  {
    id: 'bca-svims',
    type: 'education',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'SVIMS',
    location: 'Indore, Madhya Pradesh, India',
    period: '2022–2025',
    isPeriodPlaceholder: false,
    description:
      'Undergraduate foundation in computer science, programming fundamentals, databases, and software problem-solving.',
    isDescriptionPlaceholder: false,
  },
];

export const currentLearningTopics: LearningTopic[] = [
  {
    id: 'python',
    title: 'Python Programming',
    focusArea: 'Language Fluency',
    description:
      'Writing cleaner, modular Python scripts for data manipulation, file handling, and analytical workflows.',
  },
  {
    id: 'sql',
    title: 'SQL',
    focusArea: 'Data Querying',
    description:
      'Practicing joins, aggregations, subqueries, and relational data extraction for analytical tasks.',
  },
  {
    id: 'statistics',
    title: 'Statistics',
    focusArea: 'Quantitative Thinking',
    description:
      'Building intuition around probability, distributions, descriptive metrics, and hypothesis testing.',
  },
  {
    id: 'eda',
    title: 'Exploratory Data Analysis',
    focusArea: 'Pattern Discovery',
    description:
      'Cleaning real-world datasets, handling missing values, and communicating findings through structured charts.',
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    focusArea: 'Predictive Modeling',
    description:
      'Exploring supervised and unsupervised algorithms, feature preparation, and baseline model evaluation.',
  },
  {
    id: 'practical-projects',
    title: 'Practical Data Science Projects',
    focusArea: 'Applied Practice',
    description:
      'Turning curiosity into reproducible notebooks and end-to-end analytical case studies.',
  },
];
