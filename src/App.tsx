/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense, useState } from 'react';
import Lenis from 'lenis';
import { UIProvider } from './context/UIContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LetopisSection } from './components/LetopisSection';
import { ProjectsSection } from './components/ProjectsSection';
import { DonateSection } from './components/DonateSection';
import { Footer, ModalsAndToasts } from './components/FooterAndModals';
import { CookieBanner } from './components/CookieBanner';
import { useDocumentTitle } from './hooks/useDocumentTitle';

import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { PartnersSection } from './components/PartnersSection';
import { ImpactSection } from './components/ImpactSection';
import { StoriesSection } from './components/StoriesSection';
import { LegalPage } from './pages/LegalPage';
import { useCompactLayout } from './hooks/useCompactLayout';
import { MobileDisclosure } from './components/MobileDisclosure';

// Ленивая загрузка — страницы загружаются только при переходе на них
// Уменьшает инициальный JS-бандл и ускоряет первую загрузку
const SvyazPage = lazy(() => import('./pages/SvyazPage').then(m => ({ default: m.SvyazPage })));
const CabinsPage = lazy(() => import('./pages/CabinsPage').then(m => ({ default: m.CabinsPage })));
const TrainingPage = lazy(() => import('./pages/TrainingPage').then(m => ({ default: m.TrainingPage })));
const FamilyStoryPage = lazy(() => import('./pages/FamilyStoryPage').then(m => ({ default: m.FamilyStoryPage })));
const FamilyPoemPage = lazy(() => import('./pages/FamilyPoemPage').then(m => ({ default: m.FamilyPoemPage })));

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [location]);

  return null;
}

function SmoothScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    const nativeScrollPreferred = pathname.startsWith('/stories/') || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches;
    if (nativeScrollPreferred) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    let frameId: number;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);
    const handleReaderScrollLock = (event: Event) => {
      if ((event as CustomEvent<boolean>).detail) lenis.stop();
      else lenis.start();
    };
    window.addEventListener('chronicle-scroll-lock', handleReaderScrollLock);
    return () => {
      window.removeEventListener('chronicle-scroll-lock', handleReaderScrollLock);
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [pathname]);
  return null;
}

/** Заглушка пока lazy-страницы подгружаются */
function PageLoader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ width: 40, height: 40, border: '3px solid var(--purple)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>
  );
}

function HomePage() {
  useDocumentTitle(); // устанавливает title для главной страницы
  const compact = useCompactLayout();
  if (compact) return (
    <div className="warm-editorial-home compact-home">
      <Hero />
      <ProjectsSection />
      <AboutSection compact />
      <StoriesSection />
      <PartnersSection />
      <ContactSection compact />
      <div className="mobile-more">
        <MobileDisclosure title="Летопись" hint="Встречи, события и жизнь сообщества" anchor="letopis"><LetopisSection /></MobileDisclosure>
        <MobileDisclosure title="Результаты нашей работы" hint="Участие семей и обучение специалистов"><ImpactSection /></MobileDisclosure>
        <MobileDisclosure title="Поддержать семьи" hint="Помочь нашим программам продолжаться" anchor="donate"><DonateSection /></MobileDisclosure>
      </div>
    </div>
  );
  return (
    <div className="warm-editorial-home">
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <LetopisSection />
      <StoriesSection />
      <ImpactSection />
      <DonateSection />
      <PartnersSection />
      <ContactSection />
    </div>
  );
}

function ChapterRail() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    if (location.pathname !== '/') return;
    const ids = ['about', 'projects', 'letopis', 'stories', 'donate', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: '-38% 0px -50% 0px', threshold: [0, 0.1, 0.35] });
    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  if (location.pathname !== '/') return null;
  const links = [
    ['about', 'О служении'], ['projects', 'Помощь семьям'], ['letopis', 'Летопись'],
    ['stories', 'Истории'], ['donate', 'Поддержать'], ['contact', 'Контакты'],
  ];
  return (
    <nav className="chapter-rail" aria-label="Разделы страницы">
      {links.map(([id, label], index) => (
        <a key={id} href={`#${id}`} className={activeSection === id ? 'is-active' : ''} aria-current={activeSection === id ? 'location' : undefined}>
          {String(index + 1).padStart(2, '0')} <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

function MobileSupportCta() {
  const location = useLocation();
  const [visibleOnHome, setVisibleOnHome] = useState(false);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const hero = document.getElementById('hero-section');
    const destinations = ['contact', 'donate']
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const updateVisibility = () => {
      const pastHero = (hero?.getBoundingClientRect().bottom ?? window.innerHeight) < window.innerHeight * 0.35;
      const destinationVisible = destinations.some((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.55 && rect.bottom > 0;
      });
      setVisibleOnHome(pastHero && !destinationVisible);
    };
    updateVisibility();
    const delayedUpdate = window.setTimeout(updateVisibility, 350);
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.clearTimeout(delayedUpdate);
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [location.pathname, location.hash]);

  const isHome = location.pathname === '/';
  if (!isHome && location.pathname !== '/stories/rozhdennye-serdtsem') return null;
  const visible = !isHome || visibleOnHome;
  return (
    <Link className={`mobile-help-cta${isHome ? '' : ' mobile-help-cta--story'}${visible ? ' is-visible' : ''}`} to="/#donate">
      Поддержать
    </Link>
  );
}

export default function App() {
  return (
    <UIProvider>
      <a className="skip-link" href="#main-content">Перейти к основному содержанию</a>
      <SmoothScroll />
      <ScrollToHash />
      <Navbar />
      <ChapterRail />
      <MobileSupportCta />
      <main id="main-content" className="relative">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/svyaz" element={<SvyazPage />} />
            <Route path="/domiki" element={<CabinsPage />} />
            <Route path="/cabins" element={<CabinsPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/team" element={<Navigate to="/#about" replace />} />
            <Route path="/stories/rozhdennye-serdtsem" element={<FamilyStoryPage />} />
            <Route path="/stories/semya-evgenii" element={<FamilyPoemPage />} />
            <Route path="/privacy" element={<LegalPage kind="privacy" />} />
            <Route path="/terms" element={<LegalPage kind="terms" />} />
            <Route path="/consent" element={<LegalPage kind="consent" />} />
            <Route path="/mailing-consent" element={<LegalPage kind="mailing" />} />
            <Route path="/offer" element={<LegalPage kind="offer" />} />
            <Route path="/recurring" element={<Navigate to="/#donate" replace />} />
            <Route path="/legal" element={<LegalPage kind="legal" />} />
            <Route path="/reports" element={<LegalPage kind="reports" />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ModalsAndToasts />
      <CookieBanner />
    </UIProvider>
  );
}
