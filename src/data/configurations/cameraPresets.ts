import type { CameraPreset, CameraPresetId } from '../types';

/**
 * Zetros 2733A 6x6 world axes (1 unit = 1 meter, ground Y = 0):
 * - Forward = +Z (front bumper at Z = +4.12 m, rear tail at Z = -5.45 m)
 * - Up = +Y
 * - Left (LHD Driver) = +X, Right (Co-driver/curb) = -X
 */
export const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  exterior: {
    id: 'exterior',
    label: { en: 'Exterior', fr: 'Extérieur', ar: 'خارجي' },
    position: [7.4, 3.6, 6.8],
    target: [0.0, 1.35, -0.4],
    fov: 42,
  },
  front: {
    id: 'front',
    label: { en: 'Front', fr: 'Avant', ar: 'الأمام' },
    position: [0.0, 2.05, 8.2],
    target: [0.0, 1.45, 2.1],
    fov: 42,
  },
  rear: {
    id: 'rear',
    label: { en: 'Rear', fr: 'Arrière', ar: 'الخلف' },
    position: [-2.8, 2.4, -9.8],
    target: [0.0, 1.25, -3.4],
    fov: 42,
  },
  cabin: {
    id: 'cabin',
    label: { en: 'Cabin', fr: 'Cabine', ar: 'المقصورة' },
    position: [3.6, 2.75, 2.85],
    target: [0.1, 1.95, 1.55],
    fov: 40,
  },
  engine: {
    id: 'engine',
    label: { en: 'Engine', fr: 'Moteur', ar: 'المحرك' },
    position: [3.2, 2.55, 4.35],
    target: [0.0, 1.5, 2.8],
    fov: 40,
  },
  underside: {
    id: 'underside',
    label: { en: 'Underside', fr: 'Châssis', ar: 'أسفل الشاسيه' },
    position: [3.6, 0.52, -0.25],
    target: [0.0, 0.72, -0.8],
    fov: 46,
  },
};

export const CAMERA_PRESET_ORDER: CameraPresetId[] = [
  'exterior',
  'front',
  'rear',
  'cabin',
  'engine',
  'underside',
];
