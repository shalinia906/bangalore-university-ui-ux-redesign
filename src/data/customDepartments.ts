export type CustomDepartment = {
  id: string;
  name: string;
  faculty: string;
  degree: string;
  subject: string;
  duration: string;
  programmeType: string;
  syllabusUrl?: string;
  headOfDepartment?: string;
  establishedYear?: number;
  description?: string;
  contactEmail?: string;
  contactPhone?: string;
  location?: string;
  achievements?: string;
  facilities?: string;
};

export const CUSTOM_DEPARTMENTS_KEY = 'bu-custom-departments-v1';
export const getCustomDepartments = (): CustomDepartment[] => {
  try { return JSON.parse(localStorage.getItem(CUSTOM_DEPARTMENTS_KEY) || '[]'); } catch { return []; }
};
export const saveCustomDepartments = (items: CustomDepartment[]) => localStorage.setItem(CUSTOM_DEPARTMENTS_KEY, JSON.stringify(items));


export type DepartmentOverride = {
  name?: string; faculty?: string; headOfDepartment?: string; establishedYear?: number;
  description?: string; programsOffered?: string[]; contactEmail?: string; contactPhone?: string;
  location?: string; highlights?: string[];
};
export const DEPARTMENT_OVERRIDES_KEY = 'bu-department-overrides-v1';
export const getDepartmentOverrides = (): Record<string, DepartmentOverride> => {
  try { return JSON.parse(localStorage.getItem(DEPARTMENT_OVERRIDES_KEY) || '{}'); } catch { return {}; }
};
export const saveDepartmentOverrides = (items: Record<string, DepartmentOverride>) => localStorage.setItem(DEPARTMENT_OVERRIDES_KEY, JSON.stringify(items));
