import React, { createContext, useEffect, useState, ReactNode } from 'react';

export type Language = 'en' | 'fi';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation strings
const translations = {
  en: {
    'a11y.skipToContent': 'Skip to main content',
    'a11y.skillCategories': 'Skill categories',
    'a11y.openChat': 'Open chat',
    'a11y.closeChat': 'Close chat',
    'a11y.closeChatWindow': 'Close chat window',
    'a11y.chatInput': 'Ask about Bikash',
    'a11y.sendMessage': 'Send message',
    'a11y.switchToFinnish': 'Switch to Finnish',
    'a11y.switchToEnglish': 'Switch to English',
    // Navigation translations
    'nav.about': 'About',
    'nav.experience': 'Experience', 
    'nav.education': 'Education',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    // Hero translations
    'hero.discoverJourney': 'Discover My Journey',
    'hero.learnMore': 'Learn More',
    'hero.downloadResume': 'Download Resume',
    'hero.resume': 'Resume',
    'hero.viewWork': 'View selected work',
    'hero.introduction': 'I build design systems and full-stack applications, from reusable interfaces to APIs and deployment.',
    'hero.scrollToWork': 'Scroll to selected work',
    // About translations
    'about.title': 'About Me',
    'about.subtitle': 'Developer expertise on building scalable, modern UIs using clean architecture and strong design system principles',
    'about.myJourney': 'My Journey',
    'about.description1': 'I\'m a full stack software engineer specializing in design systems and frontend platforms.',
    'about.description2': 'At Datadrivers Oy, I own the company-wide design system and have shipped five tools end to end, from database schema and APIs to deployment.',
    'about.description3': 'Previously at Metso, I helped build enterprise component libraries with more than 100,000 npm downloads, supporting teams across products.',
    'about.description4': 'I completed my Master\'s in Information Technology at Åbo Akademi University in 2026, with published research on AI-driven design systems.',
    'about.whatIValue': 'What I Value',
    'about.value1': 'Component-Driven Development with React, TypeScript & Storybook',
    'about.value2': 'Focus on UI consistency, accessibility, and design system best practices',
    'about.value3': 'Strong collaboration with design, product, and back-end teams',
    'about.value4': 'Advocate for testing, documentation, and code maintainability',
    'about.value5': 'Always learning and building especially where front-end meets AI and emerging tech',
    'about.quickFacts': 'Quick Facts',
    'about.experience': 'Experience',
    'about.companies': 'Companies',
    'about.projects': 'Projects',
    'about.education': 'Education',
    'about.location': 'Location',
    'about.technicalExpertise': 'Technical Expertise',
    // Contact translations
    'contact.title': 'Ready to bring your ideas to life? Let\'s discuss your next project or just have a conversation',
    'contact.getInTouch': 'Get in Touch',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    // Footer translations
    'footer.description': 'Developer expertise on building scalable, modern UIs using clean architecture and strong design system principles.',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.about': 'About',
    'footer.experience': 'Experience',
    'footer.projects': 'Projects',
    'footer.contact': 'Contact',
    'footer.webDevelopment': 'Web Development',
    'footer.frontendDevelopment': 'Frontend Development',
    'footer.backendDevelopment': 'Backend Development',
    'footer.technicalConsulting': 'Technical Consulting',
    'footer.copyright': 'All rights reserved.',
    'footer.madeWith': 'Made with',
    'footer.using': 'using React & Tailwind CSS',
  },
  fi: {
    'a11y.skipToContent': 'Siirry pääsisältöön',
    'a11y.skillCategories': 'Taitokategoriat',
    'a11y.openChat': 'Avaa keskustelu',
    'a11y.closeChat': 'Sulje keskustelu',
    'a11y.closeChatWindow': 'Sulje keskusteluikkuna',
    'a11y.chatInput': 'Kysy Bikashista',
    'a11y.sendMessage': 'Lähetä viesti',
    'a11y.switchToFinnish': 'Vaihda suomeksi',
    'a11y.switchToEnglish': 'Vaihda englanniksi',
    // Navigation translations
    'nav.about': 'Tietoja',
    'nav.experience': 'Kokemus',
    'nav.education': 'Koulutus', 
    'nav.projects': 'Projektit',
    'nav.contact': 'Yhteystiedot',
    // Hero translations
    'hero.discoverJourney': 'Tutustu Matkaani',
    'hero.learnMore': 'Lue Lisää',
    'hero.downloadResume': 'Lataa CV',
    'hero.resume': 'CV',
    'hero.viewWork': 'Tutustu projekteihin',
    'hero.introduction': 'Rakennan design-järjestelmiä ja full stack -sovelluksia uudelleenkäytettävistä käyttöliittymistä rajapintoihin ja käyttöönottoon.',
    'hero.scrollToWork': 'Siirry projekteihin',
    // About translations
    'about.title': 'Tietoja Minusta',
    'about.subtitle': 'Kehittäjä, joka on erikoistunut skaalautuvien, modernien käyttöliittymien rakentamiseen puhtaan arkkitehtuurin ja vahvojen suunnittelujärjestelmien periaatteiden avulla',
    'about.myJourney': 'Matkani',
    'about.description1': 'Olen full stack -ohjelmistokehittäjä, joka on erikoistunut design-järjestelmiin ja käyttöliittymäalustoihin.',
    'about.description2': 'Datadrivers Oy:ssä vastaan yrityksen yhteisestä design-järjestelmästä ja olen toteuttanut viisi työkalua alusta loppuun tietokantasuunnittelusta ja rajapinnoista käyttöönottoon.',
    'about.description3': 'Aiemmin Metsossa osallistuin komponenttikirjastojen rakentamiseen. Niitä on ladattu npm:stä yli 100 000 kertaa, ja ne tukevat useita tuotetiimejä.',
    'about.description4': 'Suoritin tietotekniikan maisterin tutkinnon Åbo Akademissa vuonna 2026. Julkaistussa tutkimuksessani käsittelin tekoälyä hyödyntäviä design-järjestelmiä.',
    'about.whatIValue': 'Mitä Arvostan',
    'about.value1': 'Komponenttipohjainen kehitys Reactilla, TypeScriptillä ja Storybookilla',
    'about.value2': 'Keskittyminen käyttöliittymän johdonmukaisuuteen, saavutettavuuteen ja suunnittelujärjestelmien parhaisiin käytäntöihin',
    'about.value3': 'Vahva yhteistyö suunnittelu-, tuote- ja backend-tiimien kanssa',
    'about.value4': 'Testauksen, dokumentoinnin ja koodin ylläpidettävyyden puolestapuhuja',
    'about.value5': 'Jatkuva oppiminen ja rakentaminen erityisesti siellä, missä frontend kohtaa tekoälyn ja uusien teknologioiden',
    'about.quickFacts': 'Nopeat Tiedot',
    'about.experience': 'Kokemus',
    'about.companies': 'Yritykset',
    'about.projects': 'Projektit',
    'about.education': 'Koulutus',
    'about.location': 'Sijainti',
    'about.technicalExpertise': 'Tekninen Osaaminen',
    // Contact translations
    'contact.title': 'Valmis toteuttamaan ideasi? Keskustellaan seuraavasta projektistasi tai jutellaan vain',
    'contact.getInTouch': 'Ota Yhteyttä',
    'contact.email': 'Sähköposti',
    'contact.phone': 'Puhelin',
    'contact.location': 'Sijainti',
    // Footer translations
    'footer.description': 'Kehittäjä, joka on erikoistunut skaalautuvien, modernien käyttöliittymien rakentamiseen puhtaan arkkitehtuurin ja vahvojen suunnittelujärjestelmien periaatteiden avulla.',
    'footer.quickLinks': 'Pikavalinnat',
    'footer.services': 'Palvelut',
    'footer.about': 'Tietoja',
    'footer.experience': 'Kokemus',
    'footer.projects': 'Projektit',
    'footer.contact': 'Yhteystiedot',
    'footer.webDevelopment': 'Web-kehitys',
    'footer.frontendDevelopment': 'Frontend-kehitys',
    'footer.backendDevelopment': 'Backend-kehitys',
    'footer.technicalConsulting': 'Tekninen konsultointi',
    'footer.copyright': 'Kaikki oikeudet pidätetään.',
    'footer.madeWith': 'Tehty',
    'footer.using': 'käyttäen React & Tailwind CSS',
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem('portfolio-language') === 'fi' ? 'fi' : 'en'
  );

  useEffect(() => {
    localStorage.setItem('portfolio-language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

