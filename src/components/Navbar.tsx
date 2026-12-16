import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, ExternalLink, Menu, Search, X } from 'lucide-react';
import { OfficialMenuNode, OfficialMenuSection } from '../data/officialMenu';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  language: 'EN' | 'KN';
  sections: OfficialMenuSection[];
}

type ExpandedState = Record<string, boolean>;

const nodeKey = (parent: string, id: string) => `${parent}:${id}`;

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, onOpenSearch, language, sections }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0]?.id || '');
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [activeNestedId, setActiveNestedId] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const currentSection = useMemo(
    () => sections.find((section) => section.id === activeSection) ?? sections[0],
    [activeSection, sections]
  );

  useEffect(() => {
    const active = sections.find((section) =>
      currentPath === section.href || currentPath.startsWith(`${section.href}/`)
    );
    if (active) { setActiveSection(active.id); setActiveNestedId(null); }
  }, [currentPath, sections]);

  useEffect(() => {
    if (!isMenuOpen) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const go = (href?: string, external?: boolean) => {
    if (!href) return;
    closeMenu();
    if (external) window.open(href, '_blank', 'noopener,noreferrer');
    else onNavigate(href);
  };

  const toggleNode = (parent: string, node: OfficialMenuNode) => {
    if (node.children?.length) {
      const key = nodeKey(parent, node.id);
      setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
    } else {
      go(node.href, node.external);
    }
  };

  if (!currentSection) return null;

  const renderMobileTree = (nodes: OfficialMenuNode[], parent = currentSection.id) => (
    <div className="bu-mobile-tree">
      {nodes.map((node) => {
        const key = nodeKey(parent, node.id);
        const open = !!expanded[key];
        return (
          <div key={key} className="bu-mobile-node">
            <button onClick={() => toggleNode(parent, node)} className="bu-mobile-node-button">
              <span>{node.label}</span>
              {node.children?.length ? <ChevronRight className={`h-4 w-4 ${open ? 'rotate-90' : ''}`} /> : node.external ? <ExternalLink className="h-3.5 w-3.5" /> : null}
            </button>
            {open && node.children && renderMobileTree(node.children, key)}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      <nav id="main-navigation-bar" className="bu-nav" aria-label="Main navigation">
        <div className="bu-nav-inner">
          <button className="bu-nav-brand" onClick={() => onNavigate('/')} aria-label="Bangalore University home">
            <span className="bu-brand-dot" />
            <span>{language === 'KN' ? 'ಬೆಂಗಳೂರು ವಿಶ್ವವಿದ್ಯಾಲಯ' : 'Bangalore University'}</span>
          </button>

          <div className="bu-nav-actions">
            <button className="bu-nav-search" onClick={onOpenSearch} aria-label="Search university website">
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
            <button
              ref={menuButtonRef}
              className={`bu-menu-trigger ${isMenuOpen ? 'is-open' : ''}`}
              onClick={() => setIsMenuOpen((value) => !value)}
              aria-expanded={isMenuOpen}
              aria-controls="bu-side-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && <div className="bu-menu-backdrop" onClick={closeMenu} aria-hidden="true" />}

      <aside id="bu-side-menu" className={`bu-side-menu ${isMenuOpen ? 'is-open' : ''}`} aria-label="Bangalore University menu" aria-hidden={!isMenuOpen}>
        <div className="bu-side-head">
          <button onClick={() => go('/')} className="bu-side-identity">
            <div className="bu-side-mark">BU</div>
            <div>
              <strong>BANGALORE UNIVERSITY</strong>
              <span>Official website navigation</span>
              <small>Jnana Bharathi Campus • Est. 1964</small>
            </div>
          </button>
          <button className="bu-side-close" onClick={closeMenu} aria-label="Close menu"><X className="h-5 w-5" /></button>
        </div>

        <div className="bu-side-toolbar">
          <button onClick={() => { closeMenu(); onOpenSearch(); }}><Search className="h-4 w-4" /> Search</button>
          <button onClick={() => go('/contact')}>Contact</button>
        </div>

        <div className={`bu-side-content ${currentSection.children?.length ? 'has-submenu' : 'no-submenu'} ${activeNestedId ? 'has-third' : ''}`}>
          <div className="bu-side-primary" role="navigation" aria-label="University sections">
            {sections.map((section) => (
              <button
                key={section.id}
                className={`bu-menu-group-button ${activeSection === section.id ? 'active' : ''}`}
                onMouseEnter={() => { setActiveSection(section.id); setActiveNestedId(null); }}
                onFocus={() => { setActiveSection(section.id); setActiveNestedId(null); }}
                onClick={() => {
                  // Main-menu items with children behave as fly-out selectors.
                  // They stay inside the menu and reveal the adjacent submenu.
                  if (section.children?.length) {
                    setActiveSection(section.id);
                    setActiveNestedId(null);
                  } else {
                    go(section.href);
                  }
                }}
              >
                <span>{section.label}</span>
                {section.children?.length ? <ChevronRight className="h-4 w-4" /> : null}
              </button>
            ))}
          </div>

          {currentSection.children?.length ? <div className="bu-side-submenu" aria-label={`${currentSection.label} submenu`}>
            <div className="bu-desktop-tree">
              {currentSection.children.map((node) => (
                <div key={nodeKey(currentSection.id, node.id)} className="bu-tree-node">
                  <button
                    className={`bu-submenu-link ${node.children?.length ? 'has-children' : ''} ${activeNestedId === node.id ? 'nested-active' : ''}`}
                    onMouseEnter={() => node.children?.length && setActiveNestedId(node.id)}
                    onFocus={() => node.children?.length && setActiveNestedId(node.id)}
                    onClick={() => node.children?.length ? setActiveNestedId(node.id) : go(node.href, node.external)}
                  >
                    <span>{node.label}</span>
                    {node.children?.length ? <ChevronRight className="h-3.5 w-3.5" /> : node.external ? <ExternalLink className="h-3.5 w-3.5" /> : null}
                  </button>
                </div>
              ))}
            </div>

            <div className="bu-mobile-only-tree">
              {renderMobileTree(currentSection.children)}
            </div>
          </div> : null}

          <div className={`bu-side-third ${activeNestedId ? 'is-visible' : ''}`} aria-label="Nested submenu">
            {currentSection.children.find((node) => node.id === activeNestedId)?.children?.map((child) => (
              <button key={child.id} className="bu-third-link" onClick={() => child.children?.length ? undefined : go(child.href, child.external)}>
                <span>{child.label}</span>
                {child.external ? <ExternalLink className="h-3 w-3" /> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="bu-side-footer">
          <div className="bu-quick-label">QUICK PORTALS &amp; UTILITIES</div>
          <div className="bu-quick-links">
            <button onClick={() => go('https://uucms.karnataka.gov.in', true)}>UUCMS ↗</button>
            <button onClick={() => go('/examination#results')}>Results Portal</button>
            <button onClick={() => go('/online-payment')}>Online Fee Payment</button>
            <button onClick={() => go('https://ssp.postmatric.karnataka.gov.in', true)}>SSP Scholarships ↗</button>
          </div>
          <div className="bu-helpdesk">Bangalore University • Jnana Bharathi Campus</div>
        </div>
      </aside>
    </>
  );
};
