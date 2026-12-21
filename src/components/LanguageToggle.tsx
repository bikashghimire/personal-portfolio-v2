import React from 'react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';

type LanguageToggleProps = {
  className?: string;
};

const LanguageToggle: React.FC<LanguageToggleProps> = ({ className }) => {
  const { language, setLanguage, t } = useTranslation();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fi' : 'en');
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? t('a11y.switchToFinnish') : t('a11y.switchToEnglish')}
      className={`text-xs font-medium border-[#d8f52b] bg-transparent hover:bg-[#d8f52b] hover:text-[#14202f] dark:hover:text-[#14202f] ${className ?? 'text-foreground'}`}
    >
      {language === 'en' ? 'FI' : 'EN'}
    </Button>
  );
};

export default LanguageToggle;
