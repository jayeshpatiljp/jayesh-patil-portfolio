import React, { useMemo, useRef } from 'react';
import { Line } from '@react-three/drei/core/Line';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CORE_LAYERS, SCENE_COLORS } from './sceneConfig';

export const DataPaths: React.FC = () => {
  const curves = useMemo(() => {
    return CORE_LAYERS.slice(0, 4).map((layer, index) => {
      const next = CORE_LAYERS[index + 1];
      const start = new THREE.Vector3(...layer.nodePosition);
      const end = new THREE.Vector3(...next.nodePosition);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .add(new THREE.Vector3(0, 0.22, index % 2 === 0 ? 0.55 : -0.55));

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return curve.getPoints(28).map((p) => [p.x, p.y, p.z] as [number, number, number]);
    });
  }, []);

  return (
    <group>
      {curves.map((points, idx) => (
        <AnimatedDashedPath key={idx} points={points} speed={0.22 + idx * 0.04} />
      ))}
    </group>
  );
};

interface AnimatedDashedPathProps {
  points: Array<[number, number, number]>;
  speed: number;
}

const AnimatedDashedPath: React.FC<AnimatedDashedPathProps> = ({ points, speed }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lineRef = useRef<any>(null);

  useFrame((_, delta) => {
    const mat = lineRef.current?.material;
    if (mat && typeof mat.dashOffset === 'number') {
      mat.dashOffset -= delta * speed;
    }
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      color={SCENE_COLORS.mint}
      lineWidth={1.25}
      dashed
      dashSize={0.18}
      gapSize={0.14}
      transparent
      opacity={0.75}
    />
  );
};
