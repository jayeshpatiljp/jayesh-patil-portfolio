import React, { useMemo } from 'react';
import { Line } from '@react-three/drei/core/Line';
import { RoundedBox } from '@react-three/drei/core/RoundedBox';
import type { ExperienceLayerId } from '../data/resume';
import { EXPERIENCE_PLANE_SPECS, SCENE_COLORS } from './sceneConfig';

interface ExperienceLayersProps {
  activeExperience: ExperienceLayerId;
}

export const ExperienceLayers: React.FC<ExperienceLayersProps> = ({
  activeExperience,
}) => {
  const stepBridgePoints = useMemo<Array<[number, number, number]>>(
    () => EXPERIENCE_PLANE_SPECS.map((s) => s.position),
    []
  );

  return (
    <group>
      <Line
        points={stepBridgePoints}
        color={SCENE_COLORS.blue}
        lineWidth={1.6}
        transparent
        opacity={0.5}
      />

      {EXPERIENCE_PLANE_SPECS.map((plane) => {
        const isActive = plane.id === activeExperience;
        return (
          <group key={plane.id} position={plane.position}>
            <RoundedBox
              args={[plane.size[0], 0.14, plane.size[1]]}
              radius={0.05}
              smoothness={3}
            >
              <meshPhysicalMaterial
                color={isActive ? '#FFFFFF' : '#EFF2F4'}
                roughness={0.22}
                metalness={0.06}
                clearcoat={0.75}
                transparent
                opacity={isActive ? 0.94 : 0.76}
                emissive={isActive ? SCENE_COLORS.blue : '#000000'}
                emissiveIntensity={isActive ? 0.12 : 0}
              />
            </RoundedBox>

            <mesh position={[0, 0.08, plane.size[1] / 2 - 0.08]}>
              <boxGeometry args={[plane.size[0] * 0.72, 0.025, 0.03]} />
              <meshBasicMaterial
                color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.line}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
