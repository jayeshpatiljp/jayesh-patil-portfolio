import React, { useRef } from 'react';
import { RoundedBox } from '@react-three/drei/core/RoundedBox';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { METRIC_MONOLITH_SPECS, SCENE_COLORS } from './sceneConfig';

export const MetricMonoliths: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      child.position.y =
        METRIC_MONOLITH_SPECS[idx].position[1] + Math.sin(t * 0.6 + idx * 1.1) * 0.04;
    });
  });

  return (
    <group ref={groupRef}>
      {METRIC_MONOLITH_SPECS.map((spec) => (
        <group key={spec.id} position={spec.position}>
          <RoundedBox
            args={[0.88, spec.height, 0.34]}
            radius={0.07}
            smoothness={4}
          >
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.18}
              metalness={0.05}
              clearcoat={0.85}
              clearcoatRoughness={0.15}
              transparent
              opacity={0.82}
            />
          </RoundedBox>

          {/* Top accent beacon bar */}
          <mesh position={[0, spec.height / 2 + 0.04, 0]}>
            <boxGeometry args={[0.56, 0.035, 0.14]} />
            <meshBasicMaterial color={spec.accent} />
          </mesh>

          {/* Pedestal ring */}
          <mesh position={[0, -spec.height / 2 - 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.42, 0.5, 32]} />
            <meshBasicMaterial
              color={SCENE_COLORS.line}
              side={THREE.DoubleSide}
              transparent
              opacity={0.65}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};
