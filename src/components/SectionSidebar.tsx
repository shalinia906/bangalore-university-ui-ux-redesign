import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

type SidebarItem = { id: string; label: string; href?: string };

interface SectionSidebarProps {
  title: string;
  items: SidebarItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onNavigate: (path: string) => void;
}

export const SectionSidebar: React.FC<SectionSidebarProps> = ({
  title,
  items,
  activeId,
  onSelect,
  onNavigate,
}) => (
  <aside className="section-sidebar" aria-label={`${title} navigation`}>
    <div className="section-sidebar-heading">{title}</div>
    <button className="section-sidebar-home" onClick={() => onNavigate('/')}>
      <Home className="h-4 w-4" />
      <span>Home</span>
    </button>
    <div className="section-sidebar-list">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            className={`section-sidebar-item ${active ? 'active' : ''}`}
            onClick={() => {
              if (onSelect) onSelect(item.id);
              else if (item.href) onNavigate(item.href);
            }}
            aria-current={active ? 'page' : undefined}
          >
            <span>{item.label}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  </aside>
);
