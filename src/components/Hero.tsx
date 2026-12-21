import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { personalInfo } from '@/data/portfolio';
import resumePdf from '@/assets/images/ghimire_bikash_cv.pdf';
import { getScrollBehavior } from '@/lib/utils';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: getScrollBehavior() });
  };

  return (
    <section className="hero-section relative overflow-hidden bg-[#14202f] text-[#f5f1e8]">
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hero-layout grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="relative z-10">
            <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 mono-font text-xs uppercase tracking-[0.12em] text-[#bac4ce] animate-fade-in">
              <span className="h-2 w-2 rounded-full bg-[#d8f52b]" aria-hidden="true" />
              <span>{personalInfo.title}</span>
              <span className="hidden h-px w-8 bg-[#f5f1e8]/30 sm:block" aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </div>
            <h1 className="display-font animate-slide-up text-[clamp(4.3rem,9.5vw,9rem)] font-bold leading-[0.88] tracking-[-0.075em]">
              <span className="sr-only">{personalInfo.name}</span>
              <span aria-hidden="true">Bikash<br /><span className="text-[#d8f52b]">Ghimire.</span></span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#c2cbd3] sm:mt-10 sm:text-xl animate-fade-in">
              {t('hero.introduction')}
            </p>
            <p className="mt-5 max-w-xl border-l-2 border-[#d8f52b] pl-4 text-sm leading-relaxed text-[#d3dbe0] sm:text-base">
              {personalInfo.tagline}
            </p>
            <div className="mt-9 flex flex-wrap gap-3 sm:mt-10">
              <Button size="lg" onClick={scrollToProjects} className="group h-14 rounded-full bg-[#d8f52b] px-7 text-base font-bold text-[#14202f] hover:bg-[#e6ff5e]">
                {t('hero.viewWork')} <ArrowUpRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 rounded-full border-[#f5f1e8]/30 bg-transparent px-7 text-base font-semibold text-[#f5f1e8] hover:bg-[#f5f1e8] hover:text-[#14202f]">
                <a href={resumePdf} download="ghimire_bikash_cv.pdf">
                  <Download className="mr-3 h-4 w-4" />
                  <span className="hidden sm:inline">{t('hero.downloadResume')}</span>
                  <span className="sm:hidden">{t('hero.resume')}</span>
                </a>
              </Button>
            </div>
          </div>

          {/* A visual metaphor for the reusable pieces behind a design system. */}
          <div className="system-graphic" aria-hidden="true">
            <div className="system-orbit system-orbit-outer" />
            <div className="system-orbit system-orbit-inner" />
            <div className="system-cross system-cross-horizontal" />
            <div className="system-cross system-cross-vertical" />
            <div className="system-core"><span>bg<span className="text-[#d8f52b]">.</span></span></div>
            <div className="system-node system-node-top"><span className="system-node-dot" /> DESIGN SYSTEMS</div>
            <div className="system-node system-node-left"><span className="system-node-icon">✳</span> COMPONENTS</div>
            <div className="system-node system-node-right"><span className="system-node-swatch" /> REACT / TS</div>
            <div className="system-node system-node-bottom"><span className="system-node-code">&lt;/&gt;</span> FULL STACK</div>
            <div className="system-caption mono-font">DESIGN <span>↗</span> ENGINEERING</div>
          </div>
        </div>

        <div className="hero-bottom flex items-center justify-between border-t border-[#f5f1e8]/15 py-5 pl-16">
          <Button variant="ghost" onClick={scrollToProjects} aria-label={t('hero.scrollToWork')} className="group h-auto gap-3 rounded-full px-0 text-[#bac4ce] hover:bg-transparent hover:text-[#d8f52b]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f5f1e8]/25"><ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" /></span>
            <span className="mono-font text-xs uppercase tracking-[0.12em]">{t('hero.scrollToWork')}</span>
          </Button>
          <span className="hidden mono-font text-xs uppercase tracking-[0.12em] text-[#bac4ce] sm:block">{personalInfo.location}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
