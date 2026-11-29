import React, { useMemo, useRef } from 'react';
import { Line } from '@react-three/drei/core/Line';
import { RoundedBox } from '@react-three/drei/core/RoundedBox';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SystemLayerId } from '../data/resume';
import { CORE_LAYERS, SCENE_COLORS } from './sceneConfig';

interface CloudCoreProps {
  activeCapability: SystemLayerId;
}

export const CloudCore: React.FC<CloudCoreProps> = ({ activeCapability }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const spineSegments = useMemo<Array<[number, number, number]>>(
    () => [
      [0, -1.25, 0],
      [0, 1.35, 0],
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.55) * 0.06;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[1.95, 0.05, 0]}>
      <Line
        points={spineSegments}
        color={SCENE_COLORS.blue}
        lineWidth={1.6}
        transparent
        opacity={0.45}
      />

      {CORE_LAYERS.map((layer, index) => {
        const isActive = layer.id === activeCapability;
        return (
          <group key={layer.id} position={[0, layer.y, 0]}>
            {/* Frosted crystalline cloud layer slab */}
            <RoundedBox
              args={[layer.width, 0.25, layer.depth]}
              radius={0.07}
              smoothness={4}
            >
              <meshPhysicalMaterial
                color={isActive ? '#FFFFFF' : '#F2F5F7'}
                roughness={0.2}
                metalness={0.06}
                clearcoat={0.7}
                clearcoatRoughness={0.2}
                transparent
                opacity={isActive ? 0.95 : 0.84}
                emissive={isActive ? SCENE_COLORS.blue : '#000000'}
                emissiveIntensity={isActive ? 0.12 : 0}
              />
            </RoundedBox>

            <mesh position={[0, 0, layer.depth / 2 + 0.008]}>
              <boxGeometry args={[layer.width * 0.74, 0.032, 0.012]} />
              <meshBasicMaterial
                color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.line}
              />
            </mesh>

            {index === 1 && (
              <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[layer.width * 0.92, 0.014, 12, 72]} />
                <meshBasicMaterial
                  color={SCENE_COLORS.blue}
                  transparent
                  opacity={0.34}
                />
              </mesh>
            )}

            {index === 3 && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[layer.width * 0.85, 0.014, 12, 72]} />
                <meshBasicMaterial
                  color={SCENE_COLORS.mint}
                  transparent
                  opacity={0.5}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};
