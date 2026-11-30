// src/data/profile.ts
// AUTHORITATIVE SOURCE: Banti Joarder Resume PDF (Nov 2026 version)

export const profile = {
  name: 'Banti Joarder',
  nameShort: 'Banti',
  initials: 'BJ',
  title: 'Aspiring Software Developer',
  headline: 'AI & Full-Stack Developer',
  tagline: 'Building intelligent applications with AI, modern web technologies and enterprise cloud solutions.',
  
  rotatingTitles: [
    'Software Developer',
    'AI Application Developer',
    'Python & FastAPI Developer',
    'Full-Stack Developer',
    'Oracle Fusion Cloud Enthusiast',
    'RAG Systems Builder',
  ],

  bio: `I'm an Electronics and Communication Engineering graduate focused on building AI-powered applications. 
My hands-on experience includes Retrieval-Augmented Generation (RAG) systems, OCR + LLM document-processing tools, 
and responsive full-stack applications using Python, FastAPI, React and Next.js.

I have a solid foundation in Java, SQL and modern web development, with growing exposure to cloud technologies 
and Oracle Fusion Cloud SCM. I'm passionate about applying AI to solve real-world problems and continuously 
expanding my engineering capabilities.`,

  bioShort: `Electronics & Communication Engineering graduate building AI-powered applications, RAG systems, 
and full-stack solutions. Oracle Fusion Cloud certified, with hands-on experience in Python, FastAPI, React, and LLM-based tools.`,

  highlights: [
    { label: 'B.Tech CGPA', value: '8.29', icon: 'graduation' },
    { label: 'Featured Projects', value: '3+', icon: 'code' },
    { label: 'Oracle Certifications', value: '2', icon: 'certificate' },
    { label: 'Technologies', value: '20+', icon: 'layers' },
  ],

  contact: {
    email: 'bantijoarder2211@gmail.com',
    github: 'https://github.com/banti-j',
    githubUsername: 'banti-j',
    linkedin: 'https://www.linkedin.com/in/banti-joarder-6b2b0a371/',
    // Mobile NOT listed publicly — requires explicit approval
  },

  social: [
    {
      name: 'GitHub',
      url: 'https://github.com/banti-j',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/banti-joarder-6b2b0a371/',
      icon: 'linkedin',
    },
    {
      name: 'Email',
      url: 'mailto:bantijoarder2211@gmail.com',
      icon: 'mail',
    },
  ],

  resume: {
    publicFilename: 'Banti_Joarder_Resume.pdf',
    publicPath: '/documents/Banti_Joarder_Resume.pdf',
  },

  photo: {
    path: '/images/profile/banti-joarder.webp',
    alt: 'Banti Joarder — AI & Full-Stack Developer',
  },

  location: 'India',
  
  // SEO
  seo: {
    title: 'Banti Joarder | AI & Full-Stack Developer',
    description: 'Explore Banti Joarder\'s developer portfolio featuring AI-powered applications, RAG systems, OCR and LLM projects, full-stack development and Oracle Fusion Cloud certifications.',
    keywords: ['Banti Joarder', 'AI Developer', 'Full Stack Developer', 'RAG', 'Python FastAPI', 'React', 'Oracle Fusion Cloud', 'Portfolio'],
  },
};
