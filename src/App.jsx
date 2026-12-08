import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AppSimulator from './components/AppSimulator';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectDetailsPage from './components/ProjectDetailsPage';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { projectsData } from './data/portfolioData';
import { CheckCircle2, X } from 'lucide-react';

function getProjectIdFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#project/')) {
    return hash.replace('#project/', '');
  }
  return null;
}

export default function App() {
  const [toastMessage, setToastMessage] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(getProjectIdFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProjectId(getProjectIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedProject = selectedProjectId
    ? projectsData.find((p) => p.id === selectedProjectId) || null
    : null;

  const handleSelectProject = (project) => {
    window.location.hash = `project/${project.id}`;
    setSelectedProjectId(project.id);
  };

  const handleNavigateSection = (href) => {
    const scrollToTarget = () => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (selectedProjectId) {
      setSelectedProjectId(null);
      window.history.replaceState(null, '', href);
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToTarget);
      });
    } else {
      window.history.replaceState(null, '', href);
      scrollToTarget();
    }
  };

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <div style={{ position: 'relative', overflowX: 'hidden', minHeight: '100vh' }}>
      {/* Ambient Lighting Accents */}
      <div className="glow-blob-1" />
      <div className="glow-blob-2" />
      <div className="glow-blob-3" />

      {/* Main Navigation */}
      <Navbar
        onNavigateSection={handleNavigateSection}
        isProjectDetailPage={Boolean(selectedProject)}
      />

      {/* Main Content Flow */}
      <main>
        {selectedProject ? (
          <ProjectDetailsPage
            project={selectedProject}
            onBack={() => handleNavigateSection('#projects')}
          />
        ) : (
          <>
            {/* 1. Hero & Value Proposition */}
            <Hero onOpenContact={() => {}} />

            {/* 2. Interactive Mobile App Simulator (Test-Drive Flagship React Native Apps) */}
            <AppSimulator />

            {/* 3. Technical Skills Arsenal (Bento Grid) */}
            <SkillsSection />

            {/* 4. Complete Production Projects Showcase (Filterable + Deep Dive Modals) */}
            <ProjectsSection onSelectProject={handleSelectProject} />

            {/* 5. Professional Work Experience Timeline */}
            <ExperienceSection />

            {/* 6. Key Achievements & Education Foundation */}
            <AchievementsSection />

            {/* 7. Direct Contact, WhatsApp, & Inquiry Form */}
            <ContactSection onShowToast={showToast} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="toast-notice">
          <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            style={{ marginLeft: '0.5rem', color: '#94a3b8', display: 'flex', alignItems: 'center' }}
            aria-label="Dismiss"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
