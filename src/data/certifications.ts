// src/data/certifications.ts
// Source: Resume PDF — Training & Certificates section
// NOTE: Exact credential IDs, URLs require verification from PDF links

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuerUrl?: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl?: string;  // from PDF — to be verified
  badgeUrl?: string;
  category: 'oracle' | 'java' | 'web';
  verifiable: boolean;
  description: string;
  skills: string[];
}

export const certifications: Certification[] = [
  {
    id: 'oracle-scm',
    title: 'Oracle Fusion Cloud Applications SCM Process Essentials Certified – Rel 1',
    issuer: 'Oracle',
    issuerUrl: 'https://www.oracle.com/certifications/',
    issueDate: 'Jul 2026',
    // No expiry specified in resume
    category: 'oracle',
    verifiable: true,
    description:
      'Oracle-certified professional in Fusion Cloud Applications Supply Chain Management (SCM) processes, covering Inventory, Procurement, Order Management, and Manufacturing workflows.',
    skills: ['Oracle Fusion Cloud', 'SCM', 'Inventory Management', 'Procurement', 'Order Management'],
    // credentialUrl: extracted from PDF — requires verification
  },
  {
    id: 'oracle-oci',
    title: 'Oracle Cloud Infrastructure Certified Foundations Associate',
    issuer: 'Oracle',
    issuerUrl: 'https://www.oracle.com/certifications/',
    issueDate: 'Jul 2026',
    expiryDate: 'Jul 2028',
    category: 'oracle',
    verifiable: true,
    description:
      'Oracle Cloud Infrastructure (OCI) Foundations certification covering core cloud concepts, OCI services, security, pricing, and support.',
    skills: ['Oracle Cloud Infrastructure', 'Cloud Computing', 'OCI Services', 'Cloud Security'],
    // credentialUrl: extracted from PDF — requires verification
  },
  {
    id: 'java-complete',
    title: 'Java Training Complete Course for Java Beginners – All in One',
    issuer: 'Online Course Platform',  // Issuer name to be confirmed from PDF link
    issueDate: 'N/A',
    category: 'java',
    verifiable: false,  // Requires PDF link verification
    description:
      'Comprehensive Java training course covering core Java concepts, OOP, data structures, and application development.',
    skills: ['Java', 'OOP', 'Data Structures', 'Core Java'],
    // credentialUrl: extracted from PDF — requires verification
  },
  {
    id: 'web-projects',
    title: '20 Web Projects – HTML, CSS and JavaScript',
    issuer: 'Online Course Platform',  // Issuer name to be confirmed from PDF link
    issueDate: 'N/A',
    category: 'web',
    verifiable: false,  // Requires PDF link verification
    description:
      '20 practical web development projects covering HTML5, CSS3, and JavaScript fundamentals with responsive design.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Web Development'],
    // credentialUrl: extracted from PDF — requires verification
  },
];
