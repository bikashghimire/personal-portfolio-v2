import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Database, Cloud, Palette, Cpu, Globe } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

interface Skill {
  name: string;
  category: string;
  icon?: React.ReactNode;
}

const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'frontend', icon: <Code className="h-4 w-4" /> },
  { name: 'TypeScript', category: 'frontend', icon: <Code className="h-4 w-4" /> },
  { name: 'JavaScript', category: 'frontend', icon: <Code className="h-4 w-4" /> },
  { name: 'HTML/CSS', category: 'frontend', icon: <Code className="h-4 w-4" /> },
  { name: 'Tailwind CSS', category: 'frontend', icon: <Palette className="h-4 w-4" /> },
  { name: 'Next.js', category: 'frontend', icon: <Globe className="h-4 w-4" /> },
  // Backend
  { name: 'Node.js', category: 'backend', icon: <Cpu className="h-4 w-4" /> },
  { name: 'Express.js', category: 'backend', icon: <Cpu className="h-4 w-4" /> },
  { name: 'Python', category: 'backend', icon: <Cpu className="h-4 w-4" /> },
  { name: 'PHP', category: 'backend', icon: <Cpu className="h-4 w-4" /> },
  // Database
  { name: 'MongoDB', category: 'database', icon: <Database className="h-4 w-4" /> },
  { name: 'PostgreSQL', category: 'database', icon: <Database className="h-4 w-4" /> },
  { name: 'MySQL', category: 'database', icon: <Database className="h-4 w-4" /> },
  // Cloud & DevOps
  { name: 'AWS', category: 'cloud', icon: <Cloud className="h-4 w-4" /> },
  { name: 'Docker', category: 'cloud', icon: <Cloud className="h-4 w-4" /> },
  { name: 'Git', category: 'cloud', icon: <Cloud className="h-4 w-4" /> },
  { name: 'CI/CD', category: 'cloud', icon: <Cloud className="h-4 w-4" /> },
];

const categories = [
  { id: 'frontend', name: 'Frontend', icon: <Code className="h-4 w-4" /> },
  { id: 'backend', name: 'Backend', icon: <Cpu className="h-4 w-4" /> },
  { id: 'database', name: 'Database', icon: <Database className="h-4 w-4" /> },
  { id: 'cloud', name: 'Cloud & DevOps', icon: <Cloud className="h-4 w-4" /> },
];

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const { t } = useTranslation();

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % categories.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + categories.length) % categories.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = categories.length - 1;
    else return;

    event.preventDefault();
    setActiveCategory(categories[nextIndex].id);
    document.getElementById(`skill-tab-${categories[nextIndex].id}`)?.focus();
  };

  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-32 paper-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16 sm:mb-20">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 bg-card border border-border rounded-2xl">
              <Code className="w-8 h-8 sm:w-10 sm:h-10 text-foreground" />
            </div>
            <h2 className="display-font text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 text-foreground leading-tight tracking-[-0.06em]">
              Technical Skills
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>
          
          {/* Skills Tabs */}
          <div className="w-full">
            {/* Tab Navigation */}
            <div role="tablist" aria-label={t('a11y.skillCategories')} className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12 sm:mb-16 bg-card border border-border p-2 rounded-2xl shadow-sm">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  id={`skill-tab-${category.id}`}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-3.5 text-sm sm:text-base rounded-xl transition-colors duration-200 font-semibold border ${
                    activeCategory === category.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-transparent text-foreground border-transparent hover:bg-secondary hover:border-border'
                  }`}
                  aria-selected={activeCategory === category.id}
                  aria-controls={`skill-panel-${category.id}`}
                  role="tab"
                  tabIndex={activeCategory === category.id ? 0 : -1}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <div className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7">
                    {category.icon}
                  </div>
                  <span className="inline text-xs sm:text-sm md:text-base">{category.name}</span>
                </button>
              ))}
            </div>
            
            {/* Tab Content */}
            {categories.map((category) => (
              <div key={category.id} id={`skill-panel-${category.id}`} role="tabpanel" aria-labelledby={`skill-tab-${category.id}`} tabIndex={0} hidden={activeCategory !== category.id} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Card className="border border-border bg-card shadow-xl rounded-3xl overflow-hidden">
                  <CardContent className="p-8 sm:p-10 lg:p-12">
                    <div className="flex items-center gap-4 mb-8">
                    <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-secondary border border-border rounded-2xl text-foreground">
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="display-font text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                          {category.name}
                        </h3>
                        <p className="text-muted-foreground text-sm sm:text-base">
                          {category.id === 'frontend' && 'Building beautiful and responsive user interfaces'}
                          {category.id === 'backend' && 'Creating robust and scalable server-side applications'}
                          {category.id === 'database' && 'Designing and managing efficient data storage solutions'}
                          {category.id === 'cloud' && 'Deploying and maintaining cloud infrastructure and DevOps practices'}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                      {skills
                        .filter(skill => skill.category === category.id)
                        .map((skill) => (
                          <Badge
                            key={skill.name}
                            variant="outline"
                            className="py-3 sm:py-4 px-4 sm:px-5 text-center text-sm sm:text-base bg-secondary border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 font-semibold rounded-xl shadow-sm hover:shadow-md"
                          >
                            {skill.name}
                          </Badge>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          
          {/* Additional Skills Grid */}
          <div className="mt-20 sm:mt-24 lg:mt-32">
            <div className="text-center mb-12">
              <h3 className="display-font text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-foreground">
                Additional Technologies
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Tools and platforms that enhance my development workflow
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
              {[
                'Storybook', 'Jest', 'Material UI', 'SASS', 'Firebase', 'Azure',
                'GitHub', 'JIRA', 'Figma', 'Maze', 'npm', 'Web Components'
              ].map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="py-3 sm:py-4 px-4 sm:px-5 text-center text-sm sm:text-base bg-card border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-all duration-300 font-medium rounded-xl shadow-sm hover:shadow-md"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
