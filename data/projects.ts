export type ProjectCategory =
  | 'AI / ML'
  | 'Full Stack'
  | 'Data Science'
  | 'Agentic AI'
  | 'Developer Tools'

export interface Project {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  primaryCategory: ProjectCategory
  categories: ProjectCategory[]
  technologies: string[]
  features: string[]
  githubUrl?: string
  /** Base path of a looping demo clip in /public (expects .mp4 and .jpg poster) */
  demo?: string
  liveUrl?: string
  isPrivate?: boolean
  disclaimer?: string
  year: number
  featured: boolean
  status: 'completed' | 'in-progress' | 'prototype'
}

export const projects: Project[] = [
  {
    id: '01',
    slug: 'medinsight-ai',
    demo: '/projects/medinsight-ai',
    title: 'MedInsight AI',
    subtitle: 'Lab Reports in Plain Words',
    description:
      'Upload the PDF from your lab and see every result on the range your lab printed, explained in a sentence or two of everyday language.',
    longDescription:
      'MedInsight AI reads a lab report row by row and picks out each test, result, unit and range. It compares every result with the range your own lab printed, shows the ones furthest outside first, and quotes the line of the report behind each explanation. The explanations are written by hand for each test, so it works without an AI model. An OpenAI summary is optional and switched off on the live site. Uploaded files are read in memory, and results are forgotten within an hour.',
    primaryCategory: 'Full Stack',
    categories: ['Full Stack', 'AI / ML'],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'FastAPI',
      'Python',
      'pdfplumber',
      'ReportLab',
      'Docker',
      'OpenAI (optional)',
    ],
    features: [
      'Recognises 49 common lab tests in PDF reports',
      'Compares results with the range your own lab printed',
      'Shows each result on a visual range strip',
      'Quotes the report line behind every explanation',
      'Suggests questions to ask at your appointment',
      'Exports a PDF summary to take with you',
      'Needs no account, and forgets results within an hour',
    ],
    githubUrl: 'https://github.com/saipraveen-k/medinsight-ai',
    liveUrl: 'https://medinsight-ai.vercel.app',
    year: 2026,
    featured: true,
    status: 'prototype',
    disclaimer:
      'This is an informational prototype and is not a clinically validated diagnostic system. Always consult a qualified healthcare professional for medical advice.',
  },
  {
    id: '02',
    slug: 'aditya-activity-hub',
    title: 'Aditya Activity Hub',
    subtitle: 'University Activity Management Platform',
    description:
      'A full-stack university activity management platform that organizes student activities, event registrations, attendance tracking, certificates, and participation credits.',
    longDescription:
      'Aditya Activity Hub is a comprehensive management system built for university environments. It provides role-based dashboards for administrators, faculty, and students. Features include event lifecycle management, QR-based attendance, automated certificate generation, an activity credit ledger, leaderboards, and analytics dashboards. Built on Firebase for real-time capabilities.',
    primaryCategory: 'Full Stack',
    categories: ['Full Stack'],
    technologies: [
      'Next.js 15',
      'React 19',
      'Tailwind CSS',
      'Firebase Authentication',
      'Firestore',
      'Firebase Storage',
      'TypeScript',
    ],
    features: [
      'Role-based dashboards (admin, faculty, student)',
      'Event creation and lifecycle management',
      'Student event registration',
      'QR-based attendance tracking',
      'Certificate management and generation',
      'Activity credit ledger',
      'Leaderboards and participation rankings',
      'Analytics and reporting',
    ],
    githubUrl: 'https://github.com/saipraveen-k/Aditya-Activity-Hub',
    isPrivate: true,
    year: 2026,
    featured: true,
    status: 'completed',
  },
  {
    id: '03',
    slug: 'niyamdrishti',
    demo: '/projects/niyamdrishti',
    title: 'NiyamDrishti',
    subtitle: 'AI Policy Intelligence for Students',
    description:
      'An AI-powered government policy intelligence platform that helps users understand policies, schemes, eligibility criteria, and student opportunities.',
    longDescription:
      'NiyamDrishti addresses the complexity of navigating government policies and schemes by providing an AI-powered interface for policy understanding. Users can query policy documents, assess their eligibility for schemes, and discover relevant student opportunities. Some modules were documented as partially implemented; the current scope focuses on core policy extraction and eligibility evaluation features.',
    primaryCategory: 'AI / ML',
    categories: ['AI / ML', 'Full Stack'],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'Supabase',
    ],
    features: [
      'Policy document extraction and indexing',
      'OCR for scanned policy documents',
      'Eligibility evaluation engine',
      'Policy version comparison',
      'Student opportunity tracking',
    ],
    githubUrl: 'https://github.com/saipraveen-k/niyamdrishti',
    year: 2026,
    featured: true,
    status: 'in-progress',
  },
  {
    id: '04',
    slug: 'flowos',
    title: 'FlowOS',
    subtitle: 'Adaptive Personal Work Operating System',
    description:
      'An Android application that transforms captured intentions into structured outcomes, tasks, and adaptive schedules — a personal work operating system.',
    longDescription:
      'FlowOS reimagines personal productivity by acting as an operating system for work and intentions. Rather than a simple to-do app, it captures multimodal inputs, parses intent, compiles outcomes, builds task graphs, and adapts schedules in real time based on detected friction and flow states. Built for Android with Kotlin and ML Kit integration.',
    primaryCategory: 'Developer Tools',
    categories: ['Developer Tools', 'AI / ML'],
    technologies: ['Android', 'Kotlin', 'Room', 'DataStore', 'ML Kit'],
    features: [
      'Multimodal input capture',
      'Intent parsing and processing',
      'Outcome compilation',
      'Task graph visualization',
      'Adaptive schedule planning',
      'Focus mode',
      'Friction detection',
      'Adaptive replanning',
      'FlowScore system',
    ],
    githubUrl: 'https://github.com/saipraveen-k/Flow',
    year: 2026,
    featured: false,
    status: 'in-progress',
  },
  {
    id: '05',
    slug: 'employee-promotion-evaluation',
    demo: '/projects/employee-promotion-evaluation',
    title: 'Employee Promotion Evaluation',
    subtitle: 'ML Classification for HR Analytics',
    description:
      'A machine learning project analyzing employee performance indicators, experience, and training scores to predict promotion outcomes using classification models.',
    longDescription:
      'This project applies a machine learning pipeline to HR analytics, using employee data including performance ratings, experience metrics, and training scores to predict promotion likelihood. The workflow covers data preprocessing, exploratory data analysis, feature engineering, classification modeling with Random Forest and other algorithms, and comprehensive evaluation.',
    primaryCategory: 'Data Science',
    categories: ['Data Science', 'AI / ML'],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
      'Jupyter Notebook',
    ],
    features: [
      'Data preprocessing and cleaning',
      'Exploratory data analysis',
      'Feature engineering',
      'Random Forest classification',
      'Comparison of three models with a simple baseline',
      'Visualization of key insights',
    ],
    githubUrl: 'https://github.com/saipraveen-k/Employee_Promotion_Evaluation',
    year: 2025,
    featured: false,
    status: 'completed',
  },
  {
    id: '06',
    slug: 'g-connect',
    title: 'G-Connect',
    subtitle: 'Local Grocery E-Commerce Platform',
    description:
      'An online grocery platform designed around local grocery shopping and delivery, with an admin dashboard for inventory and order management.',
    longDescription:
      'G-Connect is a full-stack e-commerce solution tailored for local grocery businesses. It features a customer-facing storefront with product catalog, search, categories, cart, and WhatsApp-based checkout. The admin dashboard supports inventory management, product uploads, and order management. This is a private repository; source code is not publicly available.',
    primaryCategory: 'Full Stack',
    categories: ['Full Stack'],
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'Firestore',
      'Firebase Storage',
    ],
    features: [
      'Product catalog with search and categories',
      'Shopping cart management',
      'Delivery information collection',
      'WhatsApp-integrated checkout flow',
      'Admin dashboard',
      'Inventory management',
      'Order management',
    ],
    githubUrl: 'https://github.com/saipraveen-k/g-connect',
    isPrivate: true,
    year: 2026,
    featured: false,
    status: 'completed',
  },
  {
    id: '07',
    slug: 'creatormatch-ai',
    title: 'CreatorMatch AI',
    subtitle: 'AI-Powered Creator Marketplace',
    description:
      'An AI-powered creator marketplace connecting brands and agencies with AI creators through intelligent semantic discovery and matching.',
    longDescription:
      'CreatorMatch AI (also referred to as GenCraft) is a marketplace platform that uses semantic embeddings and recommendation systems to intelligently match brands and agencies with the right AI content creators. The platform supports creator profiles, campaign briefs, semantic search, licensing compatibility checks, and workflow state management.',
    primaryCategory: 'AI / ML',
    categories: ['AI / ML', 'Full Stack'],
    technologies: [
      'Next.js',
      'TypeScript',
      'MongoDB',
      'Semantic Embeddings',
      'Recommendation Systems',
    ],
    features: [
      'Creator profiles and portfolios',
      'Semantic-based creator discovery',
      'Campaign-to-creator intelligent matching',
      'Licensing compatibility assessment',
      'Workflow and state management',
      'Creator shortlisting tools',
    ],
    githubUrl: 'https://github.com/saipraveen-k/CreatorMatch-AI',
    year: 2026,
    featured: true,
    status: 'in-progress',
  },
  {
    id: '08',
    slug: 'customer-churn-prediction',
    demo: '/projects/customer-churn-prediction',
    title: 'Customer Churn Prediction',
    subtitle: 'Data Science & Classification Pipeline',
    description:
      'A customer churn prediction project using exploratory data analysis, customer segmentation, classification models, and comprehensive evaluation.',
    longDescription:
      'This data science project builds a pipeline to predict customer churn for a business context. It covers data exploration, customer segmentation analysis, preprocessing, and classification using multiple algorithms including XGBoost. The project demonstrates the application of data science methods to a practical business problem.',
    primaryCategory: 'Data Science',
    categories: ['Data Science'],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'Matplotlib',
      'Seaborn',
    ],
    features: [
      'Exploratory data analysis',
      'Data preprocessing pipeline',
      'Customer segmentation',
      'Multi-model classification comparison',
      'Hyperparameter tuning',
      'Model evaluation and reporting',
    ],
    githubUrl: 'https://github.com/saipraveen-k/Customer-Churning-Prediction',
    year: 2025,
    featured: false,
    status: 'completed',
  },
  {
    id: '09',
    slug: 'watertrace-ai',
    demo: '/projects/watertrace-ai',
    title: 'WaterTrace AI',
    subtitle: 'Water Infrastructure Intelligence Platform',
    description:
      'A full-stack geospatial intelligence platform that correlates citizen water issue reports into explainable candidate incidents using spatial-temporal analysis.',
    longDescription:
      'WaterTrace AI is a full-stack platform designed to support water infrastructure monitoring. It aggregates independent citizen reports of water issues and uses spatial-temporal clustering (DBSCAN) to identify candidate infrastructure incidents. Each candidate incident includes evidence confidence scoring and prioritization signals to guide investigation by qualified personnel. All findings are candidate-level and require on-ground verification.',
    primaryCategory: 'AI / ML',
    categories: ['AI / ML', 'Full Stack'],
    technologies: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'PostGIS',
      'Supabase',
      'Scikit-learn',
      'DBSCAN',
      'Pandas',
      'Shapely',
      'Anthropic Claude',
    ],
    features: [
      'Citizen water issue report submission',
      'Geographic and temporal filtering',
      'Spatial-temporal clustering with DBSCAN',
      'Candidate incident detection',
      'Evidence confidence scoring',
      'Investigation prioritization',
      'Incident tracking and management',
    ],
    githubUrl: 'https://github.com/saipraveen-k/WaterTrace-AI',
    year: 2026,
    featured: true,
    status: 'completed',
    disclaimer:
      'Candidate incidents are not confirmed infrastructure failures. All findings require investigation by qualified water infrastructure personnel.',
  },
  {
    id: '10',
    slug: 'pharmarep-master',
    demo: '/projects/pharmarep-master',
    title: 'PharmaRep Master',
    subtitle: 'Agentic Drug Repurposing Research System',
    description:
      'An agentic AI system that accelerates drug repurposing research by coordinating specialized research agents and aggregating evidence into structured reports.',
    longDescription:
      'PharmaRep Master applies agentic AI architecture to pharmaceutical research acceleration. It decomposes complex drug repurposing queries, dispatches parallel specialized research agents (scientific papers, clinical trials, patents, market research), and aggregates the gathered evidence into structured PDF reports. Built with FastAPI and Streamlit.',
    primaryCategory: 'Agentic AI',
    categories: ['Agentic AI'],
    technologies: ['Python', 'FastAPI', 'Streamlit', 'OpenAI', 'ReportLab'],
    features: [
      'Research query decomposition',
      'Parallel specialized research agents',
      'Scientific paper discovery',
      'Clinical trial research',
      'Patent landscape research',
      'Market context research',
      'Evidence aggregation engine',
      'Structured PDF report generation',
    ],
    githubUrl: 'https://github.com/saipraveen-k/pharmarep_master',
    year: 2025,
    featured: true,
    status: 'completed',
  },
  {
    id: '11',
    slug: 'pharma-innovation-ai',
    demo: '/projects/pharma-innovation-ai',
    title: 'Pharma Innovation AI',
    subtitle: 'Multi-Agent Pharmaceutical Intelligence',
    description:
      'A specialized multi-agent pharmaceutical innovation platform for gathering, processing, and organizing pharmaceutical research intelligence.',
    longDescription:
      'Pharma Innovation AI is a distinct platform from PharmaRep Master, focused on building a multi-agent intelligence layer for pharmaceutical innovation research. It coordinates specialized agents to gather, process, and organize pharmaceutical intelligence across multiple domains. Refer to the repository for current implementation details.',
    primaryCategory: 'Agentic AI',
    categories: ['Agentic AI'],
    technologies: ['Python', 'Multi-agent Architecture', 'LLM Integration'],
    features: [
      'Multi-agent coordination architecture',
      'Pharmaceutical research intelligence',
      'Cross-domain information gathering',
    ],
    githubUrl: 'https://github.com/saipraveen-k/pharma-innovation-ai',
    year: 2025,
    featured: false,
    status: 'in-progress',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug)

export const getProjectsByCategory = (category: ProjectCategory): Project[] =>
  projects.filter((p) => p.categories.includes(category))

export const projectCategories: ProjectCategory[] = [
  'AI / ML',
  'Full Stack',
  'Data Science',
  'Agentic AI',
  'Developer Tools',
]
