import React, { useState, useEffect } from 'react';
import { TopUtilityBar } from './components/TopUtilityBar';
import { Header } from './components/Header';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { LoginPortalsModal } from './components/LoginPortalsModal';
import { LoginModal } from './components/LoginModal';
import { UniversityAIAssistant } from './components/UniversityAIAssistant';
import { GlobalConstantImage } from './components/GlobalConstantImage';

// Pages
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { AdministrationPage } from './pages/AdministrationPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ExaminationPage } from './pages/ExaminationPage';
import { ResearchPage } from './pages/ResearchPage';
import { ResearchDetailPage } from './pages/ResearchDetailPage';
import { StudentLifePage } from './pages/StudentLifePage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { FacilitiesUnitPage } from './pages/FacilitiesUnitPage';
import { HostelPage } from './pages/HostelPage';
import { OnlineServicesPage } from './pages/OnlineServicesPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ContactPage } from './pages/ContactPage';
import { CampusMapPage } from './pages/CampusMapPage';
import { SitemapPage } from './pages/SitemapPage';
import { OfficerProfilePage } from './pages/OfficerProfilePage';
import { NIRFPage } from './pages/NIRFPage';
import { OnlinePaymentPage } from './pages/OnlinePaymentPage';
import { OfficialSectionPage } from './pages/OfficialSectionPage';
import { OfficialDetailPage } from './pages/OfficialDetailPage';
import { EnquiryNumbersPage } from './pages/EnquiryNumbersPage';
import { CentresDetailPage } from './pages/CentresDetailPage';
import { StudentsDetailPage } from './pages/StudentsDetailPage';
import { AlumniPage } from './pages/AlumniPage';
import { AboutBUContentPage } from './pages/AboutBUContentPage';
import { PGExtensionResearchCentrePage } from './pages/PGExtensionResearchCentrePage';
import { AffiliatedCollegesPage } from './pages/AffiliatedCollegesPage';
import { LICReportsPage } from './pages/LICReportsPage';
import { ConstituentUnitPage } from './pages/ConstituentUnitPage';
import { UvceDepartmentPage } from './pages/UvceDepartmentPage';
import { SyndicatePage } from './pages/SyndicatePage';
import { PlanningBoardPage } from './pages/PlanningBoardPage';
import { StandingCommitteePage } from './pages/StandingCommitteePage';
import { SenatePage } from './pages/SenatePage';
import { DeansPage } from './pages/DeansPage';
import { OfficersDirectoryPage } from './pages/OfficersDirectoryPage';
import { GalleryPage } from './pages/GalleryPage';
import { GalleryAlbumPage } from './pages/GalleryAlbumPage';
import { FacultiesPage } from './pages/FacultiesPage';
import { AuthorityPage } from './pages/AuthorityPage';
import { ChairpersonCoordinatorPage } from './pages/ChairpersonCoordinatorPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { CommunityCollegesPage } from './pages/CommunityCollegesPage';
import { ConstituentCollegesPage } from './pages/ConstituentCollegesPage';
import { DepartmentDetailPage } from './pages/DepartmentDetailPage';
import { FacultyProfilePage } from './pages/FacultyProfilePage';
import { FacultyStaffPage } from './pages/FacultyStaffPage';
import { officialMenuSections, OfficialMenuSection } from './data/officialMenu';
import { AdminDashboard } from './pages/AdminDashboard';
import type { Officer } from './types';
import type { FacultyScholarOverrides, FacultyScholarOverride } from './data/facultyScholar';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const [language, setLanguage] = useState<'EN' | 'KN'>(() => (localStorage.getItem('bu-language') === 'KN' ? 'KN' : 'EN'));
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(() => {
    const saved = Number(localStorage.getItem('bu-font-size') ?? 0);
    return Number.isFinite(saved) ? Math.max(-10, Math.min(10, saved)) : 0;
  }); // -10 ... 0 (19px standard) ... +10
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => localStorage.getItem('bu-theme') === 'dark' ? 'dark' : 'light');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isUserLoginOpen, setIsUserLoginOpen] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => sessionStorage.getItem('bu-admin-auth') === '1');
  const [menuSections, setMenuSections] = useState<OfficialMenuSection[]>(() => {
    try {
      // Pass 82 corrected menu contract. This version intentionally invalidates older
      // cached menu layouts so removed legacy entries cannot reappear from localStorage.
      const menuVersion = 'pass166-research-approved-sync-v8';
      const savedVersion = localStorage.getItem('bu-cms-menu-version');
      const saved = localStorage.getItem('bu-cms-menu');
      const approvedTopLevelIds = [
        'home', 'authorities', 'administration', 'academics', 'research',
        'facilities', 'centres', 'students', 'cells', 'links', 'enquiry-numbers-main',
      ];
      const approvedAcademicIds = [
        'schools-departments', 'pg-extension-research-centre', 'affiliated-colleges', 'research-institutes',
        'cdoe', 'constituent-colleges', 'ugc-mmttc',
      ];

      const defaultsById = new Map(officialMenuSections.map((section) => [section.id, section]));
      let source: OfficialMenuSection[] = officialMenuSections;
      if (saved && savedVersion === menuVersion) {
        source = JSON.parse(saved) as OfficialMenuSection[];
      }

      // Keep CMS edits only for currently approved visible main-menu sections.
      const sourceById = new Map(source.map((section) => [section.id, section]));
      const cleaned = approvedTopLevelIds
        .map((id) => sourceById.get(id) || defaultsById.get(id))
        .filter(Boolean)
        .map((section) => JSON.parse(JSON.stringify(section))) as OfficialMenuSection[];

      const administration = cleaned.find((section) => section.id === 'administration');
      const defaultAdministration = defaultsById.get('administration');
      if (administration && defaultAdministration) {
        const savedChildren = new Map((administration.children || []).map((node) => [node.id, node]));
        administration.children = (defaultAdministration.children || []).map((node) =>
          JSON.parse(JSON.stringify(savedChildren.get(node.id) || node))
        );
      }

      const facilities = cleaned.find((section) => section.id === 'facilities');
      const defaultFacilities = defaultsById.get('facilities');
      if (facilities && defaultFacilities) {
        const savedChildren = new Map((facilities.children || []).map((node) => [node.id, node]));
        facilities.children = (defaultFacilities.children || []).map((node) => {
          const savedNode = savedChildren.get(node.id);
          const merged = JSON.parse(JSON.stringify(savedNode || node));
          // Keep the approved nested Unit Cell/Offices fly-out structure current.
          if (node.id === 'unit-cell-offices') merged.children = JSON.parse(JSON.stringify(node.children || []));
          return merged;
        });
      }

      const centres = cleaned.find((section) => section.id === 'centres');
      const defaultCentres = defaultsById.get('centres');
      if (centres && defaultCentres) {
        const savedChildren = new Map((centres.children || []).map((node) => [node.id, node]));
        centres.children = (defaultCentres.children || []).map((node) =>
          JSON.parse(JSON.stringify(savedChildren.get(node.id) || node))
        );
      }

      // Pass 163: Cells is an approved canonical structure. Always synchronize its
      // children from officialMenuSections so stale CMS/localStorage menus cannot
      // replace the approved 18-item Cells submenu with an older list.
      const cells = cleaned.find((section) => section.id === 'cells');
      const defaultCells = defaultsById.get('cells');
      if (cells && defaultCells) {
        cells.children = JSON.parse(JSON.stringify(defaultCells.children || []));
      }

      // Pass 166: Research is also a canonical approved structure. Always use the
      // exact eight approved Research submenu items so stale CMS/localStorage data
      // cannot reintroduce older Research entries.
      const research = cleaned.find((section) => section.id === 'research');
      const defaultResearch = defaultsById.get('research');
      if (research && defaultResearch) {
        research.children = JSON.parse(JSON.stringify(defaultResearch.children || []));
      }

      const academics = cleaned.find((section) => section.id === 'academics');
      const defaultAcademics = defaultsById.get('academics');
      if (academics && defaultAcademics) {
        const savedChildren = new Map((academics.children || []).map((node) => [node.id, node]));
        const defaultChildren = new Map((defaultAcademics.children || []).map((node) => [node.id, node]));
        academics.children = approvedAcademicIds
          .map((id) => savedChildren.get(id) || defaultChildren.get(id))
          .filter(Boolean)
          .map((node) => JSON.parse(JSON.stringify(node)));
      }

      localStorage.setItem('bu-cms-menu-version', menuVersion);
      localStorage.setItem('bu-cms-menu', JSON.stringify(cleaned));
      return cleaned;
    } catch {
      localStorage.setItem('bu-cms-menu-version', 'pass166-research-approved-sync-v8');
      const fallback = officialMenuSections.filter((section) => ['home','authorities','administration','academics','research','facilities','centres','students','cells','links','enquiry-numbers-main'].includes(section.id));
      localStorage.setItem('bu-cms-menu', JSON.stringify(fallback));
      return fallback;
    }
  });

  const [officerOverrides, setOfficerOverrides] = useState<Record<string, Partial<Officer>>>(() => { try { const v=localStorage.getItem('bu-cms-officers'); return v?JSON.parse(v):{}; } catch { return {}; } });
  const updateOfficerOverride = (id:string, value:Partial<Officer>) => { const next={...officerOverrides,[id]:value}; setOfficerOverrides(next); localStorage.setItem('bu-cms-officers',JSON.stringify(next)); };
  const [scholarOverrides, setScholarOverrides] = useState<FacultyScholarOverrides>(() => { try { return JSON.parse(localStorage.getItem('bu-cms-faculty-scholar') || '{}'); } catch { return {}; } });
  const updateScholarOverride = (key:string, value:FacultyScholarOverride) => { const next={...scholarOverrides,[key]:value}; setScholarOverrides(next); localStorage.setItem('bu-cms-faculty-scholar',JSON.stringify(next)); };

  const updateMenuSections = (next: OfficialMenuSection[]) => { setMenuSections(next); localStorage.setItem('bu-cms-menu', JSON.stringify(next)); };
  const resetMenuSections = () => {
    const approved = officialMenuSections.filter((section) => ['home','authorities','administration','academics','research','facilities','centres','students','cells','links','enquiry-numbers-main'].includes(section.id));
    localStorage.setItem('bu-cms-menu-version', 'pass166-research-approved-sync-v8');
    localStorage.setItem('bu-cms-menu', JSON.stringify(approved));
    setMenuSections(JSON.parse(JSON.stringify(approved)));
  };
  const loginAdmin = () => { sessionStorage.setItem('bu-admin-auth','1'); setIsAdmin(true); setIsUserLoginOpen(false); handleNavigate('/admin'); };
  const logoutAdmin = () => { sessionStorage.removeItem('bu-admin-auth'); setIsAdmin(false); handleNavigate('/'); };

  // Sync with browser URL / hash if updated
  useEffect(() => {
    // Initialize from the current URL on first load so direct links such as
    // /site-map render the correct page instead of falling back to Home.
    setCurrentPath(window.location.pathname || '/');

    const handlePopState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path: string) => {
    // Check if it's an anchor on current page
    if (path.includes('#')) {
      const [basePath, hash] = path.split('#');
      const targetBase = basePath || currentPath;
      // Always update the URL hash, even when navigating between sections on
      // the same page. The previous implementation only changed history when
      // the base pathname changed, so Facilities detail links such as Guest
      // House/Braille/Pre-Exam/Auditorium never received their new hash.
      window.history.pushState({}, '', path);
      if (targetBase !== currentPath) {
        setCurrentPath(targetBase);
      } else {
        // Force the current route to re-render so pages that render from the
        // hash (FacilitiesPage) immediately show the selected detail view.
        setCurrentPath('');
        setTimeout(() => setCurrentPath(targetBase), 0);
      }
      setTimeout(() => {
        const elem = document.getElementById(hash);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    setCurrentPath(path);
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFontSizeChange = (level: number) => {
    const safe = Math.max(-10, Math.min(10, level));
    setFontSizeLevel(safe);
    localStorage.setItem('bu-font-size', String(safe));
  };

  const handleToggleContrast = () => {
    setIsHighContrast((prev) => !prev);
  };

  const handleToggleTheme = () => {
    setTheme(prev => { const next = prev === 'light' ? 'dark' : 'light'; localStorage.setItem('bu-theme', next); return next; });
  };

  const handleToggleLanguage = () => {
    setLanguage((prev) => { const next = prev === 'EN' ? 'KN' : 'EN'; localStorage.setItem('bu-language', next); return next; });
  };

  useEffect(() => {
    document.documentElement.lang = language === 'KN' ? 'kn' : 'en';
    document.documentElement.dataset.language = language;
    document.documentElement.dataset.fontSize = String(fontSizeLevel);
  }, [language, fontSizeLevel]);

  const renderCurrentPage = () => {
    const path = currentPath.split('?')[0];

    if (path === '/official/about-bu/documentary-on-bu') {
      window.location.replace('https://youtu.be/FcoTJrWXhI8');
      return null;
    }

    // Legacy affiliation URL: keep old bookmarks working but expose the correct
    // Academics path in the browser and breadcrumb.
    if (path === '/official/about-bu/affiliation/affiliated-colleges') {
      window.history.replaceState({}, '', '/official/academics/affiliated-colleges');
      setCurrentPath('/official/academics/affiliated-colleges');
      return <AffiliatedCollegesPage onNavigate={handleNavigate} />;
    }

    if (path === '/admin') return isAdmin ? <AdminDashboard sections={menuSections} onChange={updateMenuSections} onReset={resetMenuSections} onLogout={logoutAdmin} onNavigate={handleNavigate} officerOverrides={officerOverrides} onOfficerChange={updateOfficerOverride} scholarOverrides={scholarOverrides} onScholarChange={updateScholarOverride} /> : <Home onNavigate={handleNavigate} language={language} />;

    switch (path) {
      case '/':
        return <Home onNavigate={handleNavigate} language={language} />;
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/nirf':
        return <NIRFPage onNavigate={handleNavigate} />;
      case '/official/about-bu/annual-reports':
        return <AboutBUContentPage kind="annual-reports" onNavigate={handleNavigate} />;
      case '/official/about-bu/the-crest':
        return <AboutBUContentPage kind="crest" onNavigate={handleNavigate} />;
      case '/official/about-bu/act-and-statutes':
        return <AboutBUContentPage kind="act-statutes" onNavigate={handleNavigate} />;
      case '/official/about-bu/organogram':
        return <AboutBUContentPage kind="organogram" onNavigate={handleNavigate} />;
      case '/official/about-bu/achievements':
        return <AboutBUContentPage kind="achievements" onNavigate={handleNavigate} />;
      case '/official/academics/pg-extension-research-centre':
        return <PGExtensionResearchCentrePage onNavigate={handleNavigate} />;
      case '/official/academics/affiliated-colleges':
      case '/official/about-bu/affiliation/affiliated-colleges': // legacy URL kept for backward compatibility
        return <AffiliatedCollegesPage onNavigate={handleNavigate} />;
      case '/official/academics/constituent-colleges':
        return <ConstituentCollegesPage onNavigate={handleNavigate} />;
      case '/official/academics/community-colleges':
      case '/official/academics/community-colleges/applications':
      case '/official/academics/community-colleges/approved-institutes':
      case '/official/academics/community-colleges/courses-syllabus':
      case '/official/academics/community-colleges/mou':
      case '/official/academics/community-colleges/norms-guidelines':
      case '/official/academics/community-colleges/announcements':
      case '/official/academics/community-colleges/contact':
        return <CommunityCollegesPage path={path} onNavigate={handleNavigate} />;
      case '/official/about-bu/affiliation/lic-reports':
        return <LICReportsPage onNavigate={handleNavigate} />;
      case '/official/about-bu/affiliation/notification':
        return <NotificationsPage onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/university-law-college':
        return <ConstituentUnitPage unit="law" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/physical-education':
        return <ConstituentUnitPage unit="physical-education" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/uvce':
        return <ConstituentUnitPage unit="uvce" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/uvce/mechanical':
        return <UvceDepartmentPage department="mechanical" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/uvce/civil':
        return <UvceDepartmentPage department="civil" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/uvce/electrical':
        return <UvceDepartmentPage department="electrical" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/uvce/electronics':
        return <UvceDepartmentPage department="electronics" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/uvce/computer-science':
        return <UvceDepartmentPage department="computer-science" onNavigate={handleNavigate} />;
      case '/official/about-bu/constituent-units/uvce/architecture':
        return <UvceDepartmentPage department="architecture" onNavigate={handleNavigate} />;
      case '/faculty-staff':
        return <FacultyStaffPage onNavigate={handleNavigate} />;
      case '/administration':
        return <AdministrationPage onNavigate={handleNavigate} />;
      case '/administration/officer/chancellor':
        return <OfficerProfilePage officerId="chancellor" onNavigate={handleNavigate} override={officerOverrides["chancellor"]} />;
      case '/administration/officer/pro-chancellor':
        return <OfficerProfilePage officerId="pro-chancellor" onNavigate={handleNavigate} override={officerOverrides["pro-chancellor"]} />;
      case '/administration/officer/vice-chancellor':
        return <OfficerProfilePage officerId="vice-chancellor" onNavigate={handleNavigate} override={officerOverrides["vice-chancellor"]} />;
      case '/administration/officer/registrar':
        return <OfficerProfilePage officerId="registrar" onNavigate={handleNavigate} override={officerOverrides["registrar"]} />;
      case '/administration/officer/registrar-administration':
        return <OfficerProfilePage officerId="registrar-administration" onNavigate={handleNavigate} override={officerOverrides["registrar-administration"]} />;
      case '/administration/officer/registrar-eval':
        return <OfficerProfilePage officerId="registrar-eval" onNavigate={handleNavigate} override={officerOverrides["registrar-eval"]} />;
      case '/administration/officer/finance-officer':
        return <OfficerProfilePage officerId="finance-officer" onNavigate={handleNavigate} override={officerOverrides["finance-officer"]} />;
      case '/academics':
        return <AcademicsPage onNavigate={handleNavigate} />;
      case '/departments':
        return <DepartmentsPage onNavigate={handleNavigate} />;
      case '/admissions':
        return <AdmissionsPage onNavigate={handleNavigate} />;
      case '/examination':
        return <ExaminationPage onNavigate={handleNavigate} />;
      case '/research':
        return <ResearchPage onNavigate={handleNavigate} />;
      case '/student-life':
        return <StudentLifePage onNavigate={handleNavigate} />;
      case '/facilities':
        return <FacilitiesPage onNavigate={handleNavigate} />;
      case '/official/facilities/hostel':
        return <HostelPage onNavigate={handleNavigate} />;
      case '/online-services':
        return <OnlineServicesPage onNavigate={handleNavigate} />;
      case '/online-payment':
        return <OnlinePaymentPage onNavigate={handleNavigate} />;
      case '/notifications':
        return <NotificationsPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case '/official/enquiry-numbers':
        return <EnquiryNumbersPage onNavigate={handleNavigate} />;
      case '/campus-map':
        return <CampusMapPage onNavigate={handleNavigate} />;
      case '/gallery':
      case '/official/picture-gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case '/gallery/cyber-knowledge-academy-oman':
        return <GalleryAlbumPage onNavigate={handleNavigate} />;
      case '/site-map':
      case '/sitemap':
        return <SitemapPage onNavigate={handleNavigate} />;
      case '/official/administration/chairperson-coordinator':
        return <ChairpersonCoordinatorPage onNavigate={handleNavigate} />;
      case '/official/administration/deans':
        return <DeansPage onNavigate={handleNavigate} />;
      case '/official/authorities/senate':
        return <StandingCommitteePage onNavigate={handleNavigate} />;
      case '/official/authorities/standing-committee':
        return <StandingCommitteePage onNavigate={handleNavigate} />;
      case '/official/administration/principals-directors-other-officers':
        return <OfficersDirectoryPage onNavigate={handleNavigate} />;
      case '/official/authorities/syndicate':
        return <SyndicatePage onNavigate={handleNavigate} />;
      case '/official/authorities/faculties':
        return <FacultiesPage onNavigate={handleNavigate} />;
      case '/official/authorities/planning-board':
        return <PlanningBoardPage onNavigate={handleNavigate} />;
      case '/official/alumni':
        return <AlumniPage onNavigate={handleNavigate} />;
      default:
        if (path.startsWith('/official/research/')) {
          return <ResearchDetailPage slug={path.replace('/official/research/','')} onNavigate={handleNavigate} />;
        }
        if (path.startsWith('/faculty-profile/')) {
          const parts=path.split('/').filter(Boolean);
          const kind=(parts[1]==='constituent'?'constituent':'department') as 'department'|'constituent';
          return <FacultyProfilePage kind={kind} groupId={parts[2]||''} facultyIndex={Number(parts[3]||0)} onNavigate={handleNavigate} scholarOverrides={scholarOverrides} onScholarChange={updateScholarOverride} />;
        }
        if (path.startsWith('/departments/')) {
          return <DepartmentDetailPage departmentId={path.replace('/departments/','')} onNavigate={handleNavigate} />;
        }
        if (path.startsWith('/official/facilities/') && path !== '/official/facilities/hostel') {
          return <FacilitiesUnitPage slug={path.replace('/official/facilities/','')} onNavigate={handleNavigate} />;
        }
        if (path.startsWith('/official/centres/')) {
          return <CentresDetailPage slug={path.replace('/official/centres/','')} onNavigate={handleNavigate} />;
        }
        if (path.startsWith('/official/students/')) {
          return <StudentsDetailPage slug={path.replace('/official/students/','')} onNavigate={handleNavigate} />;
        }
        if (path.startsWith('/official/')) {
          const section = menuSections.find((item) => item.href === path);
          if (section) return <OfficialSectionPage sectionId={section.id} onNavigate={handleNavigate} />;
          return <OfficialDetailPage path={path} onNavigate={handleNavigate} />;
        }
        return <Home onNavigate={handleNavigate} language={language} />;
    }
  };

  // Accessibility text scaling: 21 practical levels. Level 0 is the university's
  // standard 19px body-text setting; each click changes scale by 3%, capped at ±10.
  const accessibilityScale = 1 + (fontSizeLevel * 0.03);

  return (
    <div
      className={`bu-app theme-${theme} min-h-screen flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950 ${
        isHighContrast ? 'contrast-125 saturate-150 filter' : ''
      }`}
      style={{ zoom: accessibilityScale }}
    >
      {/* Top Accessibility & Government Utility Bar */}
      <TopUtilityBar
        language={language}
        onToggleLanguage={handleToggleLanguage}
        fontSizeLevel={fontSizeLevel}
        onFontSizeChange={handleFontSizeChange}
        isHighContrast={isHighContrast}
        onToggleContrast={handleToggleContrast}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Institutional Brand Header */}
      <Header
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        onOpenUserLogin={() => setIsUserLoginOpen(true)}
      />

      {/* Mega Menu Navigation Bar */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        language={language}
        sections={menuSections}
      />

      {/* Main Page Body */}
      <main className="flex-1">
        <GlobalConstantImage path={currentPath} />
        {renderCurrentPage()}
      </main>

      {/* Bharathiar-style content metadata: shown on public content pages just above the footer. */}
      {currentPath.split('?')[0] !== '/' && currentPath.split('?')[0] !== '/admin' && (
        <div className="bu-last-updated" role="note" aria-label="Page last updated date">
          <span className="bu-last-updated-label">Last Updated:</span> 28-10-2026
        </div>
      )}

      {/* Comprehensive Academic Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Login / Digital Gateways Modal */}
      <LoginPortalsModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onNavigate={handleNavigate}
      />

      <LoginModal
        isOpen={isUserLoginOpen}
        onClose={() => setIsUserLoginOpen(false)}
        onLoginSuccess={loginAdmin}
      />

      <UniversityAIAssistant onNavigate={handleNavigate} />
    </div>
  );
}
