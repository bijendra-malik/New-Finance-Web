import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { CareerJob } from "../../api/careers";
import { CAREER_PAGE_SIZE, isFresherRole } from "./careerJob";

const ALL = "All";

interface FilterUpdates {
  department?: string;
  type?: string;
  experience?: string;
  page?: number;
}

const uniqueSorted = (values: string[]): string[] =>
  [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));

const pickActive = (value: string, options: string[]): string =>
  value !== ALL && options.includes(value) ? value : ALL;

export const useCareerFilters = (jobs: CareerJob[]) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const department = searchParams.get("department") ?? ALL;
  const employmentType = searchParams.get("type") ?? ALL;
  const experienceLevel = searchParams.get("experience") ?? ALL;
  const pageParam = Number(searchParams.get("page") ?? "1");
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const updateParams = (updates: FilterUpdates) => {
    const next = new URLSearchParams(searchParams);
    const setOrDelete = (key: "department" | "type" | "experience", value: string | undefined) => {
      if (!value || value === ALL) next.delete(key);
      else next.set(key, value);
    };
    if ("department" in updates) setOrDelete("department", updates.department);
    if ("type" in updates) setOrDelete("type", updates.type);
    if ("experience" in updates) setOrDelete("experience", updates.experience);
    if (updates.page !== undefined) {
      if (updates.page <= 1) next.delete("page");
      else next.set("page", String(updates.page));
    }
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  const departments = useMemo(() => uniqueSorted(jobs.map((job) => job.department)), [jobs]);
  const employmentTypes = useMemo(() => uniqueSorted(jobs.map((job) => job.employmentType)), [jobs]);
  const experienceLevels = useMemo(() => {
    const hasFresher = jobs.some((job) => isFresherRole(job.experience));
    const hasExperienced = jobs.some((job) => job.experience !== "" && !isFresherRole(job.experience));
    return [...(hasFresher ? ["Fresher"] : []), ...(hasExperienced ? ["Experienced"] : [])];
  }, [jobs]);

  const activeDepartment = pickActive(department, departments);
  const activeType = pickActive(employmentType, employmentTypes);
  const activeExperience = pickActive(experienceLevel, experienceLevels);

  const visibleJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (activeDepartment === ALL || job.department === activeDepartment) &&
          (activeType === ALL || job.employmentType === activeType) &&
          (activeExperience === ALL ||
            (isFresherRole(job.experience) ? "Fresher" : "Experienced") === activeExperience),
      ),
    [jobs, activeDepartment, activeType, activeExperience],
  );

  const totalPages = Math.max(1, Math.ceil(visibleJobs.length / CAREER_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * CAREER_PAGE_SIZE;
  const pageJobs = visibleJobs.slice(pageStart, pageStart + CAREER_PAGE_SIZE);
  const hasActiveFilters =
    activeDepartment !== ALL || activeType !== ALL || activeExperience !== ALL;

  const setDepartment = (value: string) => updateParams({ department: value, page: 1 });
  const setType = (value: string) => updateParams({ type: value, page: 1 });
  const setExperience = (value: string) => updateParams({ experience: value, page: 1 });
  const setPage = (next: number) => updateParams({ page: next });
  const clearFilters = () => updateParams({ department: ALL, type: ALL, experience: ALL, page: 1 });

  return {
    departments,
    employmentTypes,
    experienceLevels,
    activeDepartment,
    activeType,
    activeExperience,
    visibleJobs,
    hasActiveFilters,
    totalPages,
    currentPage,
    pageStart,
    pageJobs,
    setDepartment,
    setType,
    setExperience,
    setPage,
    clearFilters,
  };
};
