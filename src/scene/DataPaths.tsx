import React, { useMemo, useRef } from 'react';
import { Line } from '@react-three/drei/core/Line';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CORE_LAYERS, SCENE_COLORS } from './sceneConfig';

export const DataPaths: React.FC = () => {
  const curves = useMemo(() => {
    // Inter-node arcs in Capabilities Zone
    const nodeArcs = CORE_LAYERS.slice(0, 4).map((layer, index) => {
      const next = CORE_LAYERS[index + 1];
      const start = new THREE.Vector3(...layer.nodePosition);
      const end = new THREE.Vector3(...next.nodePosition);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .add(new THREE.Vector3(0, 0.35, index % 2 === 0 ? 0.65 : -0.65));

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return curve.getPoints(28).map((p) => [p.x, p.y, p.z] as [number, number, number]);
    });

    // Corridor flow spines linking the 6 spatial chapters
    const corridorSpines = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.45, -0.5, 0),
        new THREE.Vector3(0.4, -0.6, -7.8),
        new THREE.Vector3(0.0, -0.2, -16.5),
        new THREE.Vector3(0.2, -0.25, -26.2),
        new THREE.Vector3(1.2, -0.2, -35.8),
        new THREE.Vector3(0.7, -0.1, -45.2),
      ])
        .getPoints(90)
        .map((p) => [p.x, p.y, p.z] as [number, number, number]),
    ];

    return [...nodeArcs, ...corridorSpines];
  }, []);

  return (
    <group>
      {curves.map((points, idx) => (
        <AnimatedDashedPath
          key={idx}
          points={points}
          speed={0.22 + idx * 0.03}
          color={idx === curves.length - 1 ? SCENE_COLORS.blue : SCENE_COLORS.mint}
        />
      ))}
    </group>
  );
};

interface AnimatedDashedPathProps {
  points: Array<[number, number, number]>;
  speed: number;
  color: string;
}

const AnimatedDashedPath: React.FC<AnimatedDashedPathProps> = ({
  points,
  speed,
  color,
}) => {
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
      color={color}
      lineWidth={1.35}
      dashed
      dashSize={0.24}
      gapSize={0.18}
      transparent
      opacity={0.72}
    />
  );
};
