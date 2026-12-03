// src/data/skills.ts
// Source: Resume PDF + user-provided tech stack

export type SkillCategory = 
  | 'All'
  | 'Programming'
  | 'AI & LLM'
  | 'Backend'
  | 'Frontend'
  | 'Databases'
  | 'Cloud & Tools'
  | 'Oracle Fusion';

export interface Skill {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  icon: string;        // icon identifier for react-icons or custom
  iconLibrary?: 'si' | 'di' | 'fa' | 'custom'; // SimpleIcons, Devicons, FontAwesome
  level: 'proficient' | 'familiar' | 'learning';
  color: string;       // brand color
}

export const skillCategories: SkillCategory[] = [
  'All',
  'Programming',
  'AI & LLM',
  'Backend',
  'Frontend',
  'Databases',
  'Cloud & Tools',
  'Oracle Fusion',
];

export const skills: Skill[] = [
  // ── Programming Languages ──
  { name: 'Python', category: 'Programming', icon: 'SiPython', iconLibrary: 'si', level: 'proficient', color: '#3776AB' },
  { name: 'Java', category: 'Programming', icon: 'FaJava', iconLibrary: 'fa', level: 'proficient', color: '#ED8B00' },
  { name: 'JavaScript', category: 'Programming', icon: 'SiJavascript', iconLibrary: 'si', level: 'proficient', color: '#F7DF1E' },
  { name: 'TypeScript', category: 'Programming', icon: 'SiTypescript', iconLibrary: 'si', level: 'proficient', color: '#3178C6' },
  { name: 'C', category: 'Programming', icon: 'SiC', iconLibrary: 'si', level: 'familiar', color: '#A8B9CC' },
  { name: 'Go', category: 'Programming', icon: 'SiGo', iconLibrary: 'si', level: 'learning', color: '#00ADD8' },
  { name: 'SQL', category: 'Programming', icon: 'SiMysql', iconLibrary: 'si', level: 'proficient', color: '#4479A1' },

  // ── AI & LLM ──
  { name: 'RAG Systems', category: 'AI & LLM', icon: 'SiBrain', iconLibrary: 'custom', level: 'proficient', color: '#38BDF8' },
  { name: 'LangChain', category: 'AI & LLM', icon: 'SiLangchain', iconLibrary: 'si', level: 'proficient', color: '#1C3C3C' },
  { name: 'Ollama', category: 'AI & LLM', icon: 'SiOllama', iconLibrary: 'si', level: 'proficient', color: '#FFFFFF' },
  { name: 'Gemini API', category: 'AI & LLM', icon: 'SiGooglegemini', iconLibrary: 'si', level: 'proficient', color: '#4285F4' },
  { name: 'EasyOCR', category: 'AI & LLM', icon: 'SiOcr', iconLibrary: 'custom', level: 'proficient', color: '#FF6B6B' },
  { name: 'Vector Search', category: 'AI & LLM', icon: 'SiVector', iconLibrary: 'custom', level: 'proficient', color: '#8B5CF6' },
  { name: 'Embeddings', category: 'AI & LLM', icon: 'SiEmbed', iconLibrary: 'custom', level: 'proficient', color: '#06B6D4' },
  { name: 'OpenCV', category: 'AI & LLM', icon: 'SiOpencv', iconLibrary: 'si', level: 'proficient', color: '#5C3EE8' },
  { name: 'MedGemma', category: 'AI & LLM', icon: 'SiGoogle', iconLibrary: 'si', level: 'familiar', color: '#4285F4' },

  // ── Backend & APIs ──
  { name: 'FastAPI', category: 'Backend', icon: 'SiFastapi', iconLibrary: 'si', level: 'proficient', color: '#009688' },
  { name: 'Pydantic', category: 'Backend', icon: 'SiPydantic', iconLibrary: 'si', level: 'proficient', color: '#E92063' },
  { name: 'SQLAlchemy', category: 'Backend', icon: 'SiSqlalchemy', iconLibrary: 'si', level: 'proficient', color: '#D71F00' },
  { name: 'Node.js', category: 'Backend', icon: 'SiNodedotjs', iconLibrary: 'si', level: 'familiar', color: '#339933' },
  { name: 'REST APIs', category: 'Backend', icon: 'SiApi', iconLibrary: 'custom', level: 'proficient', color: '#38BDF8' },

  // ── Frontend ──
  { name: 'React', category: 'Frontend', icon: 'SiReact', iconLibrary: 'si', level: 'proficient', color: '#61DAFB' },
  { name: 'Next.js', category: 'Frontend', icon: 'SiNextdotjs', iconLibrary: 'si', level: 'proficient', color: '#FFFFFF' },
  { name: 'TypeScript', category: 'Frontend', icon: 'SiTypescript', iconLibrary: 'si', level: 'proficient', color: '#3178C6' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'SiTailwindcss', iconLibrary: 'si', level: 'proficient', color: '#06B6D4' },
  { name: 'HTML5', category: 'Frontend', icon: 'SiHtml5', iconLibrary: 'si', level: 'proficient', color: '#E34F26' },
  { name: 'CSS3', category: 'Frontend', icon: 'SiCss3', iconLibrary: 'si', level: 'proficient', color: '#1572B6' },

  // ── Databases ──
  { name: 'MySQL', category: 'Databases', icon: 'SiMysql', iconLibrary: 'si', level: 'proficient', color: '#4479A1' },
  { name: 'PostgreSQL', category: 'Databases', icon: 'SiPostgresql', iconLibrary: 'si', level: 'familiar', color: '#4169E1' },
  { name: 'MongoDB', category: 'Databases', icon: 'SiMongodb', iconLibrary: 'si', level: 'familiar', color: '#47A248' },
  { name: 'ChromaDB', category: 'Databases', icon: 'SiChromadb', iconLibrary: 'custom', level: 'proficient', color: '#FF6B6B' },
  { name: 'SQLite', category: 'Databases', icon: 'SiSqlite', iconLibrary: 'si', level: 'proficient', color: '#003B57' },

  // ── Cloud & Tools ──
  { name: 'OCI', category: 'Cloud & Tools', icon: 'SiOracle', iconLibrary: 'si', level: 'familiar', color: '#F80000' },
  { name: 'AWS', category: 'Cloud & Tools', icon: 'SiAmazonwebservices', iconLibrary: 'si', level: 'familiar', color: '#FF9900' },
  { name: 'Docker', category: 'Cloud & Tools', icon: 'SiDocker', iconLibrary: 'si', level: 'familiar', color: '#2496ED' },
  { name: 'Git', category: 'Cloud & Tools', icon: 'SiGit', iconLibrary: 'si', level: 'proficient', color: '#F05032' },
  { name: 'GitHub', category: 'Cloud & Tools', icon: 'SiGithub', iconLibrary: 'si', level: 'proficient', color: '#FFFFFF' },
  { name: 'MATLAB', category: 'Cloud & Tools', icon: 'SiMatlab', iconLibrary: 'si', level: 'familiar', color: '#0076A8' },

  // ── Oracle Fusion Cloud ──
  { name: 'Oracle SCM', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'si', level: 'proficient', color: '#F80000' },
  { name: 'Inventory Mgmt', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'Procurement', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'Order Management', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'Manufacturing', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'OTBI', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'OIC', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'Application Composer', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'Redwood UX', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'AI Agent Studio', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'Autonomous DB', category: 'Oracle Fusion', icon: 'SiOracle', iconLibrary: 'custom', level: 'familiar', color: '#F80000' },
  { name: 'Groovy Scripting', category: 'Oracle Fusion', icon: 'SiApachegroovy', iconLibrary: 'si', level: 'familiar', color: '#4298B8' },
];
