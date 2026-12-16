import React from 'react';
import { Breadcrumb } from './Breadcrumb';

type Props = {
  title: string;
  breadcrumb: string;
  breadcrumbHref: string;
  image: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
  sidebarSections?: string[];
  fallbackClassName?: string;
};
const slugify = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sectionIntro = (label: string, unitTitle: string) => {
  const descriptions: Record<string, string> = {
    'About': `This section introduces the purpose and role of ${unitTitle}. Verified University information can be added here.`,
    'Aims and Objectives': `This section is for the verified aims and objectives of ${unitTitle}.`,
    'Courses Offered': `Details of courses offered by ${unitTitle} will be published here when confirmed by the University.`,
    'Activities': `This section is reserved for verified activities and updates from ${unitTitle}.`,
    'Director': `The current Director or authorised in-charge details for ${unitTitle} will be added here after verification.`,
    'Address': `The verified postal address and contact location for ${unitTitle} will be added here.`,
    'Leadership': `This section introduces the leadership and responsible officers of ${unitTitle} when their details are confirmed.`,
    'Vision': `The University's approved vision statement for ${unitTitle} can be maintained in this section.`,
    'Mission': `The University's approved mission statement for ${unitTitle} can be maintained in this section.`,
    'Objectives': `This section is reserved for the approved objectives of ${unitTitle}.`,
    'Policies & Initiatives': `Verified policies and initiatives applicable to ${unitTitle} can be listed in this section.`,
    'Action Plan': `Approved action plans and implementation updates for ${unitTitle} can be maintained here.`,
    'Resources': `Official documents and resources associated with ${unitTitle} can be added here.`,
    'Useful Links': `Verified University and public-service links relevant to ${unitTitle} can be maintained here.`,
    'Contact': `Verified contact information for ${unitTitle} will be published here.`,
  };
  return descriptions[label] || `Verified ${label.toLowerCase()} information for ${unitTitle} can be maintained here through the University CMS.`;
};

export const UnitPageLayout: React.FC<Props> = ({ title, breadcrumb, breadcrumbHref, image, onNavigate, children, sidebarSections, fallbackClassName = 'unit-detail-section' }) => {
  const childSections = React.Children.toArray(children)
    .filter((child: any) => React.isValidElement(child) && typeof child.props?.title === 'string')
    .map((child: any) => ({ title: child.props.title as string, id: slugify(child.props.title) }));
  const sections = sidebarSections
    ? sidebarSections.map(label => ({ title: label, id: slugify(label) }))
    : childSections;
  const missingSections = (sidebarSections || []).filter(label => !childSections.some(section => section.id === slugify(label)));

  return <div className="institutional-page unit-detail-page min-h-screen bg-slate-50">
    <Breadcrumb items={[{ label: breadcrumb, href: breadcrumbHref }, { label: title }]} onNavigate={onNavigate} />
    <main className="unit-detail-layout">
      <aside className="unit-detail-sidebar" aria-label={`${title} sections`}><h2>{title}</h2><nav>{sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</nav></aside>
      <div className="unit-detail-content"><h1>{title}</h1><img className="unit-detail-banner" src={image} alt="Bangalore University" />{children}
        {missingSections.map(label => <section key={slugify(label)} id={slugify(label)} className={fallbackClassName}>
          <h2>{label}</h2><p>{sectionIntro(label, title)}</p>
        </section>)}
      </div>
    </main>
  </div>;
};
