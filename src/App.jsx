import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload, ScrollControls, Scroll, useScroll } from '@react-three/drei';
import HeroScene from './components/canvas/HeroScene';
import SkillsOrbit from './components/canvas/SkillsOrbit';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExperienceTimeline from './components/sections/ExperienceTimeline';
import ContactSection from './components/sections/ContactSection';
import * as THREE from 'three';

function CameraRig() {
  const scroll = useScroll();
  const group = useRef();
  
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

function App() {
  return (
    <div className="w-full h-screen bg-background text-white selection:bg-accent/30 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <color attach="background" args={['#050505']} />
        <Suspense fallback={null}>
          <ScrollControls pages={6} damping={0.1}>
            {/* 3D Content */}
            <CameraRig />
            <HeroScene />
            
            {/* Position the SkillsOrbit so it aligns with the About/Skills section (approx page 1.5-2) */}
            <SkillsOrbit position={[0, -8, -2]} />
            
            {/* Additional abstract geometry for the bottom sections */}
            <mesh position={[0, -18, -5]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[4, 4, 4]} />
              <meshStandardMaterial color="#050505" emissive="#D4AF37" emissiveIntensity={0.1} wireframe />
            </mesh>
            
            {/* HTML Content Overlay */}
            <Scroll html style={{ width: '100%' }}>
              <HeroSection />
              <AboutSection />
              <ExperienceTimeline />
              <ProjectsSection />
              <ContactSection />
            </Scroll>
          </ScrollControls>
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
