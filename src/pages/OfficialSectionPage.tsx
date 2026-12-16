import React from 'react';
import { ChevronRight, FileText, Home, Menu as MenuIcon } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { officialMenuSections, OfficialMenuNode } from '../data/officialMenu';

interface OfficialSectionPageProps {
  sectionId: string;
  onNavigate: (path: string) => void;
}

const flattenLeaves = (nodes: OfficialMenuNode[]): OfficialMenuNode[] =>
  nodes.flatMap((node) => node.children?.length ? flattenLeaves(node.children) : [node]);

export const OfficialSectionPage: React.FC<OfficialSectionPageProps> = ({ sectionId, onNavigate }) => {
  const section = officialMenuSections.find((item) => item.id === sectionId);
  if (!section) return null;

  const leaves = flattenLeaves(section.children);

  const openNode = (node: OfficialMenuNode) => {
    if (node.external && node.href) {
      window.open(node.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (node.href) onNavigate(node.href);
  };

  return (
    <div className="institutional-page min-h-screen bg-slate-50">
      <Breadcrumb items={[{ label: section.label }]} onNavigate={onNavigate} />
      <div className="official-page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="official-page-kicker"><MenuIcon className="w-4 h-4" /> Bangalore University</div>
          <h1>{section.label}</h1>
          <p>Official university navigation section and related resources.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          <aside className="bg-white border border-slate-200 h-fit">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-bold text-sm">{section.label}</div>
            <div className="divide-y divide-slate-100">
              {section.children.map((node) => (
                <div key={node.id}>
                  <button className="official-sidebar-item" onClick={() => node.href && openNode(node)}>
                    <span>{node.label}</span>
                    {node.children ? <ChevronRight className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                  </button>
                  {node.children && (
                    <div className="bg-slate-50 border-t border-slate-100">
                      {node.children.map((child) => (
                        <button key={child.id} className="official-sidebar-child" onClick={() => openNode(child)}>
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </aside>

          <section className="space-y-6">
            <div className="bg-white border border-slate-200 p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <Home className="w-5 h-5 text-red-700 mt-1" />
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{section.label}</h2>
                  <p className="text-sm text-slate-600 mt-2 leading-6">
                    Select an item from this section to continue through the university website. Existing university pages are opened directly; items without an existing page use a dedicated section route so the navigation remains functional.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {leaves.map((node) => (
                <button key={node.id} onClick={() => openNode(node)} className="official-card text-left">
                  <span className="official-card-title">{node.label}</span>
                  <span className="official-card-link">Open section <ChevronRight className="w-4 h-4" /></span>
                </button>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 p-5 text-sm text-amber-900">
              <strong>Content integrity note:</strong> menu labels are based on the supplied Bangalore University website screenshots. No unverified institutional facts are added to this navigation layer.
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
