import React from 'react';
import * as THREE from 'three';
import type { ExperienceLayerId } from '../data/resume';
import { EXPERIENCE_PLANE_SPECS, SCENE_COLORS } from './sceneConfig';

interface ExperienceLayersProps {
  activeExperience: ExperienceLayerId;
}

export const ExperienceLayers: React.FC<ExperienceLayersProps> = ({
  activeExperience,
}) => {
  return (
    <group>
      {EXPERIENCE_PLANE_SPECS.map((plane) => {
        const isActive = plane.id === activeExperience;
        return (
          <group key={plane.id} position={[0, plane.y, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[plane.radius - 0.14, plane.radius, 64]} />
              <meshBasicMaterial
                color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.line}
                side={THREE.DoubleSide}
                transparent
                opacity={isActive ? 0.55 : 0.22}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
