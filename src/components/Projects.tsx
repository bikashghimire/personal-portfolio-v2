import React, { useState, useMemo, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { ExternalLink, Star, Filter, Github } from 'lucide-react';
import { projects } from '@/data/portfolio';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openCaseStudyId, setOpenCaseStudyId] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'title' | 'tech'>('featured');
  const caseStudyTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Get all unique technologies for filtering
  const allTechnologies = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach(project => {
      project.technologies.forEach(tech => techs.add(tech));
    });
    return Array.from(techs).sort();
  }, []);

  // Filter, search and sort projects
  const filteredProjects = useMemo(() => {
    let list = projects;
    if (activeFilter !== 'all') {
      list = list.filter(project => 
        project.technologies.some(tech => tech.toLowerCase().includes(activeFilter.toLowerCase()))
      );
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.technologies || []).some(t => t.toLowerCase().includes(q))
      );
    }
    const sorted = [...list].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.featured === b.featured) return a.title.localeCompare(b.title);
        return a.featured ? -1 : 1;
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'tech') {
        return (b.technologies?.length || 0) - (a.technologies?.length || 0);
      }
      return 0;
    });
    return sorted;
  }, [activeFilter, query, sortBy]);

  const featuredProjects = filteredProjects.filter(p => p.featured);
  const otherProjects = filteredProjects.filter(p => !p.featured);

  const openProject = projects.find(project => project.id === openCaseStudyId);

  return (
    <section id="projects" className="py-24 sm:py-28 lg:py-36 paper-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 sm:mb-16">
            <div><p className="section-kicker mb-4">Selected signals</p><h2 className="display-font text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.06em] text-foreground">
              Featured Work
            </h2></div><p className="text-base sm:text-lg text-muted-foreground max-w-md lg:text-right">
              A curated selection of projects showcasing innovation and technical excellence
            </p>
          </div>
          {/* Controls: Search and Sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 rounded-2xl border border-border bg-card p-3">
            <div className="flex-1">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, tech, descriptions"
                aria-label="Search projects"
                className="w-full rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex items-center gap-2">
               <label htmlFor="sortBy" className="text-sm text-muted-foreground">Sort</label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'title' | 'tech')}
                 className="flex-1 rounded-xl border border-border bg-background text-foreground px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring hover:bg-secondary sm:flex-none"
              >
                <option value="featured">Featured</option>
                <option value="title">Title A–Z</option>
                <option value="tech">Tech Count</option>
              </select>
            </div>
          </div>
          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2 mb-12">
            <Button
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter('all')}
              aria-pressed={activeFilter === 'all'}
               className={`flex items-center gap-2 rounded-full ${activeFilter === 'all' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-border text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
            >
              <Filter className="h-4 w-4" />
              All Projects
            </Button>
            {allTechnologies.slice(0, 8).map((tech) => (
              <Button
                key={tech}
                variant={activeFilter === tech ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveFilter(tech)}
                aria-pressed={activeFilter === tech}
                 className={`rounded-full transition-colors duration-200 ${activeFilter === tech ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-border text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
              >
                {tech}
              </Button>
            ))}
          </div>
          {/* Featured Projects */}
          {featuredProjects.length > 0 && (
            <>
              <div className="mb-8 flex items-center gap-4">
                <h3 className="display-font text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
                  <Star className="h-6 w-6 text-[#b4d500]" />
                  Featured Projects
                </h3>
                <div className="section-rule" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-20">
                {featuredProjects.map((project) => (
                  <Card 
                    key={project.id} 
                    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-none transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#b4d500] hover:shadow-xl"
                  >
                    <div className="aspect-video overflow-hidden relative">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        loading="lazy" decoding="async"
                         className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                         <Badge className="absolute top-4 right-4 bg-[#d8f52b] text-[#14202f] hover:bg-[#d8f52b] border-0 rounded-full mono-font text-xs uppercase">
                        <Star className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                       <h3 className="display-font text-2xl font-bold tracking-tight text-foreground mb-3">
                        {project.title}
                      </h3>
                       <p className="text-muted-foreground mb-6 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <Badge 
                            key={tech} 
                            variant="outline" 
                             className="text-xs py-1 px-3 bg-secondary border-border text-muted-foreground rounded-full"
                          >
                            {tech}
                          </Badge>
                        ))}
                         {project.technologies.length > 4 && (
                           <Badge variant="outline" className="text-xs py-1 px-3 bg-secondary border-border text-muted-foreground rounded-full">
                            +{project.technologies.length - 4}
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-col xs:flex-row gap-3">
                        <Button
                          size="sm"
                          variant="outline" 
                          asChild 
                           className="flex-1 py-2.5 px-4 border-border text-foreground hover:bg-secondary hover:text-secondary-foreground rounded-none group/btn"
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2 group-hover/btn:animate-pulse" />
                            Code
                          </a>
                        </Button>
                        {project.demo && <Button
                          size="sm"
                          asChild 
                           className="flex-1 py-2.5 px-4 bg-[#14202f] text-[#d8f52b] hover:bg-[#d8f52b] hover:text-[#14202f] rounded-none group/btn"
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live demo`}>
                            <ExternalLink className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform duration-300" />
                            Demo
                          </a>
                        </Button>}
                        <Button
                          size="sm"
                        variant="outline"
                         onClick={(event) => {
                           caseStudyTriggerRef.current = event.currentTarget;
                           setOpenCaseStudyId(project.id);
                         }}
                         className="py-2.5 px-4 border-border text-foreground hover:bg-secondary hover:text-secondary-foreground rounded-none"
                      >
                        {project.caseStudy ? 'Case Study' : 'Project Details'}
                       </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <>
              <div className="text-center mb-12">
                <h3 className="display-font text-2xl sm:text-3xl font-bold mb-4 text-foreground">More Projects</h3>
                <p className="text-muted-foreground text-lg">
                  More product work, client projects, and experiments
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {otherProjects.map((project) => (
                  <Card 
                    key={project.id} 
                    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-none transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#b4d500] hover:shadow-xl"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        loading="lazy" decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="display-font text-lg font-bold text-foreground mb-3 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <Badge 
                            key={tech} 
                            variant="outline" 
                            className="text-xs py-1 px-2 bg-secondary border-border text-muted-foreground rounded-full"
                          >
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs py-1 px-2 bg-secondary border-border text-muted-foreground rounded-full">
                            +{project.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-col xs:flex-row gap-2">
                        <Button
                          size="sm"
                          variant="outline" 
                          asChild 
                          className="flex-1 py-2.5 px-4 text-xs border-border text-foreground hover:bg-secondary hover:text-secondary-foreground rounded-none group/btn"
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-3 w-3 mr-1 group-hover/btn:animate-pulse" />
                            Code
                          </a>
                        </Button>
                        {project.demo && <Button
                          size="sm"
                          asChild 
                          className="flex-1 py-2.5 px-4 text-xs bg-[#14202f] dark:bg-[#f5f1e8] text-[#d8f52b] dark:text-[#14202f] hover:bg-[#d8f52b] hover:text-[#14202f] rounded-none group/btn"
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live demo`}>
                            <ExternalLink className="h-3 w-3 mr-1 group-hover/btn:rotate-12 transition-transform duration-300" />
                            Demo
                          </a>
                        </Button>}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(event) => {
                            caseStudyTriggerRef.current = event.currentTarget;
                            setOpenCaseStudyId(project.id);
                          }}
                          className="py-2 px-3 text-xs border-border text-foreground hover:bg-secondary hover:text-secondary-foreground rounded-none"
                        >
                          {project.caseStudy ? 'Case Study' : 'Project Details'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
          {/* No projects found message */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
               <h3 className="text-2xl font-bold text-foreground mb-4">
                No projects found for "{activeFilter}"
              </h3>
               <Button onClick={() => setActiveFilter('all')} variant="outline" className="border-border text-foreground hover:bg-secondary hover:text-secondary-foreground">
                View All Projects
              </Button>
            </div>
          )}
          <Dialog open={openCaseStudyId !== null} onOpenChange={(open) => { if (!open) setOpenCaseStudyId(null); }}>
            {openProject && (
              <DialogContent
                className="block max-h-[85vh] overflow-y-auto max-w-2xl w-[92%] sm:w-[85%] bg-card text-card-foreground border-border rounded-none sm:rounded-none p-6"
                onCloseAutoFocus={(event) => {
                  event.preventDefault();
                  caseStudyTriggerRef.current?.focus();
                }}
              >
                <DialogTitle className="display-font text-2xl font-bold mb-2 pr-6 text-card-foreground">{openProject.title}</DialogTitle>
                <DialogDescription className="text-base text-muted-foreground mb-4">{openProject.description}</DialogDescription>
                {openProject.caseStudy && (
                  <div className="space-y-5 border-y border-border py-5 mb-5">
                    <div><h4 className="mono-font text-xs uppercase tracking-wider text-foreground mb-2">The challenge</h4><p className="text-muted-foreground leading-relaxed">{openProject.caseStudy.challenge}</p></div>
                    <div><h4 className="mono-font text-xs uppercase tracking-wider text-foreground mb-2">My contribution</h4><p className="text-muted-foreground leading-relaxed">{openProject.caseStudy.contribution}</p></div>
                    <div><h4 className="mono-font text-xs uppercase tracking-wider text-foreground mb-2">Outcome</h4><p className="text-muted-foreground leading-relaxed">{openProject.caseStudy.outcome}</p></div>
                    {openProject.caseStudy.research && <a href={openProject.caseStudy.research.url} target="_blank" rel="noopener noreferrer" className="inline-block text-foreground underline underline-offset-4">{openProject.caseStudy.research.label}</a>}
                  </div>
                )}
                <div className="text-sm text-muted-foreground mb-4">
                  <span className="font-semibold">Technologies: </span>
                  {openProject.technologies.join(', ')}
                </div>
                <div className="flex gap-3">
                  <a href={openProject.github} target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
                  {openProject.demo && (
                    <a href={openProject.demo} target="_blank" rel="noopener noreferrer" className="underline">Live Demo</a>
                  )}
                </div>
                <div className="mt-6 flex justify-end">
                  <Button onClick={() => setOpenCaseStudyId(null)} className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none">Close</Button>
                </div>
              </DialogContent>
            )}
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default Projects;
