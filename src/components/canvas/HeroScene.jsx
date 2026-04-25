import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import useDeviceDetect from '../../utils/useDeviceDetect';

export default function HeroScene() {
  const sphereRef = useRef();
  const particlesRef = useRef();
  const { viewport, mouse } = useThree();
  const { isMobile, isTablet } = useDeviceDetect();

  // Reduce particle count on mobile/tablet to maintain high FPS
  const particlesCount = isMobile ? 300 : isTablet ? 600 : 1000;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15; // z
    }
    return positions;
  }, [particlesCount]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate sphere slightly
    if (sphereRef.current) {
      sphereRef.current.rotation.x = time * 0.2;
      sphereRef.current.rotation.y = time * 0.3;
    }

    // Parallax effect based on mouse (only on desktop/tablet for better performance)
    if (particlesRef.current && !isMobile) {
      particlesRef.current.rotation.x = -mouse.y * 0.1;
      particlesRef.current.rotation.y = mouse.x * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#D4AF37" />
      <pointLight position={[-5, -5, -5]} intensity={2} color="#00E5FF" />
      
      <Float 
        speed={isMobile ? 0.8 : 1.5} 
        rotationIntensity={isMobile ? 0.5 : 1} 
        floatIntensity={isMobile ? 1 : 2}
      >
        <Sphere 
          args={[1.5, isMobile ? 32 : 64, isMobile ? 32 : 64]} 
          ref={sphereRef} 
          position={[0, 0, 0]}
        >
          <MeshDistortMaterial
            color="#050505"
            attach="material"
            distort={isMobile ? 0.2 : 0.4}
            speed={isMobile ? 1 : 2}
            roughness={0.2}
            metalness={0.8}
            emissive="#00E5FF"
            emissiveIntensity={0.2}
          />
        </Sphere>
      </Float>

      <Points ref={particlesRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#D4AF37"
          size={isMobile ? 0.05 : 0.03}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </>
  );
}
