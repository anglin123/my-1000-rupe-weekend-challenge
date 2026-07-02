"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Sparkles, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

// A component for moving "city lights" passing by like a train window
function PassingLights() {
  const group = useRef<THREE.Group>(null);
  const lights = useMemo(() => {
    return Array.from({ length: 20 }).map(() => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * -20 - 10
      ),
      color: new THREE.Color().setHSL(
        Math.random() * 0.1 + 0.05, // warm orange/gold hues
        0.8,
        0.5
      ),
      speed: Math.random() * 0.2 + 0.1,
    }));
  }, []);

  useFrame(() => {
    if (group.current) {
      group.current.children.forEach((child, i) => {
        child.position.x -= lights[i].speed;
        if (child.position.x < -15) {
          child.position.x = 15;
        }
      });
    }
  });

  return (
    <group ref={group}>
      {lights.map((light, i) => (
        <mesh key={i} position={light.position}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color={light.color} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

// Procedural Rain using points
function RainParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const rainCount = 1500;

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(rainCount * 3);
    const spd = new Float32Array(rainCount);
    for (let i = 0; i < rainCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;     // x
      pos[i * 3 + 1] = Math.random() * 20;         // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
      spd[i] = Math.random() * 0.2 + 0.1;
    }
    return [pos, spd];
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      const positionsAttr = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < rainCount; i++) {
        positionsAttr.setY(i, positionsAttr.getY(i) - speeds[i]);
        positionsAttr.setX(i, positionsAttr.getX(i) - speeds[i] * 0.5); // Wind effect
        
        if (positionsAttr.getY(i) < -5) {
          positionsAttr.setY(i, 10);
          positionsAttr.setX(i, (Math.random() - 0.5) * 20);
        }
      }
      positionsAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#88bbee" transparent opacity={0.4} />
    </points>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  
  useFrame(() => {
    // Subtle parallax based on mouse
    camera.position.x += (pointer.x * 1 - camera.position.x) * 0.05;
    camera.position.y += (pointer.y * 1 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-gradient-to-b from-moody-black to-ocean-blue">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <fog attach="fog" args={["#0a1128", 2, 15]} />
        <ambientLight intensity={0.2} />
        
        {/* Passing streetlights/train lights */}
        <PassingLights />
        
        {/* Rain */}
        <RainParticles />
        
        {/* Distant stars/city lights */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <CameraRig />
      </Canvas>
    </div>
  );
}
