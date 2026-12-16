import React from 'react';
import { Accessibility, Languages, Moon, Sun } from 'lucide-react';

interface Props {
  language: 'EN' | 'KN';
  onToggleLanguage: () => void;
  fontSizeLevel: number;
  onFontSizeChange: (level: number) => void;
  isHighContrast: boolean;
  onToggleContrast: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

type UtilityLink = { label: string; path: string };

const utilityLinks: UtilityLink[] = [
  { label: 'Site Map', path: '/site-map' },
  { label: 'Department', path: '/departments' },
  { label: 'Enquiry Numbers', path: '/contact#enquiry' },
  { label: 'Faculty and Staff', path: '/faculty-staff' },
];

export const TopUtilityBar: React.FC<Props> = ({
  language,
  onToggleLanguage,
  fontSizeLevel,
  onFontSizeChange,
  isHighContrast,
  onToggleContrast,
  theme,
  onToggleTheme,
}) => {
  return (
    <div className="bu-utility-bar">
      <div className="bu-utility-inner">
        <div className="bu-utility-government">
          <span>Government of Karnataka</span>
          <span className="bu-utility-separator">|</span>
          <span>Higher Education Department</span>
        </div>

        <div className="bu-utility-tools" aria-label="University utility links">
          <button
            onClick={onToggleContrast}
            className={isHighContrast ? 'bu-utility-link is-active' : 'bu-utility-link'}
            aria-pressed={isHighContrast}
          >
            <Accessibility className="h-3.5 w-3.5" /> Accessibility
          </button>

          {utilityLinks.map((item) => (
            <React.Fragment key={item.label}>
              <span className="bu-utility-separator" aria-hidden="true">|</span>
              <a className="bu-utility-link" href={item.path}>
                {item.label}
              </a>
            </React.Fragment>
          ))}

          <span className="bu-utility-separator" aria-hidden="true">|</span>
          <button
            className={`bu-font-control ${fontSizeLevel < 0 ? 'is-active' : ''}`}
            onClick={() => onFontSizeChange(fontSizeLevel - 1)}
            disabled={fontSizeLevel <= -10}
            aria-label="Decrease text size"
          >A-</button>
          <button
            className={`bu-font-control ${fontSizeLevel === 0 ? 'is-active' : ''}`}
            onClick={() => onFontSizeChange(0)}
            aria-label="Normal text size"
          >A</button>
          <button
            className={`bu-font-control ${fontSizeLevel > 0 ? 'is-active' : ''}`}
            onClick={() => onFontSizeChange(fontSizeLevel + 1)}
            disabled={fontSizeLevel >= 10}
            aria-label="Increase text size"
          >A+</button>

          <span className="bu-utility-separator" aria-hidden="true">|</span>
          <button onClick={onToggleTheme} className="bu-utility-link" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />} {theme === 'light' ? 'Dark' : 'Light'}
          </button>

          <span className="bu-utility-separator" aria-hidden="true">|</span>
          <button onClick={onToggleLanguage} className="bu-utility-link" aria-label="Change language">
            <Languages className="h-3.5 w-3.5" /> {language === 'EN' ? 'ಕನ್ನಡ' : 'English'}
          </button>
        </div>
      </div>
    </div>
  );
};
