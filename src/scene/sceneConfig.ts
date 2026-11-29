import type { ExperienceLayerId, SystemLayerId } from '../data/resume';

export const SCENE_COLORS = {
  paper: '#F5F5F3',
  surface: '#FFFFFF',
  ink: '#263B48',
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

export const CORE_LAYERS: CoreLayerSpec[] = [
  {
    id: 'cloud-architecture',
    y: 0.92,
    width: 1.55,
    depth: 1.15,
    nodePosition: [-2.15, 1.05, 0.4],
  },
  {
    id: 'devops-automation',
    y: 0.46,
    width: 1.72,
    depth: 1.25,
    nodePosition: [2.2, 0.65, 0.3],
  },
  {
    id: 'security-compliance',
    y: 0.0,
    width: 1.88,
    depth: 1.35,
    nodePosition: [-2.25, -0.05, -0.35],
  },
  {
    id: 'data-platforms',
    y: -0.46,
    width: 2.02,
    depth: 1.44,
    nodePosition: [2.15, -0.55, -0.25],
  },
  {
    id: 'technical-leadership',
    y: -0.92,
    width: 2.18,
    depth: 1.54,
    nodePosition: [0.0, 1.72, -0.4],
  },
];

export const EXPERIENCE_PLANE_SPECS: Array<{
  id: ExperienceLayerId;
  y: number;
  radius: number;
}> = [
  { id: 'alight', y: -1.32, radius: 2.5 },
  { id: 'wipro', y: -1.52, radius: 2.85 },
  { id: 'kakade', y: -1.72, radius: 3.2 },
];

export const SECTION_CAMERA_OFFSETS: Record<
  string,
  { distance: number; targetY: number }
> = {
  hero: { distance: 7.2, targetY: 0.0 },
  impact: { distance: 7.5, targetY: -0.1 },
  skills: { distance: 6.8, targetY: 0.1 },
  experience: { distance: 7.6, targetY: -0.35 },
  credentials: { distance: 7.3, targetY: 0.05 },
  contact: { distance: 7.4, targetY: 0.0 },
};
