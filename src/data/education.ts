// src/data/education.ts
// Source: Resume PDF

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startYear: number;
  endYear: number;
  result: string;
  resultType: 'cgpa' | 'percentage';
  description?: string;
  highlights?: string[];
  level: 'undergraduate' | 'higher-secondary' | 'secondary';
}

export const educationItems: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Electronics & Communication Engineering',
    institution: 'RCC Institute of Information Technology',
    location: 'Kolkata, West Bengal',
    startYear: 2021,
    endYear: 2025,
    result: '8.29',
    resultType: 'cgpa',
    description:
      'Four-year undergraduate degree in Electronics & Communication Engineering, with a focus on AI, software development, and digital signal processing.',
    highlights: [
      'Final Year Project: Bit-Matching Based Digital Watermarking System (MATLAB)',
      'AI & ML coursework',
      'Software Development focus',
      'CGPA: 8.29 / 10',
    ],
    level: 'undergraduate',
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary Certificate',
    field: 'Science (WBCHSE)',
    institution: 'Nabadwip Balika Vidyalaya',
    location: 'Nabadwip, West Bengal',
    startYear: 2020,
    endYear: 2021,
    result: '85.6',
    resultType: 'percentage',
    level: 'higher-secondary',
  },
  {
    id: 'secondary',
    degree: 'Secondary Education Certificate',
    field: 'General (WBBSE)',
    institution: 'Nabadwip Balika Vidyalaya',
    location: 'Nabadwip, West Bengal',
    startYear: 2018,
    endYear: 2019,
    result: '84',
    resultType: 'percentage',
    level: 'secondary',
  },
];
