import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SystemLayerId } from '../data/resume';
import { CAMERA_WAYPOINTS, CORE_LAYERS } from './sceneConfig';

interface SceneControllerProps {
  activeCapability: SystemLayerId;
  activeSection: string;
}

export const SceneController: React.FC<SceneControllerProps> = ({
  activeCapability,
  activeSection,
}) => {
  const scrollTargetRef = useRef(0);
  const smoothScrollRef = useRef(0);
  const lookTargetVec = useMemo(() => new THREE.Vector3(1.0, 0.05, 0), []);
  const tempPos = useMemo(() => new THREE.Vector3(), []);
  const tempLook = useMemo(() => new THREE.Vector3(), []);
  const { camera, pointer } = useThree();

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollTargetRef.current = THREE.MathUtils.clamp(
        window.scrollY / maxScroll,
        0,
        1
      );
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      scrollTargetRef.current,
      3.8,
      dt
    );

    const t = smoothScrollRef.current;

    // Piecewise interpolation across spatial waypoints
    let a = CAMERA_WAYPOINTS[0];
    let b = CAMERA_WAYPOINTS[CAMERA_WAYPOINTS.length - 1];
    for (let i = 0; i < CAMERA_WAYPOINTS.length - 1; i++) {
      if (t >= CAMERA_WAYPOINTS[i].t && t <= CAMERA_WAYPOINTS[i + 1].t) {
        a = CAMERA_WAYPOINTS[i];
        b = CAMERA_WAYPOINTS[i + 1];
        break;
      }
    }

    const span = Math.max(0.0001, b.t - a.t);
    const localT = THREE.MathUtils.smoothstep((t - a.t) / span, 0, 1);

    tempPos.set(
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], localT),
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], localT),
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], localT)
    );
    tempLook.set(
      THREE.MathUtils.lerp(a.lookAt[0], b.lookAt[0], localT),
      THREE.MathUtils.lerp(a.lookAt[1], b.lookAt[1], localT),
      THREE.MathUtils.lerp(a.lookAt[2], b.lookAt[2], localT)
    );

    // Subtle focus shift when inspecting capability nodes
    if (activeSection === 'skills') {
      const cap = CORE_LAYERS.find((l) => l.id === activeCapability);
      if (cap) {
        tempLook.x = THREE.MathUtils.lerp(tempLook.x, cap.nodePosition[0] * 0.35, 0.6);
        tempLook.y = THREE.MathUtils.lerp(tempLook.y, cap.nodePosition[1] * 0.45, 0.6);
      }
    }

    // Calm pointer parallax strictly under 8 degrees (~0.08 rad / ~0.55 unit sway)
    const swayX = THREE.MathUtils.clamp(pointer.x * 0.55, -0.55, 0.55);
    const swayY = THREE.MathUtils.clamp(pointer.y * 0.32, -0.32, 0.32);

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      tempPos.x + swayX,
      3.2,
      dt
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      tempPos.y + swayY,
      3.2,
      dt
    );
    camera.position.z = THREE.MathUtils.damp(camera.position.z, tempPos.z, 3.6, dt);

    lookTargetVec.x = THREE.MathUtils.damp(lookTargetVec.x, tempLook.x, 3.4, dt);
    lookTargetVec.y = THREE.MathUtils.damp(lookTargetVec.y, tempLook.y, 3.4, dt);
    lookTargetVec.z = THREE.MathUtils.damp(lookTargetVec.z, tempLook.z, 3.6, dt);
    camera.lookAt(lookTargetVec);
  });

  return null;
};
