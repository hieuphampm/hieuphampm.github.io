export interface NavItem {
  id: string
  label: string
  href: string
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  location?: string
  isCurrent?: boolean
  bullets: string[]
  tags: string[]
}

export interface EducationItem {
  id: string
  institution: string
  program: string
  period: string
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  description: string
  highlights: string[]
  githubUrl: string
  liveUrl?: string
  tags: string[]
}

export interface BenchmarkDatum {
  model: string
  shortLabel: string
  score: number
  baseline: number
  metricLabel: string
  context: string
  [key: string]: unknown
}

export interface PipelineDetail {
  id: string
  title: string
  organization: string
  metric: string
  summary: string
  stages: string[]
  stack: string[]
}

export const PROFILE = {
  name: "Phuoc Minh Hieu PHAM",
  shortName: "Hieu PHAM",
  role: "Applied AI Engineer",
  status: "Applied AI Engineer @ Thẩm Mỹ Viện Ngọc Dung",
  subtitle:
    "Applied AI Engineer · Speech AI (ASR), LLM Serving (vLLM) & Computer Vision",
  affiliation:
    "University of Management and Technology HCMC · ex-Motorola Solutions",
  location: "Ho Chi Minh City, Vietnam",
  email: "hieuphamminh976@gmail.com",
  avatar: "Images/ava.jpg",
  socials: {
    email: "mailto:hieuphamminh976@gmail.com",
    scholar:
      "https://scholar.google.com/citations?hl=en&user=mTX8xQoAAAAJ&sortby=title&view_op=list_works&gmla=AKzYXQ2fmbAgCGHgizt4ntdH3kLG02cqaBUnq-ivP7CFdstEjoz4MOOl2VRKZ9ZB80zUF21pzdLq_ifsKhp_Ypwd",
    github: "https://github.com/hieuphampm",
    linkedin: "https://www.linkedin.com/in/hieupham976/",
  },
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "analytics", label: "Benchmarks", href: "#analytics" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "publications", label: "Publications", href: "#publications" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
]

export const TYPEWRITER_ROLES = [
  { text: "Applied AI Engineer", deleteAfter: true, pauseAfter: 2000 },
  {
    text: "Speech AI (ASR) & Local LLM Serving (vLLM)",
    deleteAfter: true,
    pauseAfter: 2000,
  },
  {
    text: "End-to-End GPU Deployment & Computer Vision",
    deleteAfter: true,
    pauseAfter: 2000,
  },
  {
    text: "First-Author AI Researcher (DCEST 2026)",
    deleteAfter: true,
    pauseAfter: 2000,
  },
]

export const TECH_STACK = [
  "Python",
  "PyTorch",
  "Speech AI (ASR)",
  "ChunkFormer",
  "vLLM",
  "Local LLMs",
  "Qwen3.8-27B",
  "OpenAI-compatible APIs",
  "Prompt Engineering",
  "Computer Vision",
  "OCR",
  "YOLOv8",
  "PARSeq",
  "Swin2SR",
  "Diffusion Models",
  "GPU Deployment",
]

export const ABOUT_PARAGRAPHS = [
  "I build and deploy end-to-end AI systems that run reliably in production—specializing in Vietnamese Speech Recognition (ASR) and local LLM serving under tight GPU budgets. With production engineering experience in ASR and LLM inference, a Data Science internship at Motorola Solutions, and a First-Author publication (DCEST 2026), I bridge research-grade modeling with real-world deployment.",
  "Production Speech & LLM Pipeline (Ngoc Dung): I own end-to-end Vietnamese long-form ASR (fine-tuned ChunkFormer reaching 16% WER) deployed as a GPU-backed API, paired with Qwen3.8-27B served via vLLM (OpenAI-compatible endpoint) for automated transcript correction and downstream CRM/ERP integration.",
  "Computer Vision & Generative AI (Motorola Solutions): Curated a 4,900-sample dataset to train a 99%-accuracy CNN classifier, and optimized a Diffusion model within strict edge-like memory constraints (24GB VRAM) to synthesize high-fidelity data and mitigate class imbalance.",
  "First-Author Deep Learning Research (UMT | DCEST 2026): Led a multi-task ALPR architecture integrating YOLOv8, MobileNetV3, Swin2SR, and PARSeq, achieving 96.07% character-level accuracy. Open to connecting with AI/ML engineers, researchers, and hiring leaders building high-impact Speech AI, efficient LLM serving, and production AI systems.",
]

export const CORE_SKILLS = [
  "Speech AI (ASR)",
  "ChunkFormer",
  "vLLM",
  "Local LLMs",
  "Prompt Engineering",
  "OpenAI-compatible APIs",
  "PyTorch",
  "YOLOv8 & PARSeq",
  "Diffusion Models",
  "GPU Deployment",
]

export const MODEL_BENCHMARKS: BenchmarkDatum[] = [
  {
    model: "Motorola CNN",
    shortLabel: "CNN Classifier",
    score: 99.0,
    baseline: 91.5,
    metricLabel: "99.0% Accuracy (4,900-sample dataset)",
    context: "Motorola Solutions · Diffusion-balanced dataset (24GB VRAM)",
  },
  {
    model: "ALPR Multi-Task",
    shortLabel: "ALPR System",
    score: 96.07,
    baseline: 88.4,
    metricLabel: "96.07% Character Accuracy",
    context: "DCEST 2026 · YOLOv8 + MobileNetV3 + Swin2SR + PARSeq",
  },
  {
    model: "VN ASR (1-WER)",
    shortLabel: "ChunkFormer ASR",
    score: 84.0,
    baseline: 74.0,
    metricLabel: "84.0% Word Accuracy (16% WER)",
    context: "Thẩm Mỹ Viện Ngọc Dung · Long-form Vietnamese ASR + vLLM",
  },
]

export const RADAR_METRICS = [
  { key: "cv", label: "Computer Vision" },
  { key: "asr", label: "Speech / ASR" },
  { key: "llm", label: "LLMs & vLLM" },
  { key: "genai", label: "Generative AI" },
  { key: "dl", label: "Deep Learning" },
  { key: "deploy", label: "GPU Serving" },
]

export const RADAR_SERIES = [
  {
    label: "Production Engineering",
    values: {
      cv: 94,
      asr: 95,
      llm: 92,
      genai: 85,
      dl: 95,
      deploy: 94,
    },
  },
  {
    label: "Applied Research",
    values: {
      cv: 96,
      asr: 90,
      llm: 86,
      genai: 90,
      dl: 96,
      deploy: 84,
    },
  },
]

export const PIPELINE_DEEP_DIVES: PipelineDetail[] = [
  {
    id: "asr-llm",
    title: "Vietnamese ASR + vLLM",
    organization: "Thẩm Mỹ Viện Ngọc Dung",
    metric: "16% WER · CRM/ERP GPU API",
    summary:
      "End-to-end production Vietnamese Speech Recognition and local LLM post-processing pipeline powering automated transcript correction and downstream CRM/ERP workflows.",
    stages: [
      "Domain-specific Vietnamese data curation & annotation",
      "Fine-tuned ChunkFormer long-form ASR (16% WER)",
      "Low-latency GPU-backed REST inference API",
      "Qwen3.8-27B via vLLM OpenAI-compatible endpoint for CRM/ERP",
    ],
    stack: ["ChunkFormer", "vLLM", "Qwen3.8-27B", "Local LLMs", "GPU API"],
  },
  {
    id: "alpr",
    title: "Multi-Task ALPR",
    organization: "UMT University HCMC · DCEST 2026 First Author",
    metric: "96.07% Character-Level Accuracy",
    summary:
      "Adaptive Vietnamese license plate recognition and retrieval framework engineered with full data pipelines, ablation studies, and multi-task deep learning.",
    stages: [
      "Data collection, annotation & augmentation pipeline",
      "YOLOv8 plate detection & MobileNetV3 routing",
      "Swin2SR super-resolution restoration for degraded plates",
      "PARSeq sequence recognition & retrieval (96.07% char acc)",
    ],
    stack: ["YOLOv8", "MobileNetV3", "Swin2SR", "PARSeq", "Multi-Task DL"],
  },
  {
    id: "diffusion-cv",
    title: "Diffusion CV Augmentation",
    organization: "Motorola Solutions · Ho Chi Minh City",
    metric: "99.0% CNN Accuracy · 4,900 Samples · 24GB VRAM",
    summary:
      "Curated 4,900-sample training/validation datasets and optimized Diffusion models under strict edge-like 24GB VRAM constraints to mitigate data bias and class imbalance.",
    stages: [
      "4,900-sample dataset curation & imbalance audit",
      "Edge-constrained Diffusion synthesis (24GB VRAM)",
      "High-fidelity minority-class data augmentation",
      "CNN classifier training & evaluation (99% accuracy)",
    ],
    stack: ["Diffusion Models", "CNNs", "Generative AI", "PyTorch", "24GB VRAM"],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nd-fulltime",
    role: "AI Engineer",
    company: "Thẩm Mỹ Viện Ngọc Dung",
    period: "Oct 2026 – Present",
    location: "Ho Chi Minh City, Vietnam",
    isCurrent: true,
    bullets: [
      "Own end-to-end production Vietnamese Speech Recognition (ASR) and local LLM post-processing pipelines powering downstream CRM/ERP workflows.",
      "Optimize GPU-backed ASR and vLLM inference services, maintaining reliable, low-latency OpenAI-compatible APIs for internal systems.",
      "Build and maintain data curation, annotation, and evaluation workflows to continuously improve transcription accuracy on domain-specific Vietnamese terminology.",
      "Partner with engineering and business stakeholders to translate raw voice transcripts into structured operational data.",
    ],
    tags: ["Speech AI (ASR)", "Local LLMs", "vLLM", "OpenAI-compatible APIs", "CRM/ERP"],
  },
  {
    id: "nd-initial",
    role: "AI Engineer",
    company: "Thẩm Mỹ Viện Ngọc Dung",
    period: "Aug 2026 – Oct 2026",
    location: "Ho Chi Minh City, Vietnam",
    bullets: [
      "Fine-tuned ChunkFormer for long-form Vietnamese speech recognition, achieving 16% WER on the test set.",
      "Deployed the ASR model on a GPU server and exposed it as a production-ready API for internal system integration.",
      "Served Qwen3.8-27B with vLLM via an OpenAI-compatible API endpoint to post-process and correct raw ASR transcripts.",
      "Converted to a Full-Time AI Engineer role after 3 months based on production delivery.",
    ],
    tags: [
      "ChunkFormer",
      "vLLM",
      "Qwen3.8-27B",
      "ASR",
      "GPU Deployment",
    ],
  },
  {
    id: "umt-researcher",
    role: "Undergraduate Student Researcher",
    company: "UMT University HCMC",
    period: "Oct 2025 – Mar 2026",
    location: "Ho Chi Minh City, Vietnam",
    bullets: [
      "Designed and optimized a multi-task deep learning architecture integrating YOLOv8, MobileNetV3, Swin2SR, and PARSeq for Automatic License Plate Recognition (ALPR), achieving 96.07% character-level accuracy.",
      "Led research execution as Team Lead and First Author, owning experimental design, ablation studies, model optimization, and paper publication (DCEST 2026).",
      "Built end-to-end AI data pipelines covering data collection, annotation, preprocessing, augmentation, and dataset management for robust real-world ALPR training.",
    ],
    tags: [
      "Deep Learning",
      "Computer Vision",
      "YOLOv8",
      "MobileNetV3",
      "Swin2SR",
      "PARSeq",
    ],
  },
  {
    id: "motorola-intern",
    role: "Data Science Intern",
    company: "Motorola Solutions",
    period: "Sep 2025 – Dec 2025",
    location: "Ho Chi Minh City, Vietnam",
    bullets: [
      "Curated and maintained high-quality training and validation datasets of 4,900 samples, developing a CNN-based classifier achieving 99% accuracy.",
      "Applied Generative AI to mitigate data bias and class imbalance, optimizing a Diffusion model within strict edge-like memory constraints (24GB VRAM) to synthesize high-fidelity training data.",
    ],
    tags: [
      "Computer Vision",
      "CNNs",
      "Diffusion Models",
      "Generative AI",
      "24GB VRAM",
      "Data Curation",
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    id: "umt-bachelor",
    institution: "University of Management and Technology HCMC",
    program: "Bachelor's degree, Information Technology",
    period: "Sep 2022 – Jun 2026",
  },
  {
    id: "unj-fellowship",
    institution: "Universitas Negeri Jakarta",
    program: "The Industrial Immersion Camp: Global Citizen Fellowship",
    period: "Jun 2025",
  },
]

export const PUBLICATION = {
  title:
    "Building an Adaptive Vietnamese License Plate Recognition and Retrieval System using Multi-Task Deep Learning",
  authors: [
    { name: "Pham Phuoc Minh Hieu", isFirstAuthor: true },
    { name: "Cao Sy Sieu", isFirstAuthor: false },
    { name: "Huynh Le Phu Trung", isFirstAuthor: false },
  ],
  venue: "DCEST 2026",
  year: "2026",
  roleNote: "Team Lead & First Author",
  abstract:
    "Automatic License Plate Recognition (ALPR) is an essential component of intelligent transportation, yet its performance is often significantly degraded by real-world image distortions and regional plate format complexities. This research addresses these challenges by proposing a highly adaptive, multi-task deep learning framework specifically designed for the Vietnamese license plate context — uniting YOLOv8 detection, MobileNetV3 classification, Swin2SR super-resolution, and PARSeq recognition to reach 96.07% character-level accuracy.",
  pdfUrl:
    "https://zenodo.org/records/19471924?token=eyJhbGciOiJIUzUxMiJ9.eyJpZCI6ImY5OWU1ZDUxLWFmZDQtNDM5Yi1iMjg1LWViNGQ3ZTQxNTNjZiIsImRhdGEiOnt9LCJyYW5kb20iOiJjOTI3MGEwMzE5NDVkY2YxZjhjNjY4NmVkZmViMGMwOSJ9.WWc4DUIVOAdV1zt5wEiWpIWJo0dbZmcYgi-Tb1v9ndd75rIyH5xZ0mjU5jzOkgvlKzSJrOCddoqv_XKgtIdXcA",
  tags: ["YOLOv8", "MobileNetV3", "Swin2SR", "PARSeq", "96.07% Char Acc"],
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: "noctra-ecosystem",
    title: "NOCTRA Ecosystem — Privacy-First AI & MCP Platform",
    category: "AI Agents & MCP",
    description:
      "Privacy-first AI ecosystem featuring NOCTRA AI for Android chat, NOCTRA STUDIO desktop AI agent & MCP platform (Tauri 2, Rust, SQLite), custom Skills, browser automation, and SSH server workflows.",
    highlights: [
      "NOCTRA AI (Android) & NOCTRA STUDIO (Desktop MCP)",
      "Custom Agents, Skills, Browser & SSH Automation",
    ],
    liveUrl: "https://noctra-green.vercel.app/",
    githubUrl: "https://github.com/hieuphampm/Noctra",
    tags: ["AI Agents", "MCP", "Tauri 2", "Rust", "SQLite", "Android"],
  },
  {
    id: "outpainting-alpr",
    title: "Outpainting for License Plate Data Augmentation",
    category: "Generative CV",
    description:
      "Employs image outpainting with deep generative models to predict and synthesize realistic scene extensions beyond the original canvas while preserving lighting, texture, and structural consistency for license plate datasets.",
    highlights: ["Context-aware outpainting", "Lighting & texture consistency"],
    githubUrl:
      "https://github.com/hieuphampm/Outpainting-for-License-Plate-Data-Augmentation",
    tags: ["Diffusion", "Image Outpainting", "Data Augmentation", "PyTorch"],
  },
  {
    id: "vehicle-orientation",
    title: "Vehicle Orientation Classification System",
    category: "Computer Vision",
    description:
      "Deep learning pipeline engineered to automatically detect and classify vehicle viewing orientation from traffic and surveillance imagery for downstream intelligent transport analytics.",
    highlights: ["Multi-angle orientation inference", "End-to-end DL pipeline"],
    githubUrl:
      "https://github.com/hieuphampm/Vehicle-Orientation-Classification-System",
    tags: ["Deep Learning", "CNNs", "Computer Vision", "Classification"],
  },
  {
    id: "face-recognition",
    title: "Face Recognition using Metric Learning",
    category: "Representation Learning",
    description:
      "Metric learning framework trained with Triplet Loss to project facial identities into a compact, discriminative embedding space where same-identity faces cluster tightly for accurate matching.",
    highlights: ["Triplet Loss embeddings", "Similarity-based verification"],
    githubUrl:
      "https://github.com/hieuphampm/Face_Recognition_using_Metric_Learning",
    tags: ["Metric Learning", "Triplet Loss", "Embeddings", "PyTorch"],
  },
]
