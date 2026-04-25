import React, { Suspense, useRef, useState, useEffect, lazy } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload, ScrollControls, Scroll, useScroll } from '@react-three/drei';
import * as THREE from 'three';
import useDeviceDetect from './utils/useDeviceDetect';

// Lazy load sections for better performance
const HeroScene = lazy(() => import('./components/canvas/HeroScene'));
const SkillsOrbit = lazy(() => import('./components/canvas/SkillsOrbit'));
const HeroSection = lazy(() => import('./components/sections/HeroSection'));
const AboutSection = lazy(() => import('./components/sections/AboutSection'));
const ProjectsSection = lazy(() => import('./components/sections/ProjectsSection'));
const ExperienceTimeline = lazy(() => import('./components/sections/ExperienceTimeline'));
const ContactSection = lazy(() => import('./components/sections/ContactSection'));

function CameraRig() {
  const scroll = useScroll();
  
  useFrame((state, delta) => {
    // scroll.offset goes from 0 to 1
    const targetY = -scroll.offset * 20; // Move camera down as we scroll
    const targetZ = 5 + Math.sin(scroll.offset * Math.PI) * 2; // Slight zoom effect
    
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 4, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetZ, 4, delta);
    state.camera.lookAt(0, state.camera.position.y, 0);
  });
  
  return null;
}

function AppContent() {
  const { isMobile, isTablet } = useDeviceDetect();
  const [pages, setPages] = useState(6); // Default fallback
  const htmlContainerRef = useRef(null);

  // Dynamic DPR to save GPU on mobile
  const dpr = isMobile ? 1 : isTablet ? [1, 1.5] : [1, 2];

  useEffect(() => {
    if (!htmlContainerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const contentHeight = entry.contentRect.height;
        const windowHeight = window.innerHeight;
        // Calculate pages needed (content height / viewport height)
        const calculatedPages = contentHeight / windowHeight;
        
        // Update if the difference is significant to avoid micro-flickers
        if (Math.abs(calculatedPages - pages) > 0.1) {
          // Add a tiny buffer (0.1) to ensure the bottom isn't cut off
          setPages(Math.max(calculatedPages + 0.1, 1));
        }
      }
    });

    resizeObserver.observe(htmlContainerRef.current);

    return () => resizeObserver.disconnect();
  }, [pages]);

  return (
    <div className="w-full h-screen bg-background text-white selection:bg-accent/30 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={dpr}>
        <color attach="background" args={['#050505']} />
        <Suspense fallback={null}>
          <ScrollControls pages={pages} damping={0.1}>
            {/* 3D Content */}
            <CameraRig />
            <HeroScene />
            
            {/* Conditionally render or optimize 3D based on device */}
            <SkillsOrbit position={[0, -8, -2]} />
            
            {/* Additional abstract geometry for the bottom sections */}
            <mesh position={[0, -18, -5]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[4, 4, 4]} />
              <meshStandardMaterial color="#050505" emissive="#D4AF37" emissiveIntensity={0.1} wireframe />
            </mesh>
            
            {/* HTML Content Overlay */}
            <Scroll html style={{ width: '100%' }}>
              <div ref={htmlContainerRef}>
                <HeroSection />
                <AboutSection />
                <ExperienceTimeline />
                <ProjectsSection />
                <ContactSection />
              </div>
            </Scroll>
          </ScrollControls>
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
