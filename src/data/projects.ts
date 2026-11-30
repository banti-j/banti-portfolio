// src/data/projects.ts
// Source: Resume PDF + GitHub repositories (banti-j)

export type ProjectCategory = 
  | 'All Projects'
  | 'AI & Generative AI'
  | 'Full-Stack'
  | 'Java'
  | 'Web Development'
  | 'Academic Research';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<ProjectCategory, 'All Projects'>[];
  featured: boolean;
  priority: 'high' | 'medium' | 'low';
  tech: string[];
  features: string[];
  github?: string;
  liveDemo?: string;
  image?: string;
  hasScreenshots: boolean;
  status: 'completed' | 'in-progress' | 'academic';
  highlights?: string[];
  architecture?: {
    steps: string[];
    description: string;
  };
}

export const projectCategories: ProjectCategory[] = [
  'All Projects',
  'AI & Generative AI',
  'Full-Stack',
  'Java',
  'Web Development',
  'Academic Research',
];

export const projects: Project[] = [
  // ── FEATURED PROJECT 1 ──
  {
    id: 'medical-prescription-ocr',
    title: 'Medical Prescription OCR & LLM Review',
    shortDescription:
      'AI-powered prescription analysis system that extracts and structures medical information from prescription images using an OCR + LLM pipeline.',
    fullDescription: `An end-to-end AI pipeline for extracting structured medical data from handwritten and printed prescription images. 
    The system combines computer vision preprocessing, OCR text extraction, and LLM-based structured extraction with 
    a human-in-the-loop review workflow. Built for research and educational purposes — not for clinical use.`,
    category: ['AI & Generative AI', 'Full-Stack'],
    featured: true,
    priority: 'high',
    tech: ['Python', 'FastAPI', 'EasyOCR', 'OpenCV', 'Gemini API', 'React', 'Pydantic', 'SQLAlchemy', 'SQLite', 'Pytest'],
    features: [
      'Prescription image upload (JPG/PNG)',
      'Image preprocessing: grayscale, denoising, thresholding (OpenCV)',
      'OCR text extraction via EasyOCR',
      'Structured LLM extraction (patient info, medication, dosage, frequency, route, duration)',
      'Pydantic schema validation',
      'SQLite persistence with SQLAlchemy',
      'Metadata tracking (model, latency, prompt template, timestamp)',
      'Human-in-the-loop review: approve, edit, reject',
      'JSON and CSV export',
      'React frontend interface',
      'Pytest coverage for upload, OCR, extraction, review and export flows',
    ],
    architecture: {
      steps: [
        'Upload prescription image',
        'OpenCV preprocessing (grayscale → denoise → threshold)',
        'EasyOCR text extraction',
        'Gemini API LLM structured extraction',
        'Pydantic schema validation',
        'SQLite storage via SQLAlchemy',
        'Human review (approve/edit/reject)',
        'JSON / CSV export',
      ],
      description: 'Full pipeline from image to validated structured medical data with human oversight.',
    },
    github: 'https://github.com/banti-j/medical-prescription-ocr-llm-review',
    hasScreenshots: false,
    status: 'completed',
    highlights: [
      'OCR + LLM pipeline for medical document processing',
      'Human-in-the-loop review workflow',
      'Full test coverage with Pytest',
    ],
  },

  // ── FEATURED PROJECT 2 ──
  {
    id: 'ai-knowledge-assistant',
    title: 'AI Knowledge Assistant (RAG)',
    shortDescription:
      'Retrieval-Augmented Generation assistant that lets users upload documents and ask natural-language questions, answered by a local LLM.',
    fullDescription: `A full-stack RAG application enabling users to upload documents (PDF, DOCX, TXT, CSV, Markdown) and query them 
    using natural language. The system uses ChromaDB for vector storage, Ollama for local LLM inference, and LangChain 
    for orchestration — with citation-based answers, multi-turn chat, and export capabilities.`,
    category: ['AI & Generative AI', 'Full-Stack'],
    featured: true,
    priority: 'high',
    tech: ['Python', 'FastAPI', 'LangChain', 'Ollama', 'ChromaDB', 'Next.js', 'TypeScript', 'REST API'],
    features: [
      'Document upload: PDF, DOCX, TXT, CSV, Markdown',
      'Document parsing and chunking',
      'Embedding generation',
      'ChromaDB vector storage',
      'Similarity search and context retrieval',
      'Local LLM inference (Ollama)',
      'Citation-based answers',
      'Multi-turn conversations',
      'Persistent chat history',
      'Evaluation metrics: grounding score, retrieval latency',
      'Export to PDF, DOCX, Excel',
      'REST APIs with FastAPI',
      'Responsive Next.js frontend',
      'Dark / light theme',
    ],
    architecture: {
      steps: [
        'Document upload',
        'Parsing & chunking',
        'Embedding generation',
        'ChromaDB vector storage',
        'Context retrieval (similarity search)',
        'Ollama local LLM inference',
        'Citation-based answer generation',
        'Next.js responsive UI',
      ],
      description: 'Privacy-first RAG system using local LLM — no external API calls for inference.',
    },
    github: 'https://github.com/banti-j/AI-Knowledge-Assistant',
    hasScreenshots: false,
    status: 'completed',
    highlights: [
      'Local LLM inference — no data leaves your machine',
      'Multi-format document support',
      'Citation-backed answers with evaluation metrics',
    ],
  },

  // ── FEATURED PROJECT 3 (Academic) ──
  {
    id: 'digital-watermarking',
    title: 'Bit-Matching Based Digital Watermarking',
    shortDescription:
      'Final-year academic project: LSB pair-based bit-matching watermarking system for digital image copyright protection.',
    fullDescription: `A MATLAB-based digital watermarking research project implementing Least Significant Bit (LSB) pair-based 
    bit-matching for robust digital image copyright protection. Evaluated using industry-standard image quality metrics.`,
    category: ['Academic Research'],
    featured: true,
    priority: 'high',
    tech: ['MATLAB', 'Digital Image Processing', 'LSB Watermarking'],
    features: [
      'LSB pair-based bit-matching algorithm',
      'Watermark embedding and extraction',
      'Image copyright protection',
      'Evaluation using PSNR, MSE, NC and SSIM metrics',
      'Normalized Correlation (NC) ≥ 0.966 achieved',
    ],
    architecture: {
      steps: [
        'Input cover image',
        'LSB pair identification',
        'Bit-matching watermark embedding',
        'Watermarked image output',
        'Watermark extraction',
        'Quality evaluation (PSNR, MSE, NC, SSIM)',
      ],
      description: 'Academic research on robust digital watermarking for image copyright protection.',
    },
    hasScreenshots: false,
    status: 'academic',
    highlights: [
      'NC ≥ 0.966 (high extraction accuracy)',
      'Final-year B.Tech ECE project',
      'Evaluated with PSNR, MSE, NC, SSIM',
    ],
  },

  // ── ADDITIONAL PROJECTS ──
  {
    id: 'airline-management-system',
    title: 'Airline Management System',
    shortDescription: 'Desktop-based airline reservation and booking system built using Java Swing and MySQL.',
    fullDescription: `A desktop-based airline reservation and booking system built using Java Swing and MySQL. 
    Supports flight booking, customer records, and journey detail management.`,
    category: ['Java', 'Full-Stack'],
    featured: false,
    priority: 'medium',
    tech: ['Java', 'Java Swing', 'MySQL', 'JDBC'],
    features: [
      'Flight booking & reservation',
      'Customer records management',
      'Journey detail management',
      'MySQL database integration via JDBC',
    ],
    architecture: {
      steps: ['Java Swing Desktop UI', 'JDBC Connector', 'MySQL Database'],
      description: 'Three-layer desktop application connecting Java Swing forms to MySQL via JDBC.',
    },
    github: 'https://github.com/banti-j/Airline-Management-System-Java-SQL',
    hasScreenshots: false,
    status: 'completed',
  },

  {
    id: 'hotel-management-system',
    title: 'Hotel Management System',
    shortDescription: 'Desktop-based Hotel Management System built using Java Swing, JDBC, and MySQL.',
    fullDescription: `A desktop-based Hotel Management System built using Java Swing, JDBC, and MySQL. 
    Includes customer management, room booking, employee records, check-in/check-out, and a reception dashboard using JTable and DbUtils.`,
    category: ['Java'],
    featured: false,
    priority: 'medium',
    tech: ['Java', 'Java Swing', 'JDBC', 'MySQL', 'JTable'],
    features: [
      'Customer management & room booking',
      'Employee records & reception dashboard',
      'Check-in / check-out workflows',
      'JTable & DbUtils data display with MySQL',
    ],
    architecture: {
      steps: ['Java Swing Reception UI', 'JTable / DbUtils', 'JDBC', 'MySQL Database'],
      description: 'Java Swing desktop automation system backed by MySQL.',
    },
    github: 'https://github.com/banti-j/Hotel-Management-System',
    hasScreenshots: false,
    status: 'completed',
  },

  {
    id: 'edu-hub',
    title: 'Edu Hub Project',
    shortDescription: 'Responsive frontend educational platform built with HTML, CSS, and JavaScript.',
    fullDescription: 'HTML & CSS Edu Hub is a responsive frontend web project designed to provide an educational platform with a clean and user-friendly interface.',
    category: ['Web Development'],
    featured: false,
    priority: 'medium',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    features: ['Clean educational UI', 'Responsive layout', 'Interactive JS navigation'],
    github: 'https://github.com/banti-j/Edu_Hub_Project',
    hasScreenshots: false,
    status: 'completed',
  },

  {
    id: 'weather-app',
    title: 'Weather App',
    shortDescription: 'Real-time weather application fetching live forecasts via OpenWeatherMap API.',
    fullDescription: 'A responsive weather application built using HTML, CSS, and JavaScript that fetches real-time weather data using OpenWeatherMap API.',
    category: ['Web Development'],
    featured: false,
    priority: 'low',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeatherMap API'],
    features: ['Search weather by city', 'Temperature, humidity & wind speed', 'Dynamic weather icons', 'Responsive UI'],
    github: 'https://github.com/banti-j/Weather-app',
    hasScreenshots: false,
    status: 'completed',
  },

  {
    id: 'css-gradient-generator',
    title: 'CSS Gradient Generator',
    shortDescription: 'Interactive CSS Gradient Generator with random gradient generation and one-click CSS copy.',
    fullDescription: 'An interactive CSS Gradient Generator built with HTML, CSS, and JavaScript. Generates random gradients dynamically and allows users to copy the CSS code with one click.',
    category: ['Web Development'],
    featured: false,
    priority: 'low',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    features: ['Dynamic random gradient generation', 'Live gradient preview', 'One-click CSS code copy'],
    github: 'https://github.com/banti-j/css-gradient-generator',
    hasScreenshots: false,
    status: 'completed',
  },
];
