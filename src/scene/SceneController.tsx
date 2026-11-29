import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SECTION_CAMERA_OFFSETS } from './sceneConfig';

interface SceneControllerProps {
  activeSection: string;
  children: React.ReactNode;
}

export const SceneController: React.FC<SceneControllerProps> = ({
  activeSection,
  children,
}) => {
  const rigRef = useRef<THREE.Group>(null);
  const { camera, pointer } = useThree();

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const config =
      SECTION_CAMERA_OFFSETS[activeSection] ?? SECTION_CAMERA_OFFSETS.hero;

    // Subtle pointer tilt strictly under 8 degrees (max ~5.1 deg = 0.09 rad)
    const targetRotY = THREE.MathUtils.clamp(pointer.x * 0.09, -0.09, 0.09);
    const targetRotX = THREE.MathUtils.clamp(-pointer.y * 0.06, -0.06, 0.06);

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        targetRotY,
        3.2,
        clampedDelta
      );
      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        targetRotX,
        3.2,
        clampedDelta
      );
    }

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      config.distance,
      2.6,
      clampedDelta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      config.targetY + 0.55,
      2.6,
      clampedDelta
    );
    camera.lookAt(0, config.targetY, 0);
  });

  return <group ref={rigRef}>{children}</group>;
};
