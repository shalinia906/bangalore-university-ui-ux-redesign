import React from 'react';
import { ArrowRight, ExternalLink, FileText, GraduationCap, Home, Receipt, Search, Bell, HelpCircle } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';

interface OnlinePaymentPageProps { onNavigate: (path: string) => void; }

type PaymentOption = { title: string; href: string; external?: boolean; badge?: string; note?: string; icon?: React.ReactNode };

const portal = 'https://buofc.inhawk.com';

const admissionOptions: PaymentOption[] = [
  { title: 'First Year PG Diploma / Certificate Course / B.P.Ed / PG Admission Fee Payment 2026–27', href: `${portal}/SecondYearAdmissions/`, badge: 'Live' },
  { title: 'PG Courses (2 year) / LLB (2,3,4,5 year) / LLM 2nd Year Admission Fee Payment', href: `${portal}/SecondYearAdmissions/` },
  { title: 'PG / B.P.Ed Course Application 2026–27 (Except M.Ed/M.P.Ed)', href: `${portal}/Miscellaneousfee/miscfeeHome.aspx` },
  { title: 'Admission for LL.M 2 years Course 2026–27', href: 'https://bulawllm.inhawk.com', external: true },
  { title: 'LLB Admission Applications 2026–27', href: 'https://bulaw.inhawk.com', external: true },
  { title: 'UG Degree / Five Years Integrated B.Sc & M.Sc 1st Year Admission Fee Payment', href: `${portal}/SecondYearAdmissions/` },
  { title: 'PG Courses Applications', href: 'https://bupg.inhawk.com', external: true },
  { title: 'PG / Law / Engineering Admission Fee Payment', href: `${portal}/SecondYearAdmissions/` },
  { title: 'UG Admission Related Fees – ACC-1', href: `${portal}/AdmReAdmTrav/miscfeehome.aspx` },
  { title: 'UG / PG / Admission Enrollment', href: `${portal}/SecondYearAdmissions/` },
];

const feeOptions: PaymentOption[] = [
  { title: 'Revaluation / Photocopy Fee Payment', href: `${portal}/Direct/Home.aspx`, badge: 'Students' },
  { title: 'UUCMS Students – Revaluation / Photocopy Fee Payment', href: `${portal}/Direct/Home.aspx`, badge: 'UUCMS' },
  { title: 'Marks Cards / Certificates Related Fee Payment', href: `${portal}/otherfee/otherfeehome.aspx` },
  { title: 'Miscellaneous Fee Payment', href: `${portal}/Miscellaneousfee/miscfeehome.aspx` },
  { title: 'Hostel Application Payment', href: `${portal}/SecondYearAdmissions/Hostelfee_Adm_App/homeh.aspx` },
  { title: 'Hostel Admission Fee Payment', href: `${portal}/SecondYearAdmissions/Hostelfee_Adm_App/homeh.aspx` },
  { title: 'Bangalore University Alumni Fund', href: `${portal}/Miscellaneousfee/miscfeehome.aspx` },
  { title: '61st Convocation Fee Payment', href: `${portal}/convocation/convHome.aspx` },
  { title: 'Affiliation Fee Payment', href: `${portal}/affiliation/AFFfeeHome.aspx` },
  { title: 'Youth Festival Fee Payment', href: `${portal}/YouthFestival/YouthFestivalHome.aspx` },
];

const correspondenceOptions: PaymentOption[] = [
  { title: 'Correspondence Application Fee Payment for Online Courses', href: `${portal}/CorrespondanceOnlineCourses/miscfeeHomeOnlineCourse.aspx` },
  { title: 'Correspondence Admission Fee Payment for Online Courses', href: `${portal}/CorrespondanceExam/miscfeehome.aspx` },
  { title: 'Correspondence Application Fee Payment', href: `${portal}/CorrespondanceExam/miscfeehome.aspx` },
  { title: 'Correspondence Admission Fee Payment', href: `${portal}/CorrespondanceExam/miscfeehome.aspx` },
];

const examOptions: PaymentOption[] = [
  { title: 'B.Ed Online Registration for Examination', href: 'https://bed.inhawk.com', external: true },
  { title: 'Online Examination Fee Payment', href: 'https://ugapproval.inhawk.com', external: true, badge: 'Exam' },
];

function OptionCard({ option }: { option: PaymentOption }) {
  return (
    <a href={option.href} target="_blank" rel="noreferrer" className="group block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-900">
            <Receipt className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-semibold leading-snug text-slate-900 group-hover:text-blue-900">{option.title}</h3>
            {option.note && <p className="mt-1 text-xs text-slate-500">{option.note}</p>}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {option.badge && <span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">{option.badge}</span>}
          {option.external ? <ExternalLink className="h-4 w-4 text-slate-400" /> : <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-amber-600" />}
        </div>
      </div>
    </a>
  );
}

function PaymentSection({ title, subtitle, options, icon }: { title: string; subtitle: string; options: PaymentOption[]; icon: React.ReactNode }) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-950 text-amber-300">{icon}</div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{options.map((option) => <OptionCard key={option.title} option={option} />)}</div>
    </section>
  );
}

export const OnlinePaymentPage: React.FC<OnlinePaymentPageProps> = ({ onNavigate }) => {
  return (
    <div className="institutional-page min-h-screen bg-slate-50">
      <Breadcrumb items={[{ label: 'Online Payment', href: '/online-payment' }, { label: 'Bangalore University Online Payment Portal' }]} onNavigate={onNavigate} />

      <div className="border-b border-slate-800 bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
            <Receipt className="h-3.5 w-3.5" /> Online Fee Payment
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Bangalore University Online Payment Portal</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">Select the service you need. Each option opens the corresponding official Bangalore University payment portal.</p>
          <a href={portal} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15">
            Open official payment portal <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-950">
          <strong>Official portal:</strong> buofc.inhawk.com. The options below are based on the services currently listed on the portal, including admission fees, revaluation/photocopy, marks cards, convocation, hostel, affiliation, examination and correspondence payments.
        </div>

        <PaymentSection title="Admission & Enrollment" subtitle="Admission-related fee and enrollment services" options={admissionOptions} icon={<GraduationCap className="h-5 w-5" />} />
        <PaymentSection title="Examination & Student Fees" subtitle="Examination, revaluation, certificates and other student payments" options={feeOptions} icon={<Receipt className="h-5 w-5" />} />
        <PaymentSection title="Correspondence / Online Courses" subtitle="Application and admission payments for correspondence and online courses" options={correspondenceOptions} icon={<FileText className="h-5 w-5" />} />
        <PaymentSection title="Examination Registration" subtitle="Examination registration and examination fee payment" options={examOptions} icon={<Search className="h-5 w-5" />} />

        <div className="grid gap-4 md:grid-cols-3">
          <a href={`${portal}/Examresults/`} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300">
            <Bell className="mb-3 h-5 w-5 text-blue-900" /><h3 className="font-bold">Examination Results</h3><p className="mt-1 text-sm text-slate-500">Check provisional examination results.</p>
          </a>
          <a href={`${portal}/revaluationresults/`} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300">
            <Search className="mb-3 h-5 w-5 text-blue-900" /><h3 className="font-bold">Revaluation Results</h3><p className="mt-1 text-sm text-slate-500">Check provisional revaluation results.</p>
          </a>
          <a href={`${portal}/Views/ONLINE_PAYMENT_TERMS_AND_CONDITIONS.html`} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300">
            <HelpCircle className="mb-3 h-5 w-5 text-blue-900" /><h3 className="font-bold">Payment Terms & Conditions</h3><p className="mt-1 text-sm text-slate-500">Read the official payment, refund and security terms.</p>
          </a>
        </div>
      </div>
    </div>
  );
};
