import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { PersonaProvider } from './context/PersonaContext';
import { Navbar } from './components/navigation/Navbar';
import { Hero } from './components/hero/Hero';
import { ProjectGrid } from './components/projects/ProjectGrid';
import { SkillsSection } from './components/skills/SkillsSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/navigation/Footer';
import { DemosPage } from './components/demos/DemosPage';
import { DemoPlayer } from './components/demos/DemoPlayer';
import { LivePreviewPage } from './components/demos/LivePreviewPage';
import { AdminPage } from './components/admin/AdminPage';
import { usePortfolioData } from './hooks/usePortfolioData';

function AppContent() {
  const location = useLocation();
  const {
    projects,
    certifications,
    semesters,
    cumulativeGpa,
    isLiveFromFirebase,
    saveProject,
    removeProject,
    saveCertification,
    removeCertification,
    saveGpaState,
    seedFromStaticJson
  } = usePortfolioData();

  return (
    <div className="app-shell">
      {/* Subtle CSS-only radial backdrop */}
      <div className="bg-noise" aria-hidden="true" />

      {/* Minimalist Floating Pill Navigation Bar */}
      <Navbar />

      {/* Route Views with Subtle Transitions (Public routes are strictly read-only) */}
      <main style={{ position: 'relative', zIndex: 1, flex: 1 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <ProjectGrid projects={projects} />
                    <SkillsSection
                      certifications={certifications}
                      semesters={semesters}
                      cumulativeGpa={cumulativeGpa}
                    />
                    <ContactSection />
                  </>
                }
              />
              <Route path="/demos" element={<DemosPage projects={projects} />} />
              <Route path="/demos/:id" element={<DemoPlayer projects={projects} />} />
              <Route path="/demos/:id/live" element={<LivePreviewPage projects={projects} />} />
              <Route
                path="/admin"
                element={
                  <AdminPage
                    projects={projects}
                    certifications={certifications}
                    semesters={semesters}
                    cumulativeGpa={cumulativeGpa}
                    isLiveFromFirebase={isLiveFromFirebase}
                    onSaveProject={saveProject}
                    onDeleteProject={removeProject}
                    onSaveCertification={saveCertification}
                    onDeleteCertification={removeCertification}
                    onSaveGpaState={saveGpaState}
                    onSeedFromJson={seedFromStaticJson}
                  />
                }
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PersonaProvider>
        <AppContent />
      </PersonaProvider>
    </ThemeProvider>
  );
}
