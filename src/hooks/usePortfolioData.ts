import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  writeBatch
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import projectsData from '../content/projects.json';
import certificationsData from '../content/certifications.json';
import profileData from '../content/profile.json';
import type { Project, Certification, ProfileData, SemesterGpa } from '../types/content';

const initialProfile = profileData as ProfileData;

export interface GpaState {
  gpa: string;
  semesters: SemesterGpa[];
}

export function usePortfolioData() {
  const [projects, setProjects] = useState<Project[]>(projectsData as Project[]);
  const [certifications, setCertifications] = useState<Certification[]>(
    certificationsData as Certification[]
  );
  const [gpaState, setGpaState] = useState<GpaState>({
    gpa: initialProfile.university.gpa,
    semesters: initialProfile.university.semesters
  });

  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [isLiveFromFirebase, setIsLiveFromFirebase] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      return;
    }

    let settledCount = 0;
    const markSettled = () => {
      settledCount += 1;
      if (settledCount >= 3) {
        setLoading(false);
      }
    };

    const unsubProjects = onSnapshot(
      collection(db, 'projects'),
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => ({ ...d.data(), id: d.id } as Project));
          items.sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99));
          setProjects(items);
          setIsLiveFromFirebase(true);
        }
        markSettled();
      },
      (err) => {
        setError(err.message);
        markSettled();
      }
    );

    const unsubCerts = onSnapshot(
      collection(db, 'certifications'),
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => ({ ...d.data(), id: d.id } as Certification));
          setCertifications(items);
          setIsLiveFromFirebase(true);
        }
        markSettled();
      },
      (err) => {
        setError(err.message);
        markSettled();
      }
    );

    const unsubProfile = onSnapshot(
      doc(db, 'profile', 'main'),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as Partial<ProfileData>;
          if (data.university) {
            setGpaState({
              gpa: data.university.gpa ?? initialProfile.university.gpa,
              semesters: data.university.semesters ?? initialProfile.university.semesters
            });
            setIsLiveFromFirebase(true);
          }
        }
        markSettled();
      },
      (err) => {
        setError(err.message);
        markSettled();
      }
    );

    return () => {
      unsubProjects();
      unsubCerts();
      unsubProfile();
    };
  }, []);

  const requireDb = () => {
    if (!db) {
      throw new Error('Firebase is not configured. Add VITE_FIREBASE_* keys to .env.local.');
    }
    return db;
  };

  const saveProject = useCallback(async (project: Project): Promise<void> => {
    const firestore = requireDb();
    const cleanProject = JSON.parse(JSON.stringify(project)) as Project;
    await setDoc(doc(firestore, 'projects', cleanProject.id), cleanProject);
  }, []);

  const removeProject = useCallback(async (id: string): Promise<void> => {
    const firestore = requireDb();
    await deleteDoc(doc(firestore, 'projects', id));
  }, []);

  const saveCertification = useCallback(async (cert: Certification): Promise<void> => {
    const firestore = requireDb();
    const cleanCert = JSON.parse(JSON.stringify(cert)) as Certification;
    await setDoc(doc(firestore, 'certifications', cleanCert.id), cleanCert);
  }, []);

  const removeCertification = useCallback(async (id: string): Promise<void> => {
    const firestore = requireDb();
    await deleteDoc(doc(firestore, 'certifications', id));
  }, []);

  const saveGpaState = useCallback(async (gpa: string, semesters: SemesterGpa[]): Promise<void> => {
    const firestore = requireDb();
    await setDoc(
      doc(firestore, 'profile', 'main'),
      {
        ...initialProfile,
        university: {
          ...initialProfile.university,
          gpa,
          semesters
        }
      },
      { merge: true }
    );
  }, []);

  const seedFromStaticJson = useCallback(async (): Promise<void> => {
    const firestore = requireDb();
    const batch = writeBatch(firestore);

    for (const p of projectsData as Project[]) {
      batch.set(doc(firestore, 'projects', p.id), JSON.parse(JSON.stringify(p)));
    }
    for (const c of certificationsData as Certification[]) {
      batch.set(doc(firestore, 'certifications', c.id), JSON.parse(JSON.stringify(c)));
    }
    batch.set(doc(firestore, 'profile', 'main'), JSON.parse(JSON.stringify(initialProfile)));

    await batch.commit();
  }, []);

  return {
    projects,
    certifications,
    semesters: gpaState.semesters,
    cumulativeGpa: gpaState.gpa,
    loading,
    isLiveFromFirebase,
    error,
    saveProject,
    removeProject,
    saveCertification,
    removeCertification,
    saveGpaState,
    seedFromStaticJson
  };
}
