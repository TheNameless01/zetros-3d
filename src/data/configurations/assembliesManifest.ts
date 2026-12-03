import type { AssemblyGroupMeta } from '../types';

export const ASSEMBLIES_MANIFEST: AssemblyGroupMeta[] = [
  {
    id: 'cab_and_hood',
    name: {
      en: 'Cab, Forward-Tilting Hood & Intake',
      fr: 'Cabine, Capot Basculant & Prise d’Air',
      ar: 'المقصورة وغطاء المحرك القابل للإمالة ومدخل الهواء',
    },
    description: {
      en: 'Fixed 3-point bonneted cab, walkable tilting hood, INS/FIS cockpit, cabin pollen filter, and right A-pillar air snorkel.',
      fr: 'Cabine fixe 3 points, capot basculant accessible, poste INS/FIS, filtre d’habitacle et snorkel droit.',
      ar: 'مقصورة ثابتة بثلاث نقاط، غطاء محرك أمامي قابل للإمالة، لوحة العدادات، وفلتر المقصورة.',
    },
    glbSlotPath: '/models/zetros/cab_and_hood.glb',
    defaultVisible: true,
    supportsCutaway: true,
  },
  {
    id: 'powertrain',
    name: {
      en: 'Powertrain, Cooling, Exhaust & Driveline',
      fr: 'Groupe Motopropulseur, Refroidissement & Arbres',
      ar: 'مجموعة القدرة والمحرك والتبريد والعادم وأعمدة الإدارة',
    },
    description: {
      en: 'OM 926 LA engine, radiator/intercooler pack, G 131-9 gearbox, VG 1700-3W drop transfer case, 4 propshafts, and Euro 5 SCR/exhaust.',
      fr: 'Moteur OM 926 LA, bloc radiateur/intercooler, boîte G 131-9, boîte de transfert VG 1700-3W, 4 arbres et échappement SCR.',
      ar: 'محرك OM 926 LA، منظومة التبريد، علبة التروس G 131-9، الدبل VG 1700-3W، وأعمدة الإدارة الأربعة.',
    },
    glbSlotPath: '/models/zetros/powertrain.glb',
    defaultVisible: true,
    supportsCutaway: false,
  },
  {
    id: 'axles_suspension_wheels',
    name: {
      en: '6×6 Axles, Suspension, Brakes & 14.00 R20 Wheels',
      fr: 'Essieux 6×6, Suspension, Freins & Roues 14.00 R20',
      ar: 'المحاور الدافعة 6×6، النوابض، الفرامل وإطارات 14.00 R20',
    },
    description: {
      en: 'AL7 front steering axle, HD7/HL7 rear bogie, parabolic leaf springs, 410 mm drum brakes, LS 8 BK steering, and 6 planetary wheel hubs.',
      fr: 'Essieu avant AL7, tandem arrière HD7/HL7, lames paraboliques, tambours 410 mm, direction LS 8 BK et réducteurs de moyeux.',
      ar: 'المحور الأمامي AL7، المحوران الخلفيان HD7/HL7، النوابض الورقية، فرامل الأسطوانة وصرر التروس الكوكبية.',
    },
    glbSlotPath: '/models/zetros/axles_suspension_wheels.glb',
    defaultVisible: true,
    supportsCutaway: false,
  },
  {
    id: 'chassis_and_frame',
    name: {
      en: 'Ladder Frame, Fuel, 24 V Batteries, Air & Hitch',
      fr: 'Châssis Échelle, Carburant, Batteries 24 V & Attelage',
      ar: 'الشاسيه السلمي، خزان الوقود، البطاريات 24 فولت والقطر',
    },
    description: {
      en: 'S 500 MC ladder frame, 300 L fuel tank, 24 V battery box, air dryer & tanks, spare wheel hand winch, and Ringfeder crossmember hitch.',
      fr: 'Châssis échelle S 500 MC, réservoir 300 L, coffret batteries 24 V, dessiccateur d’air, treuil roue de secours et attelage arrière.',
      ar: 'شاسيه S 500 MC، خزان ديزل 300 لتر، صندوق بطاريات 24 فولت، مجفف الهواء، ونش الاحتياط وخطاف القطر.',
    },
    glbSlotPath: '/models/zetros/chassis_and_frame.glb',
    defaultVisible: true,
    supportsCutaway: false,
  },
  {
    id: 'cargo_platform',
    name: {
      en: 'Dropside Cargo Platform & CR4 Mounts',
      fr: 'Plateau à Ridelles & Fixations Souples CR4',
      ar: 'صندوق الحمولة القابل للطي ومثبتات CR4 المرنة',
    },
    description: {
      en: '6,200 × 2,450 × 500 mm dropside cargo bed with CR4 disc-spring low-torsion subframe mounting brackets.',
      fr: 'Plateau 6 200 × 2 450 × 500 mm sur fixations CR4 à rondelles-ressorts précontraintes à 34,5 mm.',
      ar: 'صندوق حمولة بأبعاد 6200×2450×500 مم مثبت عبر حوامل CR4 مانعة للالتواء.',
    },
    glbSlotPath: '/models/zetros/cargo_platform.glb',
    defaultVisible: true,
    supportsCutaway: true,
  },
  {
    id: 'lubrication_markers',
    name: {
      en: '3D Lubrication Markers (Cat. A Confirmed / Cat. B Conditional)',
      fr: 'Repères 3D de Graissage (Cat. A Confirmés / Cat. B Optionnels)',
      ar: 'مؤشرات التشحيم ثلاثية الأبعاد (فئة A مؤكدة / فئة B حسب التجهيز)',
    },
    description: {
      en: 'Color-coded spatial markers distinguishing the 10 confirmed Category A grease nipples from Category B conditional locations.',
      fr: 'Repères visuels distinguant strictement les 10 graisseurs confirmés (Cat. A) des emplacements conditionnels (Cat. B).',
      ar: 'مؤشرات لونية تفصل بصرامة بين نقاط التشحيم العشر المؤكدة (فئة A) والمواقع المشروطة (فئة B).',
    },
    glbSlotPath: '/models/zetros/lubrication_markers.glb',
    defaultVisible: true,
    supportsCutaway: false,
  },
];
