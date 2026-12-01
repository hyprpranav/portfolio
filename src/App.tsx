import React, { Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load 3D WebGL Forest scene so initial Hero render is instant
const ForestScene = React.lazy(() => import('./components/three/ForestScene'));

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [webglSupported] = useState<boolean>(() =>
    typeof window !== 'undefined' ? checkWebGLSupport() : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const scrollProgressRef = useRef<number>(0);

  // Sync Lenis smooth scroll + GSAP ScrollTrigger + 3D forest camera progress
  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      setShowScrollTop(window.scrollY > 450);
    };

    if (reducedMotion) {
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
      return () => window.removeEventListener('scroll', updateProgress);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      updateProgress();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    updateProgress();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#040b06] text-[#f4f9f5] flex flex-col relative overflow-x-hidden">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#c4f83e] text-[#040b06] rounded-lg text-xs font-mono font-bold shadow-lg"
      >
        Skip to main content
      </a>

      {/* Real 3D Forest Canopy WebGL Layer (lazy-loaded with fallback) */}
      {webglSupported && (
        <WebGLErrorBoundary>
          <Suspense fallback={null}>
            <ForestScene
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </WebGLErrorBoundary>
      )}

      {/* HUD Navigation */}
      <Navbar
        onOpenResume={() => setIsResumeModalOpen(true)}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
      />

      {/* Immersive Environmental Chapters */}
      <main id="main-content" className="relative z-10 flex-1">
        <Hero />
        <About onOpenResume={() => setIsResumeModalOpen(true)} />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact onOpenResume={() => setIsResumeModalOpen(true)} />
      </main>

      <Resume
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      <Footer />

      {/* Floating Scroll To Top */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-30 p-3.5 rounded-full bg-[#0a1d11]/90 backdrop-blur-md text-[#c4f83e] shadow-lime-glow border border-[#c4f83e]/45 hover:bg-[#c4f83e] hover:text-[#040b06] hover:scale-105 active:scale-95 transition-all duration-200"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default App;
