import React, { useMemo, useRef } from 'react';
import { Line } from '@react-three/drei/core/Line';
import { RoundedBox } from '@react-three/drei/core/RoundedBox';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SystemLayerId } from '../data/resume';
import { CORE_LAYERS, SCENE_COLORS } from './sceneConfig';

interface CapabilityNodesProps {
  activeCapability: SystemLayerId;
  onSelectCapability: (id: SystemLayerId) => void;
}

export const CapabilityNodes: React.FC<CapabilityNodesProps> = ({
  activeCapability,
  onSelectCapability,
}) => {
  return (
    <group>
      {CORE_LAYERS.map((layer, index) => (
        <SingleCapabilityNode
          key={layer.id}
          id={layer.id}
          coreY={layer.y}
          nodePosition={layer.nodePosition}
          isActive={layer.id === activeCapability}
          useSphere={index % 2 === 0}
          onSelect={onSelectCapability}
        />
      ))}
    </group>
  );
};

interface SingleCapabilityNodeProps {
  id: SystemLayerId;
  coreY: number;
  nodePosition: [number, number, number];
  isActive: boolean;
  useSphere: boolean;
  onSelect: (id: SystemLayerId) => void;
}

const SingleCapabilityNode: React.FC<SingleCapabilityNodeProps> = ({
  id,
  coreY,
  nodePosition,
  isActive,
  useSphere,
  onSelect,
}) => {
  const meshRef = useRef<THREE.Group>(null);

  const connectorPoints = useMemo<Array<[number, number, number]>>(
    () => [
      [0, coreY, 0],
      nodePosition,
    ],
    [coreY, nodePosition]
  );

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = isActive ? 1.28 : 1.0;
    const next = THREE.MathUtils.damp(
      meshRef.current.scale.x,
      targetScale,
      6,
      delta
    );
    meshRef.current.scale.setScalar(next);
  });

  return (
    <group>
      <Line
        points={connectorPoints}
        color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.line}
        lineWidth={isActive ? 2 : 1.1}
        transparent
        opacity={isActive ? 0.9 : 0.6}
      />

      <group
        ref={meshRef}
        position={nodePosition}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(id);
        }}
      >
        {useSphere ? (
          <mesh>
            <sphereGeometry args={[0.17, 24, 24]} />
            <meshStandardMaterial
              color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.surface}
              roughness={0.28}
              metalness={0.12}
              emissive={isActive ? SCENE_COLORS.mint : '#000000'}
              emissiveIntensity={isActive ? 0.25 : 0}
            />
          </mesh>
        ) : (
          <RoundedBox args={[0.3, 0.3, 0.3]} radius={0.05} smoothness={3}>
            <meshStandardMaterial
              color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.surface}
              roughness={0.28}
              metalness={0.12}
              emissive={isActive ? SCENE_COLORS.mint : '#000000'}
              emissiveIntensity={isActive ? 0.25 : 0}
            />
          </RoundedBox>
        )}

        {/* Outer halo ring when node is focused */}
        {isActive && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.24, 0.28, 32]} />
            <meshBasicMaterial
              color={SCENE_COLORS.mint}
              side={THREE.DoubleSide}
              transparent
              opacity={0.85}
            />
          </mesh>
        )}
      </group>
    </group>
  );
};
