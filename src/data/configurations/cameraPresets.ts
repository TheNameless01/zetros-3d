import type { CameraPreset, CameraPresetId } from '../types';

/**
 * Zetros 2733A 6x6 coordinate convention (1 unit = 1 meter, ground Y = 0):
 * - +Z = Forward (front bumper at +4.12 m, rear tail at -5.45 m)
 * - +Y = Up
 * - +X = Left (LHD Driver), -X = Right (Co-driver / curb)
 */
export const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  'three-quarter': {
    id: 'three-quarter',
    label: { en: 'Three-Quarter', fr: '3/4 Perspective', ar: 'منظور ثلاثي الأبعاد' },
    position: [7.6, 3.7, 7.1],
    target: [0.0, 1.35, -0.45],
    fov: 42,
  },
  front: {
    id: 'front',
    label: { en: 'Front', fr: 'Avant', ar: 'الأمام' },
    position: [0.0, 2.05, 8.6],
    target: [0.0, 1.45, 2.0],
    fov: 42,
  },
  rear: {
    id: 'rear',
    label: { en: 'Rear', fr: 'Arrière', ar: 'الخلف' },
    position: [-2.4, 2.45, -10.2],
    target: [0.0, 1.3, -3.2],
    fov: 42,
  },
  left: {
    id: 'left',
    label: { en: 'Left (Driver)', fr: 'Gauche (Conducteur)', ar: 'اليسار (السائق)' },
    position: [9.8, 2.1, -0.6],
    target: [0.0, 1.35, -0.6],
    fov: 40,
  },
  right: {
    id: 'right',
    label: { en: 'Right', fr: 'Droite', ar: 'اليمين' },
    position: [-9.8, 2.1, -0.6],
    target: [0.0, 1.35, -0.6],
    fov: 40,
  },
  top: {
    id: 'top',
    label: { en: 'Top Plan', fr: 'Vue de Dessus', ar: 'منظر علوي' },
    position: [0.01, 13.8, -0.5],
    target: [0.0, 1.2, -0.6],
    fov: 42,
  },
  bottom: {
    id: 'bottom',
    label: { en: 'Bottom', fr: 'Vue Inférieure', ar: 'منظر سفلي' },
    position: [2.8, 0.34, -0.8],
    target: [0.0, 0.72, -0.9],
    fov: 48,
  },
  'cabin-interior': {
    id: 'cabin-interior',
    label: { en: 'Cabin Interior', fr: 'Intérieur Cabine', ar: 'داخل المقصورة' },
    position: [2.15, 2.38, 2.15],
    target: [0.05, 1.85, 1.55],
    fov: 44,
  },
  engine: {
    id: 'engine',
    label: { en: 'Engine Bay', fr: 'Compartiment Moteur', ar: 'حجرة المحرك' },
    position: [2.95, 2.55, 4.45],
    target: [0.0, 1.5, 2.85],
    fov: 40,
  },
  underside: {
    id: 'underside',
    label: { en: 'Underside Driveline', fr: 'Dessous & Transmission', ar: 'أسفل الشاسيه والأعمدة' },
    position: [3.8, 0.56, -0.25],
    target: [0.0, 0.75, -0.85],
    fov: 46,
  },
  'front-axle': {
    id: 'front-axle',
    label: { en: 'Front Axle AL7', fr: 'Essieu Avant AL7', ar: 'المحور الأمامي AL7' },
    position: [2.65, 1.15, 4.1],
    target: [0.0, 0.72, 2.6],
    fov: 40,
  },
  'rear-axles': {
    id: 'rear-axles',
    label: { en: 'Rear Axles HD7/HL7', fr: 'Ponts Arrière HD7/HL7', ar: 'المحوران الخلفيان HD7/HL7' },
    position: [3.4, 1.25, -4.4],
    target: [0.0, 0.78, -2.88],
    fov: 42,
  },
  'cargo-platform': {
    id: 'cargo-platform',
    label: { en: 'Cargo Platform', fr: 'Plateau Cargo', ar: 'صندوق الحمولة' },
    position: [5.4, 3.35, -5.8],
    target: [0.0, 1.68, -2.5],
    fov: 42,
  },
};

export const CAMERA_PRESET_ORDER: CameraPresetId[] = [
  'three-quarter',
  'front',
  'rear',
  'left',
  'right',
  'top',
  'bottom',
  'cabin-interior',
  'engine',
  'underside',
  'front-axle',
  'rear-axles',
  'cargo-platform',
];
