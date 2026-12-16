import React from 'react';
import { 
  Building2, 
  GraduationCap, 
  Landmark, 
  ExternalLink, 
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';

interface ImportantLinksSectionProps {
  onNavigate: (path: string) => void;
}

export const ImportantLinksSection: React.FC<ImportantLinksSectionProps> = ({ onNavigate }) => {
  const linkGroups = [
    {
      title: 'University & Governance',
      icon: Building2,
      links: [
        { label: 'About Bangalore University', href: '/about' },
        { label: 'Vice-Chancellor Secretariat', href: '/administration#vice-chancellor' },
        { label: 'The Syndicate & Academic Council', href: '/administration#authorities' },
        { label: 'Internal Quality Assurance (IQAC)', href: '/about#iqac' },
        { label: 'Right to Information (RTI)', href: '/about#rti' },
        { label: 'Prasaranga Publications & Sales', href: '/facilities#prasaranga' },
      ],
    },
    {
      title: 'Students & Academics',
      icon: GraduationCap,
      links: [
        { label: 'Online Examination Results', href: '/examination#results' },
        { label: 'UUCMS Karnataka State Portal', href: 'https://uucms.karnataka.gov.in', isExternal: true },
        { label: 'Online Fee Payment (SBI Collect)', href: 'https://www.onlinesbi.sbi/sbicollect/icollecthome.htm', isExternal: true },
        { label: 'State Scholarship Portal (SSP)', href: 'https://ssp.postmatric.karnataka.gov.in', isExternal: true },
        { label: 'Central Library Knowledge Portal', href: '/facilities#library' },
        { label: 'Hostel Admissions & Mess Rules', href: '/student-life#hostels' },
      ],
    },
    {
      title: 'Government & National Bodies',
      icon: Landmark,
      links: [
        { label: 'Government of Karnataka Portal', href: 'https://karnataka.gov.in', isExternal: true },
        { label: 'University Grants Commission (UGC)', href: 'https://www.ugc.gov.in', isExternal: true },
        { label: 'NAAC Accreditation Assessment', href: '/about#naac' },
        { label: 'NIRF National Rankings', href: 'https://www.nirfindia.org', isExternal: true },
        { label: 'National Academic Depository (NAD)', href: 'https://nad.digitallocker.gov.in', isExternal: true },
        { label: 'All India Survey (AISHE)', href: 'https://aishe.gov.in', isExternal: true },
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {linkGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div key={idx} className="space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-slate-200 text-slate-900 font-bold text-sm">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-900 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{group.title}</span>
                </div>

                <ul className="space-y-2">
                  {group.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      {link.isExternal ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-slate-600 hover:text-blue-900 flex items-center justify-between p-1.5 rounded-md hover:bg-slate-50 transition-colors group/item"
                        >
                          <span className="group-hover/item:translate-x-0.5 transition-transform">
                            {link.label}
                          </span>
                          <ExternalLink className="w-3 h-3 text-slate-400 group-hover/item:text-blue-900" />
                        </a>
                      ) : (
                        <button
                          onClick={() => onNavigate(link.href)}
                          className="w-full text-left text-xs text-slate-600 hover:text-blue-900 flex items-center justify-between p-1.5 rounded-md hover:bg-slate-50 transition-colors group/item"
                        >
                          <span className="group-hover/item:translate-x-0.5 transition-transform">
                            {link.label}
                          </span>
                          <ArrowRight className="w-3 h-3 text-slate-400 group-hover/item:text-blue-900" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
