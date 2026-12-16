import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const officialHomeImages = [
  { src: 'https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1718703385.jpg', alt: 'Bangalore University administrative building' },
  { src: '/assets/home/home-slide-why-choose-hd.jpg', alt: 'Why Choose Bangalore University', fit: 'contain' },
  { src: 'https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1693825480.jpg', alt: 'Bangalore University Jnana Bharathi campus' },
  // Pass 153: user-provided photographs begin after the existing first three slides.
  { src: '/assets/home/home-upload-01.jpeg', alt: 'Bangalore University event photograph' },
  { src: '/assets/home/home-upload-02.jpeg', alt: 'Bangalore University academic event photograph' },
  { src: '/assets/home/home-upload-03.jpeg', alt: 'Bangalore University official meeting photograph' },
  { src: '/assets/home/home-upload-04.jpeg', alt: 'Bangalore University commemorative event photograph' },
  { src: '/assets/home/home-upload-05.jpeg', alt: 'Bangalore University meeting photograph' },
  { src: '/assets/home/home-upload-06.jpeg', alt: 'Bangalore University group meeting photograph' },
  { src: '/assets/home/home-slide-auditorium-hd.webp', alt: 'Bangalore University auditorium event' },
  { src: '/assets/home/home-slide-awards-2026.jpg', alt: 'Bangalore University awards and innovation ceremony' },
  { src: '/assets/home/home-slide-garden-statue.jpg', alt: 'Bangalore University landscaped campus garden and memorial' },
  { src: 'https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1693825465.jpg', alt: 'Bangalore University Central Library' },
  { src: 'https://bangaloreuniversity.karnataka.gov.in/uploads/media_to_upload1690357416.jpg', alt: 'Bangalore University campus garden' },
];

// Pass 154: keep all images in the Photo Gallery, but omit user-requested positions 6, 7, 10 and 14 from the rotating home slider.
export const homeSliderImages = officialHomeImages.filter((_, index) => ![5, 6, 9, 13].includes(index));

export const HomeCampusSlider: React.FC = () => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setActive(v => (v + 1) % homeSliderImages.length), 5000);
    return () => window.clearInterval(id);
  }, []);
  const prev = () => setActive(v => (v - 1 + homeSliderImages.length) % homeSliderImages.length);
  const next = () => setActive(v => (v + 1) % homeSliderImages.length);
  return <section className="home-campus-slider" aria-label="Bangalore University campus photographs">
    {homeSliderImages.map((image, index) => <img key={image.src} src={image.src} alt={image.alt} className={`${index === active ? 'active' : ''}${image.fit === 'contain' ? ' preserve-full-image' : ''}`} />)}
    <button className="home-slide-arrow left" onClick={prev} aria-label="Previous campus image"><ChevronLeft /></button>
    <button className="home-slide-arrow right" onClick={next} aria-label="Next campus image"><ChevronRight /></button>
    <div className="home-slide-dots">{homeSliderImages.map((_, index) => <button key={index} className={index === active ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Show campus image ${index + 1}`} />)}</div>
  </section>;
};
