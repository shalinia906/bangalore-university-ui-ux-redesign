import React from 'react';
import { Download, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { statutoryOfficers } from '../data/administration';
import type { Officer } from '../types';

interface OfficerProfilePageProps {
  officerId: string;
  onNavigate: (path: string) => void;
  override?: Partial<Officer>;
}

export const OfficerProfilePage: React.FC<OfficerProfilePageProps> = ({ officerId, onNavigate, override }) => {
  const baseOfficer = statutoryOfficers.find((item) => item.id === officerId);
  const officer = baseOfficer ? { ...baseOfficer, ...(override || {}) } : undefined;

  if (!officer) {
    return (
      <div className="institutional-page min-h-screen">
        <Breadcrumb items={[{ label: 'Administrators', href: '/administration' }, { label: 'Profile' }]} onNavigate={onNavigate} />
        <main className="administrator-bu-page administrator-empty">
          <h1>Officer profile not found</h1>
        </main>
      </div>
    );
  }

  const initials = officer.name
    .replace(/^(Shri\.|Dr\.|Prof\.|Prof\. Dr\.)\s*/i, '')
    .split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

  return (
    <div className="institutional-page min-h-screen">
      <Breadcrumb
        items={[{ label: 'Administrators', href: '/administration' }, { label: officer.name }]}
        onNavigate={onNavigate}
      />

      <main className="administrator-bu-page">
        <header className="administrator-bu-heading">
          <h1>{officer.designation}</h1>
        </header>

        <section className="administrator-bu-identity" aria-label={`${officer.designation} profile`}>
          {officer.image ? (
            <img src={officer.image} alt={officer.imageAlt || officer.name} className="administrator-bu-photo" />
          ) : (
            <div className="administrator-bu-placeholder" aria-label="Official profile image unavailable">
              <span>{initials}</span><UserRound aria-hidden="true" />
            </div>
          )}
          <h2>{officer.name}</h2>
          <div className="administrator-bu-designation">{officer.designation}</div>
          {officer.nameKn && <div className="administrator-bu-kannada">{officer.nameKn}</div>}
        </section>

        <section className="administrator-bu-biography">
          <h3>{officer.designation}, Bangalore University</h3>
          {officer.biography?.split(/\n\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {officer.qualifications && <p><strong>Qualifications / Role:</strong> {officer.qualifications}</p>}
        </section>

        {(officer.officeAddress || officer.email || officer.phone) && (
          <section className="administrator-bu-contact" aria-label="Contact details">
            <h3>Contact</h3>
            {officer.officeAddress && <p><MapPin aria-hidden="true" /><span><strong>Office / Address:</strong> {officer.officeAddress}</span></p>}
            {officer.email && <p><Mail aria-hidden="true" /><span><strong>Email:</strong> <a href={`mailto:${officer.email}`}>{officer.email}</a></span></p>}
            {officer.phone && <p><Phone aria-hidden="true" /><span><strong>Phone:</strong> {officer.phone}</span></p>}
          </section>
        )}

        {officer.profilePdf && (
          <div className="administrator-bu-actions">
            <a href={officer.profilePdf} download>Download Profile PDF <Download aria-hidden="true" /></a>
          </div>
        )}
      </main>
    </div>
  );
};
