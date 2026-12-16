import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

interface Props { onNavigate: (path: string) => void }

const colleges = [
  {
    title: 'University Law College',
    description: 'Open the existing University Law College page with its About Us, Courses, Faculty, Seminars / Conferences and Publications sections.',
    href: '/official/about-bu/constituent-units/university-law-college',
  },
  {
    title: 'University College of Physical Education',
    description: 'Open the existing University College of Physical Education page with its About Us, Courses, Faculty and Facilities sections.',
    href: '/official/about-bu/constituent-units/physical-education',
  },
];

export const ConstituentCollegesPage: React.FC<Props> = ({ onNavigate }) => (
  <main className="w-full px-5 md:px-8 lg:px-10 py-8">
    <Breadcrumb items={[{ label: 'Academics', href: '/academics' }, { label: 'Constituent Colleges' }]} onNavigate={onNavigate} />
    <section className="mt-6 w-full">
      <h1 className="text-3xl font-bold text-blue-950 text-center">Constituent Colleges</h1>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {colleges.map((college) => (
          <button
            key={college.href}
            type="button"
            onClick={() => onNavigate(college.href)}
            className="text-left border border-slate-200 bg-white rounded-lg p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition"
          >
            <h2 className="text-2xl font-semibold text-blue-900">{college.title}</h2>
            <p className="mt-4 text-[19px] leading-[1.8] text-slate-700 text-justify">{college.description}</p>
            <span className="inline-block mt-5 font-semibold text-blue-700">View College →</span>
          </button>
        ))}
      </div>
    </section>
  </main>
);

export default ConstituentCollegesPage;
