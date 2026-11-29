import React, { useMemo } from 'react';
import { Line } from '@react-three/drei/core/Line';
import { RoundedBox } from '@react-three/drei/core/RoundedBox';
import type { SystemLayerId } from '../data/resume';
import { CORE_LAYERS, SCENE_COLORS } from './sceneConfig';

interface CloudCoreProps {
  activeCapability: SystemLayerId;
}

export const CloudCore: React.FC<CloudCoreProps> = ({ activeCapability }) => {
  const spineSegments = useMemo<Array<[number, number, number]>>(
    () => [
      [0, -1.05, 0],
      [0, 1.05, 0],
    ],
    []
  );

  return (
    <group>
      {/* Central vertical backbone connector */}
      <Line
        points={spineSegments}
        color={SCENE_COLORS.blue}
        lineWidth={1.6}
        transparent
        opacity={0.45}
      />

      {/* Five stacked cloud discipline layers */}
      {CORE_LAYERS.map((layer, index) => {
        const isActive = layer.id === activeCapability;
        return (
          <group key={layer.id} position={[0, layer.y, 0]}>
            <RoundedBox
              args={[layer.width, 0.24, layer.depth]}
              radius={0.06}
              smoothness={4}
            >
              <meshStandardMaterial
                color={isActive ? '#FFFFFF' : '#F4F6F8'}
                roughness={0.35}
                metalness={0.08}
                emissive={isActive ? SCENE_COLORS.blue : '#000000'}
                emissiveIntensity={isActive ? 0.14 : 0}
              />
            </RoundedBox>

            {/* Accent trim bar along front face */}
            <mesh position={[0, 0, layer.depth / 2 + 0.008]}>
              <boxGeometry args={[layer.width * 0.72, 0.032, 0.012]} />
              <meshBasicMaterial
                color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.line}
              />
            </mesh>

            {/* Translucent orbital indicator ring around middle and top layers */}
            {(index === 0 || index === 2) && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[layer.width * 0.78, 0.012, 12, 64]} />
                <meshBasicMaterial
                  color={isActive ? SCENE_COLORS.mint : SCENE_COLORS.blue}
                  transparent
                  opacity={isActive ? 0.65 : 0.24}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};
