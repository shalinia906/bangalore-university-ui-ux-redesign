import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { officialMenuSections, OfficialMenuNode } from '../data/officialMenu';

interface OfficialDetailPageProps {
  path: string;
  onNavigate: (path: string) => void;
}

interface MatchResult {
  sectionLabel: string;
  sectionHref: string;
  node: OfficialMenuNode;
  ancestors: OfficialMenuNode[];
}

const findMatch = (path: string): MatchResult | undefined => {
  for (const section of officialMenuSections) {
    const walk = (nodes: OfficialMenuNode[], ancestors: OfficialMenuNode[] = []): MatchResult | undefined => {
      for (const node of nodes) {
        if (node.href === path) return { sectionLabel: section.label, sectionHref: section.href, node, ancestors };
        if (node.children) {
          const match = walk(node.children, [...ancestors, node]);
          if (match) return match;
        }
      }
      return undefined;
    };
    const result = walk(section.children);
    if (result) return result;
  }
  return undefined;
};


export const OfficialDetailPage: React.FC<OfficialDetailPageProps> = ({ path, onNavigate }) => {
  const match = findMatch(path);
  const label = match?.node.label ?? path.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') ?? 'University Section';
  const hasVerifiedContent = Boolean(match?.node.content?.trim());

  return (
    <div className="institutional-page min-h-screen bg-slate-50">
      <Breadcrumb
        items={match ? [
          { label: match.sectionLabel, href: match.sectionHref },
          ...match.ancestors.map((ancestor) => ({ label: ancestor.label, href: ancestor.href })),
          { label }
        ] : [{ label: 'Bangalore University', href: '/' }, { label }]}
        onNavigate={onNavigate}
      />
      {hasVerifiedContent && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <section className="bg-white border border-slate-200 p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{label}</h1>
            <div className="mt-4 whitespace-pre-line text-sm text-slate-700 leading-7">{match?.node.content}</div>
          </section>
        </main>
      )}
    </div>
  );
};
