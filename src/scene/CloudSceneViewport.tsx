import React, { Component, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import type { ExperienceLayerId, SystemLayerId } from '../data/resume';
import { SceneEnvironment } from './SceneEnvironment';
import { CloudCore } from './CloudCore';
import { MetricMonoliths } from './MetricMonoliths';
import { CapabilityNodes } from './CapabilityNodes';
import { DataPaths } from './DataPaths';
import { ExperienceLayers } from './ExperienceLayers';
import { CredentialPlaque } from './CredentialPlaque';
import { ContactLattice } from './ContactLattice';
import { SceneController } from './SceneController';

interface CloudSceneViewportProps {
  activeCapability: SystemLayerId;
  activeExperience: ExperienceLayerId;
  activeSection: string;
  contactFocused: boolean;
  onSelectCapability: (id: SystemLayerId) => void;
  onWebGLFailure?: () => void;
}

class SceneErrorBoundary extends Component<
  { onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export const CloudSceneViewport: React.FC<CloudSceneViewportProps> = ({
  activeCapability,
  activeExperience,
  activeSection,
  contactFocused,
  onSelectCapability,
  onWebGLFailure,
}) => {
  const [pageHidden, setPageHidden] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (contextLost) {
    return null;
  }

  return (
    <div className="world-canvas-stage" aria-hidden="true">
      <SceneErrorBoundary
        onError={() => {
          setContextLost(true);
          onWebGLFailure?.();
        }}
      >
        <Canvas
          tabIndex={-1}
          dpr={[1, 1.75]}
          frameloop={pageHidden ? 'never' : 'always'}
          eventSource={typeof document !== 'undefined' ? document.body : undefined}
          eventPrefix="client"
          camera={{ position: [-1.1, 0.7, 6.2], fov: 42, near: 0.1, far: 65 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                setContextLost(true);
                onWebGLFailure?.();
              },
              false
            );
          }}
        >
          <SceneEnvironment />
          <SceneController
            activeCapability={activeCapability}
            activeSection={activeSection}
          />
          <CloudCore activeCapability={activeCapability} />
          <MetricMonoliths />
          <CapabilityNodes
            activeCapability={activeCapability}
            onSelectCapability={onSelectCapability}
          />
          <DataPaths />
          <ExperienceLayers activeExperience={activeExperience} />
          <CredentialPlaque />
          <ContactLattice contactFocused={contactFocused} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
};
