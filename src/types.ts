export interface NavItem {
  id: string;
  label: string;
  labelKn?: string;
  href: string;
  badge?: string;
  isExternal?: boolean;
  megaMenu?: {
    columns: {
      title: string;
      items: {
        title: string;
        subtitle?: string;
        href: string;
        isExternal?: boolean;
        badge?: string;
      }[];
    }[];
    featured?: {
      title: string;
      description: string;
      image: string;
      href: string;
      ctaText: string;
    };
  };
}

export interface NotificationItem {
  id: string;
  title: string;
  titleKn?: string;
  date: string;
  category: 'Examination' | 'Academic' | 'Admissions' | 'Administration' | 'Recruitment' | 'Tenders' | 'General';
  refNumber?: string;
  isNew?: boolean;
  isImportant?: boolean;
  fileSize?: string;
  downloadUrl: string;
  summary?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  titleKn?: string;
  date: string;
  category: 'University News' | 'Research' | 'Events' | 'Achievement' | 'Sports' | 'Conference';
  image: string;
  summary: string;
  content: string[];
  readTime?: string;
}

export interface Department {
  id: string;
  name: string;
  nameKn?: string;
  faculty: 'Science' | 'Arts' | 'Commerce & Management' | 'Education' | 'Law' | 'Engineering';
  headOfDepartment: string;
  establishedYear: number;
  description: string;
  programsOffered: string[];
  intakeCapacity?: number;
  contactEmail: string;
  contactPhone: string;
  location: string;
  highlights: string[];
}

export interface Officer {
  id: string;
  name: string;
  nameKn?: string;
  designation: string;
  designationKn?: string;
  department?: string;
  image: string;
  email: string;
  phone: string;
  officeAddress: string;
  message?: string;
  qualifications?: string;
  profileUrl?: string;
  profilePdf?: string;
  biography?: string;
  biographyKn?: string;
  imageAlt?: string;

}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  category: 'Foundation' | 'Expansion' | 'Accreditation' | 'Academic' | 'Milestone';
}

export interface Facility {
  id: string;
  name: string;
  nameKn?: string;
  category: 'Academic' | 'Research' | 'Campus Life' | 'Green Campus' | 'Health & Welfare';
  image: string;
  description: string;
  features: string[];
  timings?: string;
  contactPerson?: string;
  location: string;
}

export interface OnlineService {
  id: string;
  name: string;
  acronym?: string;
  description: string;
  category: 'Student' | 'Faculty' | 'Examination' | 'Government' | 'Financial';
  url: string;
  iconName: string;
  isExternal: boolean;
  badge?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Events' | 'Convocations' | 'Sports' | 'Bio-Park' | 'Laboratories';
  image: string;
  date: string;
  description?: string;
}

export interface Program {
  id: string;
  name: string;
  degreeLevel: 'UG' | 'PG' | 'Ph.D' | 'Diploma' | 'Integrated';
  faculty: string;
  duration: string;
  eligibility: string;
  careerOutlooks?: string[];
  syllabusPdfUrl?: string;
}
