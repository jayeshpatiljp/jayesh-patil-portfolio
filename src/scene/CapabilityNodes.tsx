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

const HUB_POSITION: [number, number, number] = [0.0, 0.35, -16.5];

export const CapabilityNodes: React.FC<CapabilityNodesProps> = ({
  activeCapability,
  onSelectCapability,
}) => {
  return (
    <group>
      {/* Central Zone-2 Distribution Hub */}
      <group position={HUB_POSITION}>
        <RoundedBox args={[0.72, 0.72, 0.72]} radius={0.12} smoothness={4}>
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.2}
            metalness={0.08}
            clearcoat={0.8}
            transparent
            opacity={0.88}
          />
        </RoundedBox>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.92, 0.015, 12, 64]} />
          <meshBasicMaterial color={SCENE_COLORS.blue} transparent opacity={0.35} />
        </mesh>
      </group>

      {CORE_LAYERS.map((layer, index) => (
        <SingleCapabilityNode
          key={layer.id}
          id={layer.id}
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
  nodePosition: [number, number, number];
  isActive: boolean;
  useSphere: boolean;
  onSelect: (id: SystemLayerId) => void;
}

const SingleCapabilityNode: React.FC<SingleCapabilityNodeProps> = ({
  id,
  nodePosition,
  isActive,
  useSphere,
  onSelect,
}) => {
  const meshRef = useRef<THREE.Group>(null);

  const connectorPoints = useMemo<Array<[number, number, number]>>(
    () => [HUB_POSITION, nodePosition],
    [nodePosition]
  );

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    const targetScale = isActive ? 1.35 : 1.0;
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
        lineWidth={isActive ? 2.2 : 1.2}
        transparent
        opacity={isActive ? 0.92 : 0.6}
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
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshPhysicalMaterial
              color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.surface}
              roughness={0.22}
              metalness={0.1}
              clearcoat={0.75}
              emissive={isActive ? SCENE_COLORS.mint : '#000000'}
              emissiveIntensity={isActive ? 0.25 : 0}
            />
          </mesh>
        ) : (
          <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.07} smoothness={3}>
            <meshPhysicalMaterial
              color={isActive ? SCENE_COLORS.blue : SCENE_COLORS.surface}
              roughness={0.22}
              metalness={0.1}
              clearcoat={0.75}
              emissive={isActive ? SCENE_COLORS.mint : '#000000'}
              emissiveIntensity={isActive ? 0.25 : 0}
            />
          </RoundedBox>
        )}

        {isActive && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.34, 0.4, 32]} />
            <meshBasicMaterial
              color={SCENE_COLORS.mint}
              side={THREE.DoubleSide}
              transparent
              opacity={0.9}
            />
          </mesh>
        )}
      </group>
    </group>
  );
};
