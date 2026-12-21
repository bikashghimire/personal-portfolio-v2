import { describe, expect, it } from 'vitest';
import { projects } from '../portfolio';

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
