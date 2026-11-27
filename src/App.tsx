import { useCallback, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AppShell from './components/AppShell';
import TerminalHero from './components/TerminalHero';
import ProjectsSection from './components/ProjectsSection';
import IdeasSection from './components/IdeasSection';
import AboutSection from './components/AboutSection';
import TechStack from './components/TechStack';
import ContactSection from './components/ContactSection';
import HiddenPage from './components/HiddenPage';
import ProjectDetail from './components/ProjectDetail';
import TerminalLoader from './components/TerminalLoader';
import { easterEgg } from './data/site';
import type { SecretEmoji } from './types';

interface HomePageProps {
  onEmojiClick: (emoji: SecretEmoji) => void;
  clickedEmojis: string[];
  showHiddenPage: boolean;
  setShowHiddenPage: (show: boolean) => void;
}

function HomePage({
  onEmojiClick,
  clickedEmojis,
  showHiddenPage,
  setShowHiddenPage
}: HomePageProps) {
  const foundCount = clickedEmojis.length;

  return (
    <>
      {/* The three secret markers live one per section: 🤖 Overview,
          ☕ About, 🚀 Contact. All three must be clicked to unlock. */}
      <TerminalHero onEmojiClick={onEmojiClick} clickedEmojis={clickedEmojis} />
      <ProjectsSection />
      <IdeasSection />
      <AboutSection onEmojiClick={onEmojiClick} clickedEmojis={clickedEmojis} />
      <TechStack />
      <ContactSection onEmojiClick={onEmojiClick} clickedEmojis={clickedEmojis} />

      {/* Hidden page, unlocked by the three-emoji hunt */}
      <AnimatePresence>
        {showHiddenPage && <HiddenPage onClose={() => setShowHiddenPage(false)} />}
      </AnimatePresence>

      {/* Hunt progress, a small native toast docked above the status bar */}
      <AnimatePresence>
        {foundCount > 0 && foundCount < easterEgg.total && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed bottom-8 right-4 z-50 flex items-center gap-2 rounded-md border border-line bg-panel px-2.5 py-1.5 shadow-popover"
            role="status"
          >
            <span className="font-mono text-2xs uppercase tracking-wide text-ink-faint">
              {easterEgg.progressLabel} {foundCount}/{easterEgg.total}
            </span>
            <span className="flex items-center gap-1" aria-hidden="true">
              {easterEgg.emojis.map((emoji) => (
                <span
                  key={emoji}
                  className={`h-2 w-2 rounded-sm border ${
                    clickedEmojis.includes(emoji)
                      ? 'border-accent bg-accent'
                      : 'border-line-strong bg-transparent'
                  }`}
                />
              ))}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function App() {
  const [showHiddenPage, setShowHiddenPage] = useState(false);
  const [clickedEmojis, setClickedEmojis] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Cross-route scroll restore: a nav item picked on /project/:id routes back
  // to '/' carrying the anchor, and the scroll finishes once the DOM is ready.
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (location.pathname !== '/' || !state?.scrollTo) return;

    const target = document.querySelector(state.scrollTo);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      window.history.replaceState(
        {},
        document.title,
        window.location.pathname + window.location.search
      );
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location]);

  const handleEmojiClick = useCallback((emoji: SecretEmoji) => {
    setClickedEmojis((previous) =>
      previous.includes(emoji) ? previous : [...previous, emoji]
    );
  }, []);

  // All three found -> reveal the hidden page. Kept in an effect rather than in
  // the state updater so the updater stays pure under StrictMode.
  useEffect(() => {
    if (!easterEgg.emojis.every((secret) => clickedEmojis.includes(secret))) return;
    const timer = window.setTimeout(() => setShowHiddenPage(true), 500);
    return () => window.clearTimeout(timer);
  }, [clickedEmojis]);

  if (loading) {
    return <TerminalLoader onComplete={() => setLoading(false)} />;
  }

  return (
    <AppShell foundCount={clickedEmojis.length}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onEmojiClick={handleEmojiClick}
              clickedEmojis={clickedEmojis}
              showHiddenPage={showHiddenPage}
              setShowHiddenPage={setShowHiddenPage}
            />
          }
        />
        <Route path="/project/:projectId" element={<ProjectDetail />} />
      </Routes>
    </AppShell>
  );
}

export default App;
