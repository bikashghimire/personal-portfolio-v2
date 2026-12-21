import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import LanguageToggle from '@/components/LanguageToggle';
import { useTranslation } from '@/hooks/useTranslation';
import { personalInfo } from '@/data/portfolio';
import resumePdf from '@/assets/images/ghimire_bikash_cv.pdf';
import { getScrollBehavior } from '@/lib/utils';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation();
  const hasSolidHeader = isScrolled || isMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      // Apply styles to body
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      
      return () => {
        // Restore scroll position and styles
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isMenuOpen]);

  type NavItem = {
    label: string;
    href: string;
    external?: boolean;
  };

  const navItems: NavItem[] = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.experience'), href: '#experience' },
    { label: t('nav.education'), href: '#education' },
    { label: t('nav.projects'), href: '#projects' },
    { label: 'Blog', href: 'https://bikashdev.netlify.app/blog', external: true },
    { label: t('nav.contact'), href: '#contact' }
  ];

  const handleNavClick = (item: NavItem) => {
    if (item.href.startsWith('#')) {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: getScrollBehavior() });
      }
      setIsMenuOpen(false);
      return;
    }
    const target = item.external ? '_blank' : '_self';
    window.open(item.href, target);
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Backdrop overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 dark:bg-white/20 z-40 xl:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      
      <header className={`fixed top-0 right-0 w-full z-50 transition-[background-color,border-color,box-shadow] duration-300 ${!hasSolidHeader ? 'header-on-ink' : ''} ${
         hasSolidHeader
          ? 'bg-white dark:bg-[#14202f] border-b border-[#14202f]/15 dark:border-[#f5f1e8]/15 shadow-[0_8px_24px_rgba(20,32,47,0.08)]'
          : 'bg-[#14202f] border-b border-[#f5f1e8]/10'
      }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            type="button"
            aria-label="Go to top"
            onClick={() => {
              // Clear hash without reloading and smooth-scroll to top
              if (window.location.hash) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
              }
              window.scrollTo({ top: 0, behavior: getScrollBehavior() });
              setIsMenuOpen(false);
            }}
            className={`display-font text-xl sm:text-2xl font-bold transition-colors cursor-pointer ${hasSolidHeader ? 'text-[#14202f] dark:text-[#f5f1e8]' : 'text-[#f5f1e8]'}`}
          >
            {personalInfo.name}
          </button>

          {/* Desktop Navigation */}
          <nav className={`hidden xl:flex items-center gap-1 rounded-full border px-2 py-1 ${isScrolled ? 'border-[#14202f]/10 bg-[#14202f]/[0.04] dark:border-[#f5f1e8]/15 dark:bg-[#f5f1e8]/[0.05]' : 'border-[#f5f1e8]/15 bg-[#f5f1e8]/[0.06]'}`}>
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item)}
                 className={`group mono-font text-xs uppercase tracking-[0.08em] relative px-3 py-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${isScrolled ? 'focus-visible:ring-[#14202f] dark:focus-visible:ring-[#d8f52b] text-[#14202f] hover:bg-[#14202f] hover:text-[#f5f1e8] dark:text-[#f5f1e8] dark:hover:bg-[#f5f1e8] dark:hover:text-[#14202f]' : 'focus-visible:ring-[#d8f52b] text-[#f5f1e8] hover:bg-[#d8f52b] hover:text-[#14202f]'}`}
              >
                {item.label}
                <span className="absolute bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-current transition-all duration-200 group-hover:w-1/2" aria-hidden="true" />
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center space-x-3">
            <LanguageToggle className={isScrolled ? 'text-[#14202f] dark:text-[#f5f1e8]' : 'text-[#f5f1e8]'} />
            <ThemeToggle className={isScrolled ? 'text-[#14202f] dark:text-[#f5f1e8]' : 'text-[#f5f1e8]'} />
            <div className="w-px h-6 bg-[#14202f]/20 dark:bg-[#f5f1e8]/20"></div>
             <Button asChild
               variant="outline"
               className={`rounded-none px-4 py-2 border-[#d8f52b] bg-transparent hover:bg-[#d8f52b] hover:text-[#14202f] dark:hover:text-[#14202f] ${isScrolled ? 'text-[#14202f] dark:text-[#d8f52b]' : 'text-[#d8f52b]'}`}
             >
               <a href={resumePdf} download="ghimire_bikash_cv.pdf">Download Resume</a>
             </Button>
            {[
               { icon: Github, href: personalInfo.github, label: 'GitHub' },
               { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
               { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' }
            ].map((social, index) => (
              <Button 
                key={index} 
                variant="ghost" 
                size="icon" 
                asChild 
                    className={`hidden 2xl:inline-flex border border-transparent rounded-full transition-colors ${isScrolled ? 'text-[#14202f] hover:bg-[#14202f] hover:text-[#f5f1e8] dark:text-[#f5f1e8] dark:hover:bg-[#d8f52b] dark:hover:text-[#14202f]' : 'text-[#f5f1e8] hover:bg-[#d8f52b] hover:text-[#14202f]'}`}
              >
                <a href={social.href} target={social.href.startsWith('mailto:') ? undefined : '_blank'} rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'} aria-label={social.label}>
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>

          {/* Mobile Actions - Fixed spacing and accessibility */}
          <div className="xl:hidden flex items-center space-x-2">
             <LanguageToggle className={hasSolidHeader ? 'text-[#14202f] dark:text-[#f5f1e8]' : 'text-[#f5f1e8]'} />
             <ThemeToggle className={hasSolidHeader ? 'text-[#14202f] dark:text-[#f5f1e8]' : 'text-[#f5f1e8]'} />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`hover:text-[#14202f] dark:hover:text-[#14202f] transition-colors w-10 h-10 flex items-center justify-center ${hasSolidHeader ? 'text-[#14202f] dark:text-[#f5f1e8]' : 'text-[#f5f1e8]'}`}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu - Improved spacing and animation */}
        <div id="mobile-navigation" className={`xl:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? 'max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto opacity-100 visible'
            : 'max-h-0 opacity-0 invisible overflow-hidden'
        }`}>
           <nav className="py-4 border-t border-[#f5f1e8]/15 bg-[#14202f]">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                   className="text-left text-[#f5f1e8] font-medium py-3 px-4 rounded-md w-full transition-colors duration-200 hover:bg-[#d8f52b]/10 hover:text-[#d8f52b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8f52b]"
                >
                  {item.label}
                </button>
              ))}
              
              {/* Mobile Social Links - Better spacing */}
               <div className="flex justify-center space-x-4 pt-4 mt-2 border-t border-[#f5f1e8]/15">
                {[
                  { icon: Github, href: personalInfo.github, label: 'GitHub' },
                  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
                  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' }
                ].map((social) => (
                  <Button 
                    key={social.label} 
                    variant="ghost" 
                    size="icon" 
                    asChild 
                    className="text-[#f5f1e8] w-12 h-12 rounded-full hover:bg-[#f5f1e8]/10 hover:text-[#d8f52b] focus-visible:ring-[#d8f52b] border border-transparent hover:border-[#f5f1e8]/20 transition-colors"
                  >
                    <a 
                      href={social.href} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
    </>
  );
};

export default Header;
