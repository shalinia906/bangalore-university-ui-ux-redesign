import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { officialMenuSections, OfficialMenuNode } from '../data/officialMenu';

interface BreadcrumbProps {
  items: {
    label: string;
    href?: string;
  }[];
  onNavigate: (path: string) => void;
}

// Breadcrumbs are used by many independently-built pages. Resolve missing
// parent links centrally so every breadcrumb trail behaves consistently.
const fixedRoutes: Record<string, string> = {
  'About BU': '/about',
  'About University': '/about',
  'Authorities': '/official/authorities',
  'Administrators': '/administration',
  'Administration': '/administration',
  'Academics': '/academics',
  'Departments': '/departments',
  'Research': '/research',
  'Students': '/official/students',
  'Student Life': '/student-life',
  'Facilities': '/facilities',
  'Cells': '/official/cells',
  'Centres': '/official/centres',
  'Alumni': '/official/alumni',
  'Information Corner': '/notifications',
  'Links': '/official/links',
  'Picture Gallery': '/official/picture-gallery',
  'Gallery': '/official/picture-gallery',
  'Contact': '/contact',
  'Contact Us': '/contact',
  'Constituent Units': '/official/about-bu/constituent-units',
  'UVCE': '/official/about-bu/constituent-units/uvce',
  'University Law College': '/official/about-bu/constituent-units/university-law-college',
  'University College of Physical Education': '/official/about-bu/constituent-units/physical-education',
};

const findMenuHrefByLabel = (label: string): string | undefined => {
  const section = officialMenuSections.find((item) => item.label === label);
  if (section?.href && !section.href.startsWith('http')) return section.href;

  const walk = (nodes: OfficialMenuNode[]): string | undefined => {
    for (const node of nodes) {
      if (node.label === label && node.href && !node.external && !node.href.startsWith('http')) return node.href;
      const nested = node.children ? walk(node.children) : undefined;
      if (nested) return nested;
    }
    return undefined;
  };

  for (const item of officialMenuSections) {
    const href = walk(item.children);
    if (href) return href;
  }
  return undefined;
};

const resolveHref = (label: string, href?: string) => href || fixedRoutes[label] || findMenuHrefByLabel(label);
const findCanonicalParent = (label: string, currentPath?: string): { label: string; href: string } | undefined => {
  const path = (currentPath || '').split('?')[0].split('#')[0];
  for (const section of officialMenuSections) {
    const direct = section.children?.find((node) => {
      const nodePath = (node.href || '').split('?')[0].split('#')[0];
      return node.label === label || (!!path && !!nodePath && nodePath === path);
    });
    if (direct) return { label: section.label, href: section.href };
  }
  return undefined;
};


export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onNavigate }) => {
  // Derive the canonical parent from the approved menu. This repairs legacy page
  // breadcrumbs such as Facilities → Bio-Park after Bio-Park moved to Cells.
  const normalizedItems = [...items];
  if (normalizedItems.length >= 2) {
    const leaf = normalizedItems[normalizedItems.length - 1];
    const canonicalParent = findCanonicalParent(leaf.label, typeof window !== 'undefined' ? window.location.pathname : undefined);
    if (canonicalParent && normalizedItems[normalizedItems.length - 2].label !== canonicalParent.label) {
      normalizedItems[normalizedItems.length - 2] = canonicalParent;
    }
  }
  return (
    <nav aria-label="Breadcrumb" className="bu-breadcrumb flex items-center space-x-1.5 text-xs text-slate-500 py-2.5 px-4 sm:px-6 lg:px-8 bg-slate-100 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto w-full flex items-center space-x-1.5 flex-wrap">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-1 hover:text-blue-900 text-slate-600 transition-colors font-medium"
          aria-label="Go to Home"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>

        {normalizedItems.map((item, idx) => {
          const isLast = idx === normalizedItems.length - 1;
          const href = resolveHref(item.label, item.href);
          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
              {isLast ? (
                <span className="font-bold text-slate-900 truncate max-w-[200px] sm:max-w-none" aria-current="page">
                  {item.label}
                </span>
              ) : href ? (
                <button
                  type="button"
                  onClick={() => onNavigate(href)}
                  className="hover:text-blue-900 hover:underline text-slate-600 transition-colors truncate max-w-[150px] sm:max-w-none font-medium cursor-pointer"
                  title={`Go to ${item.label}`}
                >
                  {item.label}
                </button>
              ) : (
                <span className="font-medium text-slate-600 truncate max-w-[150px] sm:max-w-none">{item.label}</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};
