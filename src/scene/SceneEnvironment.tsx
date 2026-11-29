import React, { useMemo } from 'react';
import { Line } from '@react-three/drei/core/Line';
import { SCENE_COLORS } from './sceneConfig';

export const SceneEnvironment: React.FC = () => {
  const railLines = useMemo(() => {
    const lines: Array<Array<[number, number, number]>> = [];
    // Long longitudinal corridor datum rails from z = 6 to z = -52
    for (const x of [-4.2, -2.1, 0, 2.1, 4.2]) {
      lines.push([
        [x, -1.65, 6],
        [x, -1.65, -52],
      ]);
    }
    // Cross-section ribs every 4 units
    for (let z = 4; z >= -50; z -= 4) {
      lines.push([
        [-4.2, -1.65, z],
        [4.2, -1.65, z],
      ]);
    }
    return lines;
  }, []);

  const architecturalPillars = useMemo<Array<[number, number, number]>>(
    () => [
      [-4.6, 0.4, -4],
      [4.6, 0.4, -12],
      [-4.6, 0.4, -20],
      [4.6, 0.4, -28],
      [-4.6, 0.4, -36],
      [4.6, 0.4, -44],
    ],
    []
  );

  return (
    <group>
      <color attach="background" args={[SCENE_COLORS.paper]} />
      <fog attach="fog" args={[SCENE_COLORS.paper, 5.5, 14.5]} />

      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 10, 8]} intensity={0.95} color="#FFFFFF" />
      <directionalLight position={[-6, 3, -10]} intensity={0.45} color={SCENE_COLORS.mint} />

      {/* Architectural ground datum grid */}
      {railLines.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color={SCENE_COLORS.line}
          lineWidth={0.85}
          transparent
          opacity={0.45}
        />
      ))}

      {/* Minimalist corridor boundary monolith markers */}
      {architecturalPillars.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[0.14, 4.1, 0.14]} />
          <meshStandardMaterial
            color="#E8ECEE"
            roughness={0.5}
            metalness={0.05}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
};
