import { describe, expect, it } from 'vitest';
import { education, experience, projects, skills } from '../portfolio';

describe('profile information', () => {
  it('reflects the LinkedIn profile experience and education', () => {
    expect(experience[0].position).toBe('Software Engineer');
    expect(experience[0].achievements).toContain('Shipped five tools end to end, from database schema and APIs to deployment');
    expect(education[0].duration).toBe('2023 - 2026');
    expect(education[0].achievements[0]).toContain('Completed a Master of Science');
    expect(skills.find(group => group.category === 'AI Engineering')?.items).toContain('Codex');
  });
});

describe('portfolio projects', () => {
  it('highlights a curated set of projects with two detailed case studies', () => {
    expect(projects.filter(project => project.featured).map(project => project.title)).toEqual([
      'DSUI', 'Mode UI', 'Sia Decor Prints',
    ]);
    const caseStudies = projects.filter(project => project.caseStudy);
    expect(caseStudies.map(project => project.title)).toEqual(['DSUI', 'Mode UI']);
    for (const project of caseStudies) {
      expect(project.caseStudy?.challenge).toBeTruthy();
      expect(project.caseStudy?.contribution).toBeTruthy();
      expect(project.caseStudy?.outcome).toBeTruthy();
    }
    expect(caseStudies[1].caseStudy?.research?.url).toBe('https://www.doria.fi/handle/10024/193043');
  });
});
