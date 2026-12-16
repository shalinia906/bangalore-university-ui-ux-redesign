import React from 'react';
import { ChevronRight, Menu as MenuIcon } from 'lucide-react';
import { officialMenuSections, type OfficialMenuNode, type OfficialMenuSection } from '../data/officialMenu';

interface Props { onNavigate: (path: string) => void; }

type FlatLink = { label: string; href: string; depth: number; external?: boolean };

const flattenItems = (items: OfficialMenuNode[] = [], depth = 0): FlatLink[] =>
  items.flatMap((item) => {
    const own = item.href ? [{ label: item.label, href: item.href, depth, external: item.external }] : [];
    return [...own, ...flattenItems(item.children || [], depth + 1)];
  });

/**
 * Pass 144: Sitemap is generated from the same officialMenuSections data used by
 * the main MENU. This prevents the Site Map from drifting out of sync whenever
 * the public navigation hierarchy changes.
 */
export const SitemapPage: React.FC<Props> = ({ onNavigate }) => {
  const go = (href: string, external?: boolean) => {
    if (external || href.startsWith('http')) window.open(href, '_blank', 'noopener,noreferrer');
    else onNavigate(href);
  };

  return (
    <div className="bu-sitemap-page">
      <button className="bu-sitemap-menu-float" onClick={() => document.getElementById('main-navigation-bar')?.scrollIntoView({behavior:'smooth'})} aria-label="Open main menu">
        <MenuIcon className="h-6 w-6" /> <span>MENU</span>
      </button>
      <div className="bu-sitemap-title-wrap"><h1>SITEMAP</h1></div>
      <div className="bu-sitemap-container">
        <h2>Main Menu</h2>
        <div className="bu-sitemap-list">
          {officialMenuSections.map((group: OfficialMenuSection) => {
            const links = flattenItems(group.children || []);
            return (
              <section className="bu-sitemap-group" key={group.id}>
                <button className="bu-sitemap-group-title" onClick={() => group.href && go(group.href)}>
                  <span>{group.label}</span>
                  {links.length > 0 && <ChevronRight className="h-4 w-4 sitemap-chevron" />}
                </button>
                {links.length > 0 && (
                  <div className="bu-sitemap-children">
                    {links.map((link, index) => (
                      <button
                        key={`${group.id}-${link.href}-${index}`}
                        onClick={() => go(link.href, link.external)}
                        style={{ paddingLeft: `${link.depth * 20}px` }}
                      >
                        {link.depth > 0 ? '› ' : ''}{link.label}
                      </button>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
