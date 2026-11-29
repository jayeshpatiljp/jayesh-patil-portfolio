import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENE_COLORS } from './sceneConfig';

interface ContactLatticeProps {
  contactFocused: boolean;
}

const COUNT = 72;

export const ContactLattice: React.FC<ContactLatticeProps> = ({ contactFocused }) => {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const coalesceRef = useRef(0);

  const seeds = useMemo(() => {
    return Array.from({ length: COUNT }, (_, idx) => {
      const angle = (idx / COUNT) * Math.PI * 2;
      const ring = (idx % 3) * 0.45 + 0.9;
      const yBase = ((idx % 6) - 2.5) * 0.36;
      return {
        angle,
        ring,
        yBase,
        speed: 0.25 + (idx % 5) * 0.06,
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (!instancedRef.current) return;
    const t = state.clock.elapsedTime;
    coalesceRef.current = THREE.MathUtils.damp(
      coalesceRef.current,
      contactFocused ? 1 : 0,
      4.5,
      Math.min(delta, 0.05)
    );
    const c = coalesceRef.current;

    for (let i = 0; i < COUNT; i++) {
      const s = seeds[i];
      const theta = s.angle + t * s.speed * (1 - c * 0.4);
      const radius = THREE.MathUtils.lerp(s.ring + 0.45, 0.95, c);
      const y = THREE.MathUtils.lerp(
        s.yBase + Math.sin(t * 0.8 + i) * 0.14,
        Math.sin(s.angle * 2) * 0.35,
        c
      );

      dummy.position.set(
        0.75 + Math.cos(theta) * radius,
        0.25 + y,
        -45.2 + Math.sin(theta) * radius
      );
      dummy.rotation.set(t * 0.3 + i, theta, 0);
      const scale = THREE.MathUtils.lerp(0.085, 0.105, c);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      instancedRef.current.setMatrixAt(i, dummy.matrix);
    }

    instancedRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={instancedRef} args={[undefined, undefined, COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={contactFocused ? SCENE_COLORS.blue : SCENE_COLORS.ink}
          roughness={0.3}
          metalness={0.15}
        />
      </instancedMesh>

      {/* Central core beacon */}
      <mesh position={[0.75, 0.25, -45.2]}>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshPhysicalMaterial
          color={SCENE_COLORS.mint}
          roughness={0.2}
          clearcoat={0.8}
          emissive={SCENE_COLORS.blue}
          emissiveIntensity={contactFocused ? 0.35 : 0.12}
        />
      </mesh>
    </group>
  );
};
