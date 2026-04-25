import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Trail, Float, Html } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
  "Java", "Spring Boot", "React", "Three.js", "Oracle SQL", "JavaScript", "Tailwind", "Selenium", "Git", "REST APIs"
];

function SkillNode({ skill, radius, angle, speed, yOffset }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current && !hovered) {
      // Orbiting math
      meshRef.current.position.x = Math.cos(time * speed + angle) * radius;
      meshRef.current.position.z = Math.sin(time * speed + angle) * radius;
      meshRef.current.position.y = yOffset + Math.sin(time * speed * 2 + angle) * 0.5;
    }
    
    if (meshRef.current && hovered) {
      // Pulse effect on hover
      const scale = 1 + Math.sin(time * 5) * 0.1;
      meshRef.current.scale.set(scale, scale, scale);
    } else if (meshRef.current) {
      meshRef.current.scale.set(1, 1, 1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh 
        ref={meshRef} 
        onPointerOver={() => setHovered(true)} 
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial 
          color={hovered ? "#00E5FF" : "#D4AF37"} 
          emissive={hovered ? "#00E5FF" : "#D4AF37"}
          emissiveIntensity={hovered ? 2 : 0.5}
          roughness={0.2}
          metalness={0.8}
        />
        
        <Html distanceFactor={10} position={[0, 0.5, 0]} center zIndexRange={[100, 0]} className={`transition-opacity duration-300 pointer-events-none ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/20 rounded-full text-white text-xs font-semibold whitespace-nowrap gold-glow">
            {skill}
          </div>
        </Html>
      </mesh>
    </Float>
  );
}

export default function SkillsOrbit({ position = [0, -10, -5] }) {
  const coreRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.5;
      coreRef.current.rotation.x = time * 0.2;
    }
  });

  return (
    <group position={position}>
      {/* Center Energy Core */}
      <Float speed={3} rotationIntensity={2} floatIntensity={2}>
        <Sphere args={[1, 64, 64]} ref={coreRef}>
          <MeshDistortMaterial
            color="#050505"
            attach="material"
            distort={0.5}
            speed={3}
            roughness={0.1}
            metalness={0.9}
            emissive="#D4AF37"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </Float>

      {/* Orbiting Nodes */}
      {skills.map((skill, i) => {
        const radius = 3 + Math.random() * 2;
        const angle = (i / skills.length) * Math.PI * 2;
        const speed = 0.2 + Math.random() * 0.3;
        const yOffset = (Math.random() - 0.5) * 4;

        return (
          <SkillNode 
            key={i} 
            skill={skill} 
            radius={radius} 
            angle={angle} 
            speed={speed} 
            yOffset={yOffset} 
          />
        );
      })}
    </group>
  );
}
