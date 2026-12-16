import React from 'react';
import { Search, UserCheck, ExternalLink, Phone, LogIn } from 'lucide-react';
import { UniversityLogo } from './UniversityLogo';

interface HeaderProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  onOpenLoginModal: () => void;
  onOpenUserLogin: () => void;
}

type HeaderShortcut = { label: string; href?: string; external?: boolean; path?: string; highlight?: boolean };

const shortcuts: HeaderShortcut[] = [
  { label: 'About BU', path: '/about' },
  { label: 'NIRF', path: '/nirf' },
  { label: 'Online Payment', path: '/online-payment' },
  { label: 'Online Services', path: '/online-services' },
  { label: 'IQAC', path: '/about#iqac' },
  { label: 'Syllabus', path: '/academics#syllabus' },
  { label: 'Results', path: '/examination#results' },
  { label: 'UUCMS', href: 'https://uucms.karnataka.gov.in', external: true },
  { label: 'Admissions & Fee', path: '/admissions' },
  { label: 'Helpdesk', path: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ onNavigate, onOpenSearch, onOpenLoginModal, onOpenUserLogin }) => {
  const openShortcut = (item: HeaderShortcut) => {
    if (item.external && item.href) window.open(item.href, '_blank', 'noopener,noreferrer');
    else if (item.path) onNavigate(item.path);
  };

  return (
    <header className="bu-header">
      <div className="bu-header-main">
        <button onClick={() => onNavigate('/')} className="bu-header-identity" aria-label="Bangalore University home">
          <UniversityLogo variant="dark" size="md" />
        </button>

        <div className="bu-header-actions">
          <button onClick={onOpenSearch} className="header-action" aria-label="Search"><Search className="w-4 h-4" /> Search</button>
          <button onClick={onOpenLoginModal} className="primary-action"><UserCheck className="w-4 h-4" /> Portals</button>
          <button onClick={onOpenUserLogin} className="primary-action login-action"><LogIn className="w-4 h-4" /> LOGIN</button>
        </div>
      </div>

      <div className="bu-shortcuts-wrap">
        <div className="bu-shortcuts" aria-label="Important university links">
          {shortcuts.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`bu-shortcut ${item.highlight ? 'highlight' : ''}`}
              onClick={() => openShortcut(item)}
            >
              {item.label}
              {item.external && <ExternalLink className="w-3 h-3" />}
            </button>
          ))}
        </div>
      </div>

      <div className="bu-header-meta">
        <div className="bu-header-meta-inner">
          <span>Jnana Bharathi Campus • Bengaluru, Karnataka</span>
          <span className="bu-header-meta-right"><Phone className="w-3 h-3" /> Helpdesk: 080-22961000</span>
        </div>
      </div>
    </header>
  );
};
