import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import projectsData from '../content/projects.json';
import certificationsData from '../content/certifications.json';
import profileData from '../content/profile.json';
import type { Project, Certification, ProfileData, SemesterGpa } from '../types/content';

const PROJECTS_STORAGE_KEY = 'edited_projects_v1';
const CERTS_STORAGE_KEY = 'edited_certifications_v1';
const GPA_STORAGE_KEY = 'edited_gpa_v1';
const EDIT_SESSION_KEY = 'portfolio_edit_mode';

interface StoredGpaState {
  gpa: string;
  semesters: SemesterGpa[];
}

function loadFromStorage<T>(key: string, fallback: T, validate?: (val: unknown) => boolean): T {
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!validate || validate(parsed)) {
        return parsed as T;
      }
    }
  } catch {
    // Fallback to static JSON
  }
  return fallback;
}

function saveToStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

async function copyJsonToClipboard(data: unknown): Promise<boolean> {
  const json = JSON.stringify(data, null, 2);
  try {
    await navigator.clipboard.writeText(json);
    return true;
  } catch {
    return false;
  }
}

const initialProfile = profileData as ProfileData;

export function useEditMode() {
  const location = useLocation();
  const [isEditMode, setIsEditMode] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('edit') === '1') {
      sessionStorage.setItem(EDIT_SESSION_KEY, '1');
      return true;
    }
    if (params.get('edit') === '0') {
      sessionStorage.removeItem(EDIT_SESSION_KEY);
      return false;
    }
    return sessionStorage.getItem(EDIT_SESSION_KEY) === '1';
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('edit') === '1') {
      sessionStorage.setItem(EDIT_SESSION_KEY, '1');
      setIsEditMode(true);
    } else if (params.get('edit') === '0') {
      sessionStorage.removeItem(EDIT_SESSION_KEY);
      setIsEditMode(false);
    }
  }, [location.search]);

  // 1. Projects CRUD
  const [projects, setProjects] = useState<Project[]>(() =>
    loadFromStorage<Project[]>(
      PROJECTS_STORAGE_KEY,
      projectsData as Project[],
      (v) => Array.isArray(v) && v.length > 0
    )
  );

  const addProject = useCallback((newProject: Project) => {
    setProjects((prev) => {
      const next = [newProject, ...prev];
      saveToStorage(PROJECTS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const updateProject = useCallback((updated: Project) => {
    setProjects((prev) => {
      const next = prev.map((p) => (p.id === updated.id ? updated : p));
      saveToStorage(PROJECTS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      saveToStorage(PROJECTS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const resetProjects = useCallback(() => {
    localStorage.removeItem(PROJECTS_STORAGE_KEY);
    setProjects(projectsData as Project[]);
  }, []);

  const exportProjectsJson = useCallback(() => copyJsonToClipboard(projects), [projects]);

  // 2. Certifications CRUD
  const [certifications, setCertifications] = useState<Certification[]>(() =>
    loadFromStorage<Certification[]>(
      CERTS_STORAGE_KEY,
      certificationsData as Certification[],
      (v) => Array.isArray(v)
    )
  );

  const addCertification = useCallback((newCert: Certification) => {
    setCertifications((prev) => {
      const next = [newCert, ...prev];
      saveToStorage(CERTS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const updateCertification = useCallback((updated: Certification) => {
    setCertifications((prev) => {
      const next = prev.map((c) => (c.id === updated.id ? updated : c));
      saveToStorage(CERTS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const deleteCertification = useCallback((id: string) => {
    setCertifications((prev) => {
      const next = prev.filter((c) => c.id !== id);
      saveToStorage(CERTS_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const resetCertifications = useCallback(() => {
    localStorage.removeItem(CERTS_STORAGE_KEY);
    setCertifications(certificationsData as Certification[]);
  }, []);

  const exportCertificationsJson = useCallback(
    () => copyJsonToClipboard(certifications),
    [certifications]
  );

  // 3. Semesters & Cumulative GPA CRUD
  const defaultGpaState: StoredGpaState = {
    gpa: initialProfile.university.gpa,
    semesters: initialProfile.university.semesters
  };

  const [gpaState, setGpaState] = useState<StoredGpaState>(() =>
    loadFromStorage<StoredGpaState>(
      GPA_STORAGE_KEY,
      defaultGpaState,
      (v) =>
        typeof v === 'object' &&
        v !== null &&
        typeof (v as StoredGpaState).gpa === 'string' &&
        Array.isArray((v as StoredGpaState).semesters)
    )
  );

  const addSemesterGpa = useCallback((sem: string, gpa: string) => {
    setGpaState((prev) => {
      const next: StoredGpaState = {
        ...prev,
        semesters: [...prev.semesters, { sem, gpa }]
      };
      saveToStorage(GPA_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const updateSemesterGpa = useCallback((index: number, gpa: string, sem?: string) => {
    setGpaState((prev) => {
      const nextSemesters = prev.semesters.map((item, idx) =>
        idx === index ? { sem: sem ?? item.sem, gpa } : item
      );
      const next: StoredGpaState = { ...prev, semesters: nextSemesters };
      saveToStorage(GPA_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const deleteSemesterGpa = useCallback((index: number) => {
    setGpaState((prev) => {
      const next: StoredGpaState = {
        ...prev,
        semesters: prev.semesters.filter((_, idx) => idx !== index)
      };
      saveToStorage(GPA_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const updateCumulativeGpa = useCallback((gpa: string) => {
    setGpaState((prev) => {
      const next: StoredGpaState = { ...prev, gpa };
      saveToStorage(GPA_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const resetGpa = useCallback(() => {
    localStorage.removeItem(GPA_STORAGE_KEY);
    setGpaState({
      gpa: initialProfile.university.gpa,
      semesters: initialProfile.university.semesters
    });
  }, []);

  const exportProfileJson = useCallback(() => {
    const updatedProfile: ProfileData = {
      ...initialProfile,
      university: {
        ...initialProfile.university,
        gpa: gpaState.gpa,
        semesters: gpaState.semesters
      }
    };
    return copyJsonToClipboard(updatedProfile);
  }, [gpaState]);

  return {
    isEditMode,
    projects,
    addProject,
    updateProject,
    deleteProject,
    resetProjects,
    exportProjectsJson,
    certifications,
    addCertification,
    updateCertification,
    deleteCertification,
    resetCertifications,
    exportCertificationsJson,
    semesters: gpaState.semesters,
    cumulativeGpa: gpaState.gpa,
    addSemesterGpa,
    updateSemesterGpa,
    deleteSemesterGpa,
    updateCumulativeGpa,
    resetGpa,
    exportProfileJson
  };
}
