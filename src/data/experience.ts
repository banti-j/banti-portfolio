// src/data/experience.ts
// Source: Resume PDF — work experience section

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  startDate: string;
  endDate: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  logoUrl?: string;
  companyUrl?: string;
  current: boolean;
}

// IMPORTANT: Resume contains no software development employment.
// These are verified manufacturing/quality roles only.
// Do NOT misrepresent these as IT/software positions.
export const experiences: ExperienceItem[] = [
  {
    id: 'motherson',
    company: 'Motherson Electronics Components Pvt Ltd',
    role: 'GET – Maintenance',
    type: 'Graduate Engineer Trainee',
    startDate: 'Sep 2025',
    endDate: 'Oct 2025',
    duration: '1 month',
    location: 'Chennai, India',
    description:
      'Graduate Engineer Trainee in the Maintenance department at a leading automotive electronics manufacturer.',
    responsibilities: [
      'Maintenance engineering trainee role in an automotive electronics manufacturing environment.',
      // Additional responsibilities not specified in resume — not fabricated
    ],
    current: false,
  },
  {
    id: 'nash-industries',
    company: 'Nash Industries Pvt Ltd',
    role: 'Quality – Final Inspector',
    type: 'Quality Inspector',
    startDate: 'Aug 2025',
    endDate: 'Sep 2025',
    duration: '1 month',
    location: 'Chennai, India',
    description:
      'Quality control role as Final Inspector in an industrial manufacturing environment.',
    responsibilities: [
      'Final quality inspection in a manufacturing environment.',
      // Additional responsibilities not specified in resume — not fabricated
    ],
    current: false,
  },
];
