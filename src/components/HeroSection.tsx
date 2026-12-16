import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  GraduationCap, 
  Award, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  BellRing,
  BookOpen,
  MapPin
} from 'lucide-react';
import { universityNotifications } from '../data/notifications';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
  language: 'EN' | 'KN';
}

const heroSlides = [
  {
    id: 1,
    image: 'https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1718703385.jpg',
    title: 'Pioneering Higher Education & Scientific Inquiry Since 1964',
    titleKn: '೧೯೬೪ ರಿಂದ ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ವೈಜ್ಞಾನಿಕ ಚಿಂತನೆಯ ಮುಂಚೂಣಿ ಸಂಸ್ಥೆ',
    subtitle: 'Spread across 1,100 verdant acres at Jnana Bharathi, Bangalore University is the first public state university in Karnataka accredited with NAAC "A++" Grade (3.75 CGPA).',
    badge: 'NAAC A++ ACCREDITED (CGPA 3.75)',
  },
  {
    id: 2,
    image: 'https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1693825480.jpg',
    title: 'Admissions Open for Postgraduate & Ph.D Programs 2026–27',
    titleKn: '೨೦೨೬-೨೭ ನೇ ಸಾಲಿನ ಸ್ನಾತಕೋತ್ತರ ಮತ್ತು ಪಿ.ಎಚ್‌ಡಿ ಪ್ರವೇಶಾತಿಗಳು ಆರಂಭ',
    subtitle: '50+ Master Programs, 42 Ph.D Disciplines, and professional diplomas across 6 multidisciplinary faculties with state-of-the-art laboratory infrastructure.',
    badge: 'ADMISSIONS 2026–27 ACTIVE',
  },
  {
    id: 3,
    image: 'https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1693825465.jpg',
    title: 'Jnanam Vijnana Sahitam — Knowledge Harmonized with Wisdom',
    titleKn: 'ಜ್ಞಾನಂ ವಿಜ್ಞಾನಸಹಿತಮ್ — ಜ್ಞಾನ ಮತ್ತು ವಿವೇಕದ ಸಂಗಮ',
    subtitle: 'Empowering over 2.5 lakh students across 665+ affiliated colleges, fostering cutting-edge research in Quantum Materials, Biotechnology, AI, and Kannada Humanities.',
    badge: 'DIAMOND JUBILEE LEGACY',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, language }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const activeSlide = heroSlides[currentSlide];
  const latestNotif = universityNotifications[0];

  return (
    <div className="relative bg-slate-950 text-white overflow-hidden">
      {/* Background Image Carousel with Smooth Transitions */}
      <div className="relative h-[480px] sm:h-[520px] lg:h-[560px] w-full">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt="Bangalore University Campus"
              className="w-full h-full object-cover object-center transform transition-transform duration-10000"
            />
            {/* Frosted Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#002147]/95 via-slate-950/80 to-[#002147]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />
          </div>
        ))}

        {/* Content Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pb-14 pt-4">
          <div className="max-w-3xl space-y-4">
            {/* Frosted Accreditation Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-lg w-fit">
              <Award className="w-3.5 h-3.5" />
              <span>{activeSlide.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-white leading-tight">
              {language === 'KN' ? activeSlide.titleKn : activeSlide.title}
            </h1>

            {/* Subheading */}
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl font-light">
              {activeSlide.subtitle}
            </p>

            {/* Action Buttons with Frosted Glass Styling */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('/about')}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white text-[#002147] font-black text-xs uppercase tracking-wider hover:bg-slate-100 transition-all shadow-md transform hover:-translate-y-0.5"
              >
                <span>Explore Campus</span>
                <ArrowRight className="w-4 h-4 text-[#002147]" />
              </button>

              <button
                onClick={() => onNavigate('/admissions')}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white/20 backdrop-blur-md text-white border border-white/30 font-black text-xs uppercase tracking-wider hover:bg-white/30 transition-all shadow-md"
              >
                <GraduationCap className="w-4 h-4 text-amber-400" />
                <span>Apply Now</span>
              </button>

              <button
                onClick={() => onNavigate('/examination')}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 font-bold text-xs uppercase tracking-wider backdrop-blur-xs transition-all border border-white/10"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Exams & Results</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slide Controls & Pagination */}
        <div className="absolute right-4 sm:right-8 bottom-16 flex items-center gap-2 z-20">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-md transition-colors border border-white/20"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5 px-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentSlide ? 'w-6 bg-amber-400' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-md transition-colors border border-white/20"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Real-Time Notification Flash Ticker - Frosted bar */}
      <div className="bg-[#002147]/90 backdrop-blur-md border-t border-b border-white/10 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-black text-amber-400 shrink-0">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
            <BellRing className="w-3.5 h-3.5" />
            <span className="uppercase tracking-widest text-[10px]">LATEST UPDATE:</span>
          </div>

          <div
            onClick={() => onNavigate('/notifications')}
            className="flex-1 text-slate-200 hover:text-amber-300 transition-colors cursor-pointer truncate font-medium text-xs"
          >
            {latestNotif ? latestNotif.title : 'Check all official notifications and circulars online.'}
          </div>

          <button
            onClick={() => onNavigate('/notifications')}
            className="text-amber-400 hover:text-amber-300 font-bold shrink-0 flex items-center gap-1 hover:underline text-[11px] uppercase tracking-wider"
          >
            <span>View All</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
