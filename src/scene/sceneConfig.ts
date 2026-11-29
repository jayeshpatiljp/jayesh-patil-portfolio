import type { ExperienceLayerId, SystemLayerId } from '../data/resume';

export const SCENE_COLORS = {
  paper: '#F5F5F3',
  surface: '#FFFFFF',
  ink: '#263B48',
  slate: '#5A6F7D',
  line: '#C8CED0',
  blue: '#177AC3',
  mint: '#85DED4',
} as const;

export interface CoreLayerSpec {
  id: SystemLayerId;
  y: number;
  width: number;
  depth: number;
  nodePosition: [number, number, number];
}

// Zone 0: Hero Cloud Core at z = 0
export const CORE_LAYERS: CoreLayerSpec[] = [
  {
    id: 'cloud-architecture',
    y: 0.96,
    width: 1.7,
    depth: 1.25,
    nodePosition: [-2.2, 1.15, -15.6],
  },
  {
    id: 'devops-automation',
    y: 0.48,
    width: 1.88,
    depth: 1.36,
    nodePosition: [2.25, 0.75, -16.1],
  },
  {
    id: 'security-compliance',
    y: 0.0,
    width: 2.06,
    depth: 1.48,
    nodePosition: [-2.3, -0.1, -16.9],
  },
  {
    id: 'data-platforms',
    y: -0.48,
    width: 2.22,
    depth: 1.6,
    nodePosition: [2.15, -0.55, -17.3],
  },
  {
    id: 'technical-leadership',
    y: -0.96,
    width: 2.4,
    depth: 1.72,
    nodePosition: [0.0, 1.85, -16.5],
  },
];

// Zone 1: 4 Frosted Metric Monoliths around z = -8
export const METRIC_MONOLITH_SPECS: Array<{
  id: string;
  position: [number, number, number];
  height: number;
  accent: string;
}> = [
  { id: 'cost-reduction', position: [-1.5, 0.1, -7.2], height: 1.7, accent: SCENE_COLORS.blue },
  { id: 'performance-improvement', position: [-0.2, 0.3, -8.2], height: 2.05, accent: SCENE_COLORS.mint },
  { id: 'uptime-reliability', position: [1.15, 0.45, -7.6], height: 2.25, accent: SCENE_COLORS.blue },
  { id: 'concurrent-users', position: [2.35, 0.2, -8.7], height: 1.9, accent: SCENE_COLORS.mint },
];

// Zone 3: 3 Stepped Experience Planes around z = -26
export const EXPERIENCE_PLANE_SPECS: Array<{
  id: ExperienceLayerId;
  position: [number, number, number];
  size: [number, number];
}> = [
  { id: 'kakade', position: [-1.6, -0.75, -24.2], size: [2.4, 1.7] },
  { id: 'wipro', position: [0.2, -0.25, -26.2], size: [2.7, 1.9] },
  { id: 'alight', position: [1.9, 0.35, -28.4], size: [3.0, 2.1] },
];

// Camera spline waypoints mapped to scroll progress [0..1]
export const CAMERA_WAYPOINTS: Array<{
  t: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
}> = [
  { t: 0.0, pos: [-0.35, 0.65, 6.6], lookAt: [0.65, 0.05, 0.0] },
  { t: 0.2, pos: [0.3, 0.65, -2.8], lookAt: [0.4, 0.15, -8.0] },
  { t: 0.42, pos: [-0.4, 0.9, -11.2], lookAt: [0.1, 0.25, -16.5] },
  { t: 0.65, pos: [-0.8, 1.35, -20.5], lookAt: [0.3, -0.1, -26.4] },
  { t: 0.85, pos: [-0.9, 0.75, -30.5], lookAt: [0.8, 0.2, -35.8] },
  { t: 1.0, pos: [0.0, 0.85, -39.2], lookAt: [0.5, 0.2, -45.2] },
];
