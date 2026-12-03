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

export interface HackathonItem {
  id: string;
  event: string;
  year: string;
  role: string;
  team: string;
  organization: string;
  problemStatement: string;
  highlights: string[];
}

export const hackathons: HackathonItem[] = [
  {
    id: 'sih-2023',
    event: 'Smart India Hackathon 2023',
    year: '2023',
    role: 'Team Leader',
    team: 'Team “Hack and Roll”',
    organization: 'Ministry of MSME',
    problemStatement: 'PS 1401',
    highlights: [
      'Led a 6-member team designing an app to identify crop diseases from photos and suggest expert remedies.',
      'Proposed multilingual support, disease-alert notifications and in-app chat between farmers and experts.',
    ],
  },
];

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
