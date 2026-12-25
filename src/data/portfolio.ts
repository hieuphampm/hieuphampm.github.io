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
  isCurrent?: boolean
  bullets: string[]
  tags: string[]
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  description: string
  highlights: string[]
  githubUrl: string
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
  role: "AI Engineer",
  status: "AI Engineer @ Ngoc Dung Aesthetic",
  subtitle: "AI Engineer · Information Technology (Data Science)",
  affiliation: "University of Management and Technology HCMC",
  location: "Ho Chi Minh City, 70000, Vietnam",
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
  { text: "AI Engineer", deleteAfter: true, pauseAfter: 2000 },
  { text: "Vietnamese ASR & vLLM Systems", deleteAfter: true, pauseAfter: 2000 },
  { text: "Computer Vision Researcher", deleteAfter: true, pauseAfter: 2000 },
  { text: "Full-Lifecycle Deep Learning", deleteAfter: true, pauseAfter: 2000 },
]

export const TECH_STACK = [
  "Python",
  "PyTorch",
  "Transformers",
  "vLLM",
  "ChunkFormer",
  "Qwen3.8-27B",
  "ASR",
  "NLP",
  "LLMs",
  "Computer Vision",
  "YOLOv8",
  "PARSeq",
  "Swin2SR",
  "Diffusion Models",
  "GPU Deployment",
]

export const ABOUT_PARAGRAPHS = [
  "I'm an AI Engineer and Information Technology graduate (Data Science) from the University of Management and Technology HCMC, with hands-on experience in Computer Vision, Speech Recognition, and Deep Learning systems.",
  "Currently, I work at Ngoc Dung Aesthetic Company Limited, where I fine-tuned ChunkFormer for long-form Vietnamese speech recognition (16% WER), deployed it as a GPU-backed API, and serve an LLM with vLLM to post-process and correct transcripts.",
  "Before that, I led undergraduate research on an Automatic License Plate Recognition system combining YOLOv8, MobileNetV3, Swin2SR, and PARSeq, reaching 96.07% character-level accuracy. I was Team Lead and First Author of the resulting publication. At Motorola Solutions, I built a CNN classifier with 99% accuracy and used diffusion models to address data bias and class imbalance within a 24GB VRAM budget.",
  "I enjoy the full lifecycle of AI work: data collection and annotation, model experimentation, optimization, and deployment. In my spare time, I study new models to understand how they behave and how to make them better.",
]

export const CORE_SKILLS = [
  "Python",
  "PyTorch",
  "Transformers",
  "vLLM",
  "ASR",
  "NLP",
  "YOLOv8",
  "Computer Vision",
  "Diffusion Models",
  "GPU Serving",
]

export const MODEL_BENCHMARKS: BenchmarkDatum[] = [
  {
    model: "Motorola CNN",
    shortLabel: "CNN Classifier",
    score: 99.0,
    baseline: 91.5,
    metricLabel: "99.0% Classification Accuracy",
    context: "Motorola Solutions R&D · Diffusion-balanced dataset (24GB VRAM)",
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
    context: "Ngoc Dung Aesthetic · Fine-tuned long-form Vietnamese ASR + vLLM",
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
      llm: 90,
      genai: 84,
      dl: 95,
      deploy: 92,
    },
  },
  {
    label: "Applied Research",
    values: {
      cv: 96,
      asr: 89,
      llm: 85,
      genai: 90,
      dl: 96,
      deploy: 82,
    },
  },
]

export const PIPELINE_DEEP_DIVES: PipelineDetail[] = [
  {
    id: "asr-llm",
    title: "Vietnamese ASR + vLLM",
    organization: "Ngoc Dung Aesthetic Company Limited",
    metric: "16% WER · OpenAI-compatible GPU API",
    summary:
      "End-to-end production audio intelligence pipeline combining fine-tuned long-form Vietnamese speech recognition with LLM transcript post-processing and domain correction.",
    stages: [
      "Long-form audio ingestion & segmentation",
      "Fine-tuned ChunkFormer Vietnamese ASR (16% WER)",
      "GPU-backed REST inference API deployment",
      "Qwen3.8-27B served via vLLM for transcript correction",
    ],
    stack: ["ChunkFormer", "vLLM", "Qwen3.8-27B", "PyTorch", "GPU API"],
  },
  {
    id: "alpr",
    title: "Multi-Task ALPR",
    organization: "UMT HCMC · DCEST 2026 First Author",
    metric: "96.07% Character-Level Accuracy",
    summary:
      "Adaptive Vietnamese license plate recognition and retrieval framework engineered to remain resilient under real-world motion blur, low resolution, and diverse plate formats.",
    stages: [
      "YOLOv8 plate detection & localization",
      "MobileNetV3 multi-task classification & routing",
      "Swin2SR super-resolution restoration for degraded plates",
      "PARSeq sequence recognition & retrieval",
    ],
    stack: ["YOLOv8", "MobileNetV3", "Swin2SR", "PARSeq", "Multi-Task DL"],
  },
  {
    id: "diffusion-cv",
    title: "Diffusion CV Augmentation",
    organization: "Motorola Solutions R&D Center Vietnam",
    metric: "99.0% Classifier Accuracy · 24GB VRAM",
    summary:
      "Computer Vision classification and generative data synthesis workflow addressing real-world class imbalance and data bias within strict single-GPU memory constraints.",
    stages: [
      "Data curation & class-imbalance audit",
      "Diffusion & GAN synthetic sample generation (24GB VRAM)",
      "CNN & Transformer architecture training",
      "Production benchmark evaluation (99% accuracy)",
    ],
    stack: ["Diffusion Models", "GANs", "CNNs", "Transformers", "PyTorch"],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nd-fulltime",
    role: "AI Engineer",
    company: "NGOC DUNG AESTHETIC COMPANY LIMITED",
    period: "Oct 2026 – Present",
    isCurrent: true,
    bullets: [
      "Transitioned to a full-time role, taking ownership of the end-to-end ASR and LLM post-processing pipeline in production.",
      "Continuing to develop and optimize NLP and audio processing models to enhance business operations.",
    ],
    tags: ["ASR", "LLMs", "vLLM", "NLP", "AI"],
  },
  {
    id: "nd-intern",
    role: "AI Engineer Intern",
    company: "NGOC DUNG AESTHETIC COMPANY LIMITED",
    period: "Aug 2026 – Oct 2026",
    bullets: [
      "Fine-tuned ChunkFormer for long-form speech recognition on Vietnamese, reaching 16% WER on the test set.",
      "Deployed the ASR model on a GPU server and exposed it as an API for the system.",
      "Served Qwen3.8-27B with vLLM for post-processing and correcting transcripts, using an OpenAI-compatible API endpoint.",
    ],
    tags: [
      "ChunkFormer",
      "vLLM",
      "Qwen3.8-27B",
      "ASR",
      "NLP",
      "GPU Deployment",
    ],
  },
  {
    id: "umt-researcher",
    role: "Undergraduate Researcher",
    company: "University of Management and Technology HCMC",
    period: "Oct 2025 – Mar 2026",
    bullets: [
      "Designed and optimized multi-task deep learning architecture (YOLOv8, MobileNetV3, Swin2SR, PARSeq) for ALPR system, achieving 96.07% character accuracy.",
      "Served as team lead and first author, coordinating research activities while leading model development, experimentation, and result analysis.",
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
    company: "Motorola Solutions R&D Center Vietnam",
    period: "Sep 2025 – Dec 2025",
    bullets: [
      "Developed and optimized end-to-end Computer Vision pipelines, covering data engineering, model architecture design (CNNs, Transformers), and performance evaluation for real-world classification and image generation tasks.",
      "Implemented Generative AI solutions (Diffusion Models, GANs) for advanced data augmentation and image synthesis, addressing data scarcity and class imbalance in production datasets.",
    ],
    tags: [
      "Computer Vision",
      "CNNs",
      "Transformers",
      "Diffusion Models",
      "GANs",
      "Data Augmentation",
    ],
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
