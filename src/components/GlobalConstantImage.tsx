import React, { useEffect, useRef, useState } from 'react';
import constantImage from '../assets/about-quick/Constant.webp';

interface Props { path: string; }

/**
 * Project-wide Bangalore University image standard (Pass 145).
 * Every public menu/submenu page gets the same verified local BU image,
 * except Department and Administrator pages, which retain their own imagery.
 * Pages that already render the same constant image keep their existing copy
 * and this global fallback quietly suppresses itself to avoid duplication.
 */
export const GlobalConstantImage: React.FC<Props> = ({ path }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hasPageCopy, setHasPageCopy] = useState(false);

  const cleanPath = path.split('?')[0];
  const isDepartmentPage =
    cleanPath === '/departments' ||
    cleanPath.startsWith('/departments/') ||
    cleanPath.startsWith('/faculty-profile/department/') ||
    cleanPath.startsWith('/official/about-bu/constituent-units/uvce/');

  const isAdministratorPage =
    cleanPath === '/administration' ||
    cleanPath.startsWith('/administration/') ||
    cleanPath.includes('/administrators') ||
    cleanPath.includes('/administrator/') ||
    cleanPath.startsWith('/officer-profile/');

  // Home is a landing page with its own university image slider. The CMS,
  // Departments and Administrator/officer pages are intentionally excluded.
  const excluded = cleanPath === '/' || cleanPath === '/admin' || isDepartmentPage || isAdministratorPage;

  useEffect(() => {
    if (excluded) { setHasPageCopy(false); return; }
    const check = () => {
      const own = ref.current;
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('main img'));
      const duplicate = imgs.some((img) => {
        if (own?.contains(img)) return false;
        const src = img.getAttribute('src') || '';
        return /(?:Constant\.webp|\/assets\/facilities\/constant\.webp)(?:\?|$)/i.test(src);
      });
      setHasPageCopy(duplicate);
    };
    const id = window.requestAnimationFrame(check);
    return () => window.cancelAnimationFrame(id);
  }, [cleanPath, excluded]);

  if (excluded || hasPageCopy) return null;

  return (
    <div ref={ref} className="global-constant-image-wrap" aria-label="Bangalore University campus image">
      <img src={constantImage} alt="Bangalore University" className="global-constant-image" />
    </div>
  );
};
