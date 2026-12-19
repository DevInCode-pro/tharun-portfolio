// Centralized portfolio data for Tharun Dev.
// Edit any text, link, project, or certificate here without touching UI components.

export type CertificateCategory =
  | "GenAI & LLMs"
  | "Programming & Cloud"
  | "Multilingual";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  date?: string;
  credentialId?: string;
  details?: string;
  // Leave undefined to hide the Verify button until an exact Credly URL is added.
  verifyUrl?: string;
  // Marks the 6 default cards shown before clicking "Show all 23".
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  status: string;
  problem: string;
  built: string;
  stack: string[];
  // Image saved inside /public/projects/ once uploaded (optional so missing files never 404).
  imagePath?: string;
  imageAlt: string;
  githubUrl?: string;
}

export const PROFILE = {
  name: "Tharun Dev",
  firstName: "Tharun Dev",
  avatarPath: "/avatar.png",
  rotatingWords: ["solve", "build", "break", "ship"],
  heroSubtitle:
    "AI & Data Science student at CIT Chennai. I love algorithms, IoT, and building things that actually work. Looking for internships and collabs.",
  location: "Chennai, India",
  email: "d.tharundev@gmail.com",
  resumePath: "/resume.pdf",
  education: {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "Chennai Institute of Technology (CIT), Chennai",
    years: "2026–2030 (expected)",
    coe: "Member of the Cloud Computing Centre of Excellence (CoE)",
  },
  aboutParagraphs: [
    "I'm a first-year B.Tech AI & Data Science student at Chennai Institute of Technology (CIT), Chennai (2026–2030 expected), and a member of the Cloud Computing Centre of Excellence (CoE). Most of my week goes into solving algorithmic problems in C++17 and Python 3 and turning small ideas into working prototypes.",
    "Outside core CS, I enjoy building hands-on IoT hardware with teammates and learning how modern AI tools fit into real software. I've also completed Dakshina Bharat Hindi Prachar Sabha examinations up to Visharad Uttarardh.",
  ],
  currentlyLine:
    "Currently: First-year B.Tech AI & DS at CIT Chennai · building problem-solving habits & IoT prototypes.",
  exploring: [
    "Cloud Computing",
    "ML basics",
    "LLM / RAG",
    "Agentic workflows",
  ],
  links: {
    github: "https://github.com/DevInCode-pro",
    linkedin: "https://www.linkedin.com/in/tharun-dev-d-aids",
    leetcode: "https://leetcode.com/u/THARUN_DEV_666/",
  },
} as const;

export const NUMBERS_STRIP = [
  {
    value: "2,064",
    label: "LeetCode rating",
    detail: "Knight badge",
    badgePath: "/badges/leetcode-knight.png",
  },
  {
    value: "Top 1.89%",
    label: "Global contest rank",
    detail: "Dec 2026",
  },
  {
    value: "50+ days",
    label: "Daily coding streak",
    detail: "Consistency badge",
    badgePath: "/badges/leetcode-50-days.png",
  },
  {
    value: "3",
    label: "Core projects",
    detail: "DSA · IoT · Hardware",
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "leetcode-journey",
    title: "Leetcode-Journey",
    status: "Active open source",
    problem:
      "Keeping algorithmic solutions organized with time/space notes and automated checks.",
    built:
      "A clean repository of accepted LeetCode solutions in C++17 and Python 3, paired with complexity metadata, optimization notes, and automated GitHub CI checks.",
    stack: ["C++17", "Python 3", "GitHub CI", "DSA"],
    imagePath: "/projects/leetcode-journey.png",
    imageAlt: "Screenshot of the Leetcode-Journey repository",
    githubUrl: "https://github.com/DevInCode-pro/Leetcode-Journey",
  },
  {
    id: "manhole-tilt-detection",
    title: "Manhole Cover Tilt Detection",
    status: "Ongoing IoT R&D",
    problem:
      "Displaced or tilted drainage manhole covers create serious street safety hazards when unnoticed.",
    built:
      "Working with a team on an IoT detection system—currently in the problem-study and sensor alert design stage for spotting tilted covers early.",
    stack: ["IoT", "Tilt Sensors", "Embedded Design", "Team R&D"],
    imagePath: "/projects/manhole-tilt.jpg",
    imageAlt: "Manhole cover tilt detection IoT hardware prototype",
  },
  {
    id: "smart-dustbin",
    title: "Smart Dustbin",
    status: "Completed prototype",
    problem:
      "Standard bins require physical contact and don't automate lid opening for everyday hygiene.",
    built:
      "A working hardware prototype using a proximity sensor and microcontroller-driven lid actuator for hands-free waste disposal.",
    stack: ["IoT Hardware", "Proximity Sensor", "Microcontroller"],
    imagePath: "/projects/smart-dustbin.jpg",
    imageAlt: "Photo of the Smart Dustbin IoT hardware prototype",
  },
];

export const SKILLS_GROUPS = [
  {
    group: "Core stack",
    items: ["C++17", "Python 3", "SQL", "Git", "GitHub"],
  },
] as const;

// All 23 deduplicated credentials (6 featured shown first, full list behind "Show all 23").
export const CERTIFICATES: CertificateItem[] = [
  // --- 6 Most Relevant (featured: true) ---
  {
    id: "aws-cloud-practitioner",
    title: "Cloud Practitioner Essentials",
    issuer: "AWS",
    category: "Programming & Cloud",
    featured: true,
  },
  {
    id: "mslearn-github-foundations",
    title: "GitHub Foundations",
    issuer: "Microsoft Learn",
    category: "Programming & Cloud",
    date: "Oct 19, 2026",
    details: "Learning Path · 8 modules (6h 44m): Copilot, Codespaces, CodeQL, GitHub Projects",
    verifyUrl: "https://learn.microsoft.com/en-us/users/tharundevd-5665/transcript",
    featured: true,
  },
  {
    id: "gcloud-intro-genai",
    title: "Introduction to Generative AI",
    issuer: "Google Cloud",
    category: "GenAI & LLMs",
    featured: true,
  },
  {
    id: "anthropic-ai-fluency-framework",
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    category: "GenAI & LLMs",
    featured: true,
  },
  {
    id: "cisco-cpp-1",
    title: "C++ Essentials 1",
    issuer: "Cisco Networking Academy / OpenEDG C++ Institute",
    category: "Programming & Cloud",
    date: "Sep 27, 2026",
    verifyUrl: "https://www.credly.com/badges/794b9d5d-8479-415b-99b0-13df54893cf1/public_url",
    featured: true,
  },
  {
    id: "cisco-python-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy / OpenEDG Python Institute",
    category: "Programming & Cloud",
    date: "Nov 06, 2026",
    verifyUrl: "https://www.credly.com/badges/c05abea8-b363-4f95-ad42-1df0d2cf07e7/public_url",
    featured: true,
  },

  // --- Remaining GenAI & LLMs ---
  {
    id: "anthropic-capabilities",
    title: "AI Fluency: AI Capabilities & Limitations",
    issuer: "Anthropic",
    category: "GenAI & LLMs",
  },
  {
    id: "anthropic-students",
    title: "AI Fluency for students",
    issuer: "Anthropic",
    category: "GenAI & LLMs",
  },
  {
    id: "anthropic-claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    category: "GenAI & LLMs",
  },
  {
    id: "openai-foundations",
    title: "AI Foundations",
    issuer: "OpenAI Academy",
    category: "GenAI & LLMs",
  },
  {
    id: "openai-applied",
    title: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    category: "GenAI & LLMs",
  },
  {
    id: "openai-college",
    title: "AI for College Students",
    issuer: "OpenAI Academy",
    category: "GenAI & LLMs",
  },
  {
    id: "gcloud-ai-principles",
    title: "Applying AI Principles with Google Cloud",
    issuer: "Google Cloud",
    category: "GenAI & LLMs",
  },
  {
    id: "gworkspace-gemini",
    title: "Google Workspace with Gemini: Foundations of Your AI Workflow",
    issuer: "Google Workspace",
    category: "GenAI & LLMs",
  },
  {
    id: "ibm-ai-fundamentals",
    title: "AI Fundamentals: Language and Vision in AI",
    issuer: "IBM SkillsBuild",
    category: "GenAI & LLMs",
    date: "Nov 06, 2026",
    verifyUrl: "https://www.credly.com/badges/24a95d6a-5ce7-4ef7-996d-b5c25fba5e58/public_url",
  },
  {
    id: "ibm-intro-llm",
    title: "Introduction to Large Language Models",
    issuer: "IBM SkillsBuild",
    category: "GenAI & LLMs",
    date: "Oct 21, 2026",
    credentialId: "ALM-COURSE_4058915",
  },
  {
    id: "ibm-prompting",
    title: "Mastering the Art of Prompting",
    issuer: "IBM SkillsBuild",
    category: "GenAI & LLMs",
    date: "Oct 21, 2026",
    credentialId: "ALM-COURSE_4058858",
  },
  {
    id: "ibm-watsonx-chatbot",
    title: "Lab: Create a chatbot with IBM watsonx Assistant",
    issuer: "IBM SkillsBuild",
    category: "GenAI & LLMs",
    date: "Oct 22, 2026",
    credentialId: "ALM-COURSE_3946041",
  },
  {
    id: "simplilearn-skillquest",
    title: "SkillQuest - Generative AI Literacy",
    issuer: "Simplilearn SkillUp",
    category: "GenAI & LLMs",
    date: "Nov 29, 2026",
    credentialId: "33431979",
  },

  // --- Remaining Programming & Cloud ---
  {
    id: "cisco-cpp-2",
    title: "C++ Essentials 2",
    issuer: "Cisco Networking Academy / OpenEDG C++ Institute",
    category: "Programming & Cloud",
    date: "Oct 25, 2026",
    verifyUrl: "https://www.credly.com/badges/a6379385-1444-4f47-a2b6-cf05225e1c67/public_url",
  },
  {
    id: "iitm-ds-ai",
    title: "Data Science & AI Program",
    issuer: "IITM School Connect",
    category: "Programming & Cloud",
  },
  {
    id: "ibm-design-thinking",
    title: "Enterprise Design Thinking Co-Creator",
    issuer: "IBM SkillsBuild",
    category: "Programming & Cloud",
    date: "Nov 06, 2026",
    verifyUrl: "https://www.credly.com/badges/a755e6c8-2b57-46d5-bbec-ad6992d7157a/public_url",
  },

  // --- Multilingual Milestone ---
  {
    id: "dbhps-visharad",
    title: "Visharad Uttarardh",
    issuer: "Dakshina Bharat Hindi Prachar Sabha",
    category: "Multilingual",
    details: "Multilingual milestone",
  },
];
