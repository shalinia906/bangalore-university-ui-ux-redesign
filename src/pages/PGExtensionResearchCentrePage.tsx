import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

interface Props { onNavigate: (path: string) => void }

export const PGExtensionResearchCentrePage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="pg-extension-page">
      <Breadcrumb items={[
        { label: 'Home', href: '/' },
        { label: 'Academics', href: '/official/academics' },
        { label: 'PG Extension & Research Centre' }
      ]} onNavigate={onNavigate} />

      <section className="page-title-band">
        <div className="page-title-inner">
          <div className="page-kicker">BANGALORE UNIVERSITY</div>
          <h1>PG Extension &amp; Research Centre</h1>
          <p>Post Graduate Extension and Research Centres of Bangalore University</p>
        </div>
      </section>

      <main className="pg-centres-wrap">
        <h2>PG Extension &amp; Research Centres</h2>
        <div className="pg-centres-grid">
          <article className="pg-centre-card">
            <div className="pg-centre-number">01</div>
            <div>
              <h3>Kolar PG Centre</h3>
              <p>Post Graduate Centre at Kolar, Bangalore University.</p>
              <span className="pg-centre-note">Established during 1994–95</span>
            </div>
          </article>

          <article className="pg-centre-card">
            <div className="pg-centre-number">02</div>
            <div>
              <h3>Ramanagara PG Centre</h3>
              <p>P.G Center, Ramanagara</p>
              <div className="pg-centre-meta">
                <span><strong>Location:</strong> Ramanagara</span>
                <span><strong>College Code:</strong> U20GNL0289</span>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
};
