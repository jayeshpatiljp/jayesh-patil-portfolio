import React, { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import type { ExperienceLayerId, SystemLayerId } from '../data/resume';
import { SceneFallback } from '../components/SceneFallback';
import { CloudCore } from './CloudCore';
import { CapabilityNodes } from './CapabilityNodes';
import { DataPaths } from './DataPaths';
import { ExperienceLayers } from './ExperienceLayers';
import { SceneController } from './SceneController';

interface CloudSceneViewportProps {
  activeCapability: SystemLayerId;
  activeExperience: ExperienceLayerId;
  activeSection: string;
  onSelectCapability: (id: SystemLayerId) => void;
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const CloudSceneViewport: React.FC<CloudSceneViewportProps> = ({
  activeCapability,
  activeExperience,
  activeSection,
  onSelectCapability,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [pageHidden, setPageHidden] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (contextLost) {
    return (
      <SceneFallback
        activeCapability={activeCapability}
        reason="webgl-unavailable"
      />
    );
  }

  const isRenderingActive = inView && !pageHidden;

  return (
    <div ref={containerRef} className="scene-canvas-wrap">
      <SceneErrorBoundary
        fallback={
          <SceneFallback
            activeCapability={activeCapability}
            reason="webgl-unavailable"
          />
        }
      >
        <Canvas
          tabIndex={-1}
          dpr={[1, 1.75]}
          frameloop={isRenderingActive ? 'always' : 'never'}
          camera={{ position: [0, 0.55, 7.2], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={0.95} color="#FFFFFF" />
          <directionalLight position={[-4, -2, 3]} intensity={0.45} color="#85DED4" />

          <SceneController activeSection={activeSection}>
            <CloudCore activeCapability={activeCapability} />
            <CapabilityNodes
              activeCapability={activeCapability}
              onSelectCapability={onSelectCapability}
            />
            <DataPaths />
            <ExperienceLayers activeExperience={activeExperience} />
          </SceneController>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
};
