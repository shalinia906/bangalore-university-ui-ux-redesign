export type ScholarMetrics = {
  citations?: string; citationsSince2021?: string;
  hIndex?: string; hIndexSince2021?: string;
  i10Index?: string; i10IndexSince2021?: string;
};
export type FacultyScholarOverride = { url?: string; metrics?: ScholarMetrics };
export type FacultyScholarOverrides = Record<string, FacultyScholarOverride>;
export const facultyScholarKey = (departmentId: string, facultyIndex: number) => `${departmentId}:${facultyIndex}`;
