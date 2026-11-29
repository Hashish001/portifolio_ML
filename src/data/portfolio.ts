/**
 * Portfolio Data Configuration
 *
 * This is the single source of truth for all portfolio content.
 * To add a new project, simply add a new entry to the `projects` array below.
 *
 * PROJECT SCHEMA:
 * {
 *   id: string (unique, lowercase, hyphenated)
 *   title: string
 *   description: string (short, shown on card)
 *   longDescription: string (detailed, shown in modal)
 *   problem: string (what problem it solves)
 *   approach: string (methodology/architecture)
 *   techStack: string[] (tags for filtering)
 *   keyResults: string[] (metrics, achievements)
 *   coverImage?: string (path relative to public/ folder, e.g., '/assets/projects/srgan-cover.jpg')
 *   gallery?: string[] (additional images)
 *   githubUrl?: string
 *   liveDemoUrl?: string
 *   featured: boolean (shows in hero/projects highlight)
 *   tags: string[] (for filtering: 'deep-learning', 'mlops', 'nlp', 'cv', 'genai', 'bi', 'ml')
 * }
 *
 * IMAGE GUIDE:
 * 1. Drop project images in: public/assets/projects/
 * 2. Reference them with leading slash: '/assets/projects/your-image.jpg'
 * 3. Use coverImage for the main card thumbnail
 * 4. Use gallery array for modal/detail view multiple images
 * 5. If no image provided, a clean placeholder will show automatically
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  problem: string;
  approach: string;
  techStack: string[];
  keyResults: string[];
  coverImage?: string;
  gallery?: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  tags: string[];
}

export interface Skill {
  category: string;
  items: { name: string; level?: number; icon?: string }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  gpa?: string;
  honors?: string;
  description?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface ContactLink {
  label: string;
  href: string;
  icon: string;
  type: 'email' | 'github' | 'linkedin' | 'external';
}

// ============================================
// PERSONAL INFO
// ============================================
export const personalInfo = {
  name: "Hassan Ebrahim Hashish",
  headline: "Data Scientist & Machine Learning Engineer",
  location: "Obour City, Cairo",
  email: "hassanhashish33@gmail.com",
  phone: "+20 1008657745",
  linkedin: "https://linkedin.com/in/hassan-ibrahem-0b0ab32a5",
  github: "https://github.com/hassanhashish33", // Update with actual GitHub
  bio: `Highly motivated Data Scientist & Machine Learning Engineer and Computer Science graduate (Very Good with Honors).
Specialized in developing and deploying end-to-end predictive systems, Deep Learning architectures, and Generative AI
pipelines. Expert in engineering production-ready applications via FastAPI, containerizing scalable environments with
Docker, and combining advanced analytical skills with business intelligence to transform complex datasets into actionable
insights and deployment pipelines.`,
  profileImage: '/assets/images/profile.jpeg',
  cvUrl: '/assets/CV ML.pdf', // Place CV in public/assets/
};

// ============================================
// QUICK STATS (for Hero section)
// ============================================
export const quickStats = [
  { label: "Years of Study", value: "4+", icon: "graduation-cap" },
  { label: "Projects Delivered", value: "5+", icon: "folder-kanban" },
  { label: "Technologies Mastered", value: "15+", icon: "cpu" },
  { label: "Certifications Earned", value: "3", icon: "award" },
];

// ============================================
// PROJECTS
// ============================================
export const projects: Project[] = [
  {
    id: 'srgan-super-resolution',
    title: 'SRGAN for Image Super-Resolution',
    description: 'Super-Resolution GAN reconstructing 4x downscaled images to HD using PyTorch + FastAPI',
    longDescription: `Developed a Super-Resolution Generative Adversarial Network (SRGAN) on the DIV2K dataset to reconstruct 4x downscaled images into high-definition outputs. The model leverages LSGAN loss with VGG19 Perceptual Loss, Residual Blocks, and PixelShuffle upscaling for superior perceptual quality.`,
    problem: 'Low-resolution images lose critical detail when upscaled with traditional interpolation methods, limiting applications in medical imaging, surveillance, and media restoration.',
    approach: 'Implemented SRGAN architecture with residual-in-residual blocks, adversarial training using Least Squares GAN (LSGAN) formulation, and VGG19-based perceptual loss for texture preservation. PixelShuffle enables efficient 4x upscaling. Deployed as production-ready FastAPI endpoints with interactive Gradio GUI.',
    techStack: ['PyTorch', 'FastAPI', 'Gradio', 'Docker', 'LSGAN', 'VGG19', 'PixelShuffle'],
    keyResults: [
      'PSNR: 34.6 dB on DIV2K validation set',
      'SSIM: 0.935 structural similarity',
      'Production-ready FastAPI deployment',
      'Interactive Gradio demo interface',
    ],
    coverImage: '/assets/projects/srgan-cover.jpg',
    gallery: [
      '/assets/projects/srgan-architecture.png',
      '/assets/projects/srgan-results.png',
      '/assets/projects/srgan-gradio-demo.png',
    ],
    githubUrl: 'https://github.com/hassanhashish33/srgan-super-resolution', // Update with actual URL
    liveDemoUrl: '', // Add if deployed
    featured: true,
    tags: ['deep-learning', 'genai', 'cv', 'mlops'],
  },
  {
    id: 'medai-medical-diagnosis',
    title: 'MedAI: Medical Image Diagnosis Assistant',
    description: 'AI-powered clinical assistant for bone X-ray fracture detection using CNNs',
    longDescription: `Designed the structural pipeline and conceptual framework for an intelligent clinical assistant specializing in bone X-ray diagnostics. Utilized Deep Learning and advanced Computer Vision techniques (CNNs) to automate anomaly detection and fracture classification to assist radiologists in clinical decision-making.`,
    problem: 'Radiologists face high workloads and fatigue, leading to potential missed fractures in X-ray imaging. An AI assistant can provide second opinions and prioritize critical cases.',
    approach: 'Designed end-to-end pipeline: data preprocessing (DICOM handling, normalization), CNN-based feature extraction, multi-class fracture classification, and uncertainty quantification. Focus on model interpretability with Grad-CAM visualizations for clinical trust.',
    techStack: ['TensorFlow/Keras', 'CNNs', 'Computer Vision', 'DICOM', 'Grad-CAM', 'Python'],
    keyResults: [
      'Automated fracture detection pipeline designed',
      'Multi-class classification architecture',
      'Grad-CAM interpretability for clinical validation',
      'Production-oriented system design',
    ],
    coverImage: '/assets/projects/medai-cover.jpg',
    gallery: [
      '/assets/projects/medai-pipeline.png',
      '/assets/projects/medai-gradcam.png',
    ],
    githubUrl: 'https://github.com/hassanhashish33/medai-medical-diagnosis', // Update with actual URL
    liveDemoUrl: '',
    featured: true,
    tags: ['deep-learning', 'cv', 'mlops'],
  },
  {
    id: 'customer-churn-prediction',
    title: 'Production-Ready Customer Churn Prediction',
    description: 'End-to-end ML pipeline with Random Forest & XGBoost, containerized with Docker & FastAPI',
    longDescription: `Built an end-to-end Machine Learning classification pipeline using Random Forest and XGBoost to predict customer attrition with 85% accuracy. Containerized the entire application environment using Docker to ensure seamless multi-platform deployment and wrapped the predictive model inside a high-performance FastAPI for real-time inference.`,
    problem: 'Businesses lose significant revenue from customer churn. Traditional analytics lack real-time prediction capabilities for proactive retention strategies.',
    approach: 'Full ML lifecycle: data profiling, feature engineering (behavioral, transactional, demographic), model training with ensemble methods (Random Forest, XGBoost), hyperparameter optimization, model evaluation (ROC-AUC, F1, Precision-Recall), and production deployment via Docker + FastAPI with health checks and monitoring.',
    techStack: ['Python', 'Scikit-Learn', 'XGBoost', 'FastAPI', 'Docker', 'Pandas', 'NumPy', 'MLflow'],
    keyResults: [
      '85% accuracy on holdout test set',
      'ROC-AUC > 0.90',
      'Sub-100ms inference latency via FastAPI',
      'Fully containerized Docker deployment',
      'Production-ready with health endpoints',
    ],
    coverImage: '/assets/projects/churn-cover.jpg',
    gallery: [
      '/assets/projects/churn-architecture.png',
      '/assets/projects/churn-metrics.png',
      '/assets/projects/churn-api-docs.png',
    ],
    githubUrl: 'https://github.com/hassanhashish33/customer-churn-prediction', // Update with actual URL
    liveDemoUrl: '',
    featured: true,
    tags: ['ml', 'mlops', 'deployment'],
  },
  {
    id: 'global-salary-insights',
    title: 'Global Salary Insights Dashboard',
    description: 'Interactive Power BI dashboard parsing dynamic global salary trends across demographics',
    longDescription: `Created an interactive Power BI dashboard parsing dynamic global salary trends across multiple demographics and company locations. Features drill-through capabilities, dynamic filtering by role/experience/location, and automated data refresh pipelines.`,
    problem: 'Organizations and professionals lack accessible, up-to-date global compensation benchmarks for informed career and hiring decisions.',
    approach: 'Data collection from multiple public sources, ETL with Power Query, dimensional modeling, DAX measures for YoY growth/percentiles, responsive dashboard design with bookmarks and tooltips, and scheduled refresh via Power BI Service.',
    techStack: ['Power BI', 'Power Query', 'DAX', 'Data Modeling', 'ETL'],
    keyResults: [
      'Interactive multi-dimensional salary exploration',
      'Real-time filtering by role, location, experience',
      'Automated data refresh pipeline',
      'Published to Power BI Service for sharing',
    ],
    coverImage: '/assets/projects/salary-cover.jpg',
    gallery: [
      '/assets/projects/salary-dashboard.png',
      '/assets/projects/salary-drillthrough.png',
    ],
    githubUrl: '', // Add if public
    liveDemoUrl: '', // Add Power BI link if public
    featured: false,
    tags: ['bi', 'analytics'],
  },
  {
    id: 'school-attendance-analytics',
    title: 'School Attendance Analytics',
    description: 'Tableau + Python analytics for structural absence pattern visualization',
    longDescription: `Executed comprehensive data profiling and cleaning in Python to visualize structural absence patterns for decision-makers. Built interactive Tableau dashboards revealing temporal, demographic, and geographic absence trends to inform intervention strategies.`,
    problem: 'Educational institutions struggle to identify systemic attendance issues hidden in raw data, limiting early intervention effectiveness.',
    approach: 'Python-based data profiling (missingness, outliers, distributions), feature engineering (absence rates, streaks, seasonality), statistical testing for significance, and Tableau dashboard with parameter-driven views for administrators.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Tableau', 'Statistical Analysis', 'Data Profiling'],
    keyResults: [
      'Comprehensive absence pattern analysis',
      'Interactive Tableau dashboards for admins',
      'Statistical validation of key drivers',
      'Actionable insights for intervention design',
    ],
    coverImage: '/assets/projects/attendance-cover.jpg',
    gallery: [
      '/assets/projects/attendance-dashboard.png',
      '/assets/projects/attendance-patterns.png',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    featured: false,
    tags: ['bi', 'analytics', 'ml'],
  },
];

// ============================================
// SKILLS
// ============================================
export const skills: Skill[] = [
  {
    category: 'Programming & Data',
    items: [
      { name: 'Python', level: 95 },
      { name: 'C++', level: 80 },
      { name: 'SQL (MS SQL Server, MySQL, PostgreSQL)', level: 85 },
      { name: 'Pandas / NumPy', level: 90 },
    ],
  },
  {
    category: 'Machine Learning & Deep Learning',
    items: [
      { name: 'Supervised & Unsupervised Learning', level: 90 },
      { name: 'Deep Learning (CNN, RNN, LSTM)', level: 88 },
      { name: 'Generative AI (GANs, Transformers, LLMs, RAG)', level: 85 },
      { name: 'NLP & Text Processing', level: 82 },
      { name: 'Computer Vision & Image Processing', level: 88 },
      { name: 'Model Evaluation (ROC-AUC, F1, RMSE)', level: 90 },
      { name: 'Feature Engineering & Data Preprocessing', level: 92 },
    ],
  },
  {
    category: 'Frameworks & MLOps',
    items: [
      { name: 'TensorFlow / Keras', level: 88 },
      { name: 'Scikit-Learn', level: 92 },
      { name: 'FastAPI', level: 90 },
      { name: 'Docker (Containerization)', level: 85 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'MLflow (Experiment Tracking)', level: 75 },
    ],
  },
  {
    category: 'Business Intelligence & Analytics',
    items: [
      { name: 'Power BI', level: 88 },
      { name: 'Tableau', level: 85 },
      { name: 'Advanced Excel (Power Pivot, Power Query)', level: 90 },
      { name: 'Dashboard Design & Data Storytelling', level: 87 },
    ],
  },
];

// ============================================
// EXPERIENCE
// ============================================
export const experience: Experience[] = [
  {
    id: 'depi-data-analysis',
    role: 'Data Analysis Track Participant',
    company: 'Egypt Digital Pioneers (DEPI)',
    location: 'Ministry of Communications and Information Technology (MCIT), Egypt',
    startDate: 'June 2024',
    endDate: 'Dec 2024',
    current: false,
    description: [
      'Completed intensive Data Analysis track covering Python, SQL, Machine Learning, and BI tools',
      'Built end-to-end data pipelines from ingestion to visualization',
      'Collaborated on team projects simulating real-world data science workflows',
    ],
    technologies: ['Python', 'SQL', 'Machine Learning', 'Power BI', 'Tableau', 'Excel'],
  },
  {
    id: 'python-ml-cert',
    role: 'Python for Machine Learning',
    company: 'Benha National University',
    location: 'Egypt',
    startDate: '2024',
    endDate: '2024',
    current: false,
    description: [
      'Specialized certification in Python for ML applications',
      'Covered Scikit-Learn, TensorFlow, model deployment',
    ],
    technologies: ['Python', 'Scikit-Learn', 'TensorFlow', 'ML Deployment'],
  },
  {
    id: 'ccna',
    role: 'CCNA Routing and Switching',
    company: 'Cisco Networking Academy',
    location: 'Egypt',
    startDate: '2022',
    endDate: '2022',
    current: false,
    description: [
      'Networking fundamentals, routing protocols, switching concepts',
      'Hands-on lab experience with Cisco equipment',
    ],
    technologies: ['Networking', 'Routing', 'Switching', 'Cisco IOS'],
  },
];

// ============================================
// EDUCATION
// ============================================
export const education: Education[] = [
  {
    id: 'bsc-cs-ai',
    degree: "Bachelor's Degree in Computer Science (Artificial Intelligence Major)",
    institution: 'Benha National University',
    location: 'Egypt',
    graduationYear: '2026',
    gpa: '3.36 / 4.0',
    honors: 'Very Good with Honors',
    description: [
      'Specialized in Artificial Intelligence and Machine Learning',
      'Core coursework: Deep Learning, NLP, Computer Vision, Data Mining, Algorithms',
      'Graduation project: SRGAN for Image Super-Resolution',
    ],
  },
];

// ============================================
// CERTIFICATIONS
// ============================================
export const certifications: Certification[] = [
  {
    id: 'depi',
    name: 'Data Analysis Track',
    issuer: 'Egypt Digital Pioneers (DEPI), Ministry of Communications and Information Technology (MCIT)',
    date: 'June 2024 – Dec 2024',
  },
  {
    id: 'python-ml',
    name: 'Python for Machine Learning',
    issuer: 'Benha National University',
    date: '2024',
  },
  {
    id: 'ccna',
    name: 'CCNA Routing and Switching',
    issuer: 'Cisco Networking Academy',
    date: '2022',
  },
];

// ============================================
// CONTACT LINKS
// ============================================
export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    href: 'mailto:hassanhashish33@gmail.com',
    icon: 'mail',
    type: 'email',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/hassan-ibrahem-0b0ab32a5',
    icon: 'linkedin',
    type: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/hassanhashish33',
    icon: 'github',
    type: 'github',
  },
  {
    label: 'Phone',
    href: 'tel:+201008657745',
    icon: 'phone',
    type: 'external',
  },
];

// ============================================
// TAGS FOR FILTERING
// ============================================
export const projectTags = [
  { id: 'all', label: 'All', count: projects.length },
  { id: 'deep-learning', label: 'Deep Learning', count: projects.filter(p => p.tags.includes('deep-learning')).length },
  { id: 'ml', label: 'Machine Learning', count: projects.filter(p => p.tags.includes('ml')).length },
  { id: 'mlops', label: 'MLOps/Deployment', count: projects.filter(p => p.tags.includes('mlops')).length },
  { id: 'cv', label: 'Computer Vision', count: projects.filter(p => p.tags.includes('cv')).length },
  { id: 'nlp', label: 'NLP', count: projects.filter(p => p.tags.includes('nlp')).length },
  { id: 'genai', label: 'Generative AI', count: projects.filter(p => p.tags.includes('genai')).length },
  { id: 'bi', label: 'Business Intelligence', count: projects.filter(p => p.tags.includes('bi')).length },
];

// ============================================
// HELPER FUNCTIONS
// ============================================
export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}

export function getProjectsByTag(tag: string): Project[] {
  if (tag === 'all') return projects;
  return projects.filter(p => p.tags.includes(tag));
}