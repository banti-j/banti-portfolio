import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { hackathons } from '../data/experience';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';
import App from '../App';

describe('Portfolio Data & Integrity', () => {
  it('uses updated GitHub username banti-j everywhere', () => {
    expect(profile.contact.githubUsername).toBe('banti-j');
    expect(profile.contact.github).toBe('https://github.com/banti-j');
    projects.forEach(p => {
      if (p.github) {
        expect(p.github).toContain('github.com/banti-j/');
        expect(p.github).not.toContain('123Banti2211');
      }
    });
  });

  it('contains verified featured projects and accurate highlights', () => {
    const featured = projects.filter(p => p.featured);
    expect(featured.length).toBeGreaterThanOrEqual(3);
    expect(featured.map(p => p.id)).toContain('medical-prescription-ocr');
    expect(featured.map(p => p.id)).toContain('ai-knowledge-assistant');
    expect(featured.map(p => p.id)).toContain('digital-watermarking');
  });

  it('has skills across all expected categories', () => {
    expect(skills.some(s => s.category === 'AI & LLM')).toBe(true);
    expect(skills.some(s => s.category === 'Oracle Fusion')).toBe(true);
    expect(skills.some(s => s.name === 'Application Composer')).toBe(true);
    expect(skills.some(s => s.level === 'learning' && s.name === 'Go')).toBe(true);
  });

  it('includes Smart India Hackathon 2023 in Experience', () => {
    expect(hackathons.some(h => h.id === 'sih-2023')).toBe(true);
    render(<Experience />);
    expect(screen.getByText('Smart India Hackathon 2023')).toBeInTheDocument();
    expect(screen.getByText(/Ministry of MSME · PS 1401/i)).toBeInTheDocument();
  });
});

describe('Skills Filtering', () => {
  it('filters skills by category', () => {
    render(<Skills />);
    const oracleBtn = screen.getByRole('button', { name: 'Oracle Fusion' });
    fireEvent.click(oracleBtn);
    expect(screen.getByText('Oracle SCM')).toBeInTheDocument();
    expect(screen.getByText(/Oracle Fusion skills/i)).toBeInTheDocument();
  });
});

describe('Projects Filtering', () => {
  it('filters projects by category and renders View Details links', () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );
    expect(screen.getByText('Medical Prescription OCR & LLM Review')).toBeInTheDocument();
    const javaBtn = screen.getByRole('button', { name: 'Java' });
    fireEvent.click(javaBtn);
    expect(screen.getByText('Airline Management System')).toBeInTheDocument();
    expect(screen.queryByText('AI Knowledge Assistant (RAG)')).not.toBeInTheDocument();
  });
});

describe('Contact Form Validation', () => {
  it('shows validation errors for empty submit', async () => {
    render(<Contact />);
    const submitBtn = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(screen.getByText(/Name must be at least 2 characters/i)).toBeInTheDocument();
      expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    });
  });
});

describe('App Routing & Theme Persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
  });

  it('renders main portfolio and toggles theme with localStorage persistence', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Banti Joarder/i })).toBeInTheDocument();
    const toggleBtn = screen.getByRole('button', { name: /switch to light mode/i });
    fireEvent.click(toggleBtn);
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });
});
