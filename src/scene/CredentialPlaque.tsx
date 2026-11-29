import React, { useRef } from 'react';
import { RoundedBox } from '@react-three/drei/core/RoundedBox';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENE_COLORS } from './sceneConfig';

export const CredentialPlaque: React.FC = () => {
  const plaqueRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!plaqueRef.current) return;
    // Very slow, calm oscillation (kept under 12 degrees)
    plaqueRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.18;
    plaqueRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.05;
  });

  return (
    <group ref={plaqueRef} position={[1.2, 0.25, -35.8]}>
      {/* Frosted glass architectural plaque */}
      <RoundedBox args={[2.1, 1.35, 0.14]} radius={0.09} smoothness={4}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          roughness={0.14}
          metalness={0.05}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.86}
        />
      </RoundedBox>

      {/* Mint top badge strip */}
      <mesh position={[-0.45, 0.42, 0.08]}>
        <boxGeometry args={[0.85, 0.06, 0.02]} />
        <meshBasicMaterial color={SCENE_COLORS.mint} />
      </mesh>

      {/* Blue structural divider lines */}
      <mesh position={[0, 0.06, 0.08]}>
        <boxGeometry args={[1.65, 0.035, 0.015]} />
        <meshBasicMaterial color={SCENE_COLORS.blue} />
      </mesh>

      <mesh position={[-0.25, -0.22, 0.08]}>
        <boxGeometry args={[1.15, 0.025, 0.015]} />
        <meshBasicMaterial color={SCENE_COLORS.line} />
      </mesh>

      {/* Subtle halo behind plaque */}
      <mesh position={[0, 0, -0.18]}>
        <torusGeometry args={[1.25, 0.012, 12, 64]} />
        <meshBasicMaterial color={SCENE_COLORS.blue} transparent opacity={0.32} />
      </mesh>
    </group>
  );
};
