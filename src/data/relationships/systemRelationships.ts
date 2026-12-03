import type { RelationshipEdge } from '../types';

export const SYSTEM_RELATIONSHIPS: RelationshipEdge[] = [
  {
    id: 'REL-ENG-COOL',
    fromComponentId: 'ZET-02-OM926LA',
    toComponentId: 'ZET-05-COOLING',
    relationType: 'fluid-circuit',
    label: {
      en: 'Coolant circulation & charge-air intercooling',
      fr: 'Circulation liquide de refroidissement & air suralimenté',
      ar: 'دورة سائل التبريد وتبريد الهواء المضغوط',
    },
    sourceRef: 'SRC-01 p. 19; SRC-02 p. 87',
  },
  {
    id: 'REL-ENG-FUEL',
    fromComponentId: 'ZET-02-OM926LA',
    toComponentId: 'ZET-03-FUEL-TANK',
    relationType: 'fluid-circuit',
    label: {
      en: 'Diesel supply (300 L -> WK 1080/7x -> PU 1046/1x -> PLD pumps)',
      fr: 'Alimentation gazole (300 L -> WK 1080/7x -> PU 1046/1x -> PLD)',
      ar: 'دورة الديزل (٣٠٠ لتر -> فاصل المياه -> الفلتر الدقيق -> PLD)',
    },
    sourceRef: 'SRC-01 p. 19; SRC-05',
  },
  {
    id: 'REL-ENG-EXH',
    fromComponentId: 'ZET-02-OM926LA',
    toComponentId: 'ZET-07-EXHAUST-SCR',
    relationType: 'fluid-circuit',
    label: {
      en: 'Turbo exhaust manifold -> downpipe -> muffler / Euro 5 SCR',
      fr: 'Collecteur turbo -> échappement -> silencieux / SCR Euro 5',
      ar: 'مشعب العادم والتوربو إلى الكاتم ونظام SCR يورو ٥',
    },
    sourceRef: 'SRC-01 p. 21',
  },
  {
    id: 'REL-ENG-TRANS',
    fromComponentId: 'ZET-02-OM926LA',
    toComponentId: 'ZET-08-G131-CLUTCH',
    relationType: 'mechanical-drive',
    label: {
      en: 'Flywheel torque (1,300 Nm) -> 395 mm clutch -> Gearbox input',
      fr: 'Couple moteur (1 300 Nm) -> embrayage 395 mm -> boîte',
      ar: 'نقل عزم المحرك (١٣٠٠ نيوتن.متر) عبر القابض إلى ناقل الحركة',
    },
    sourceRef: 'SRC-01 p. 22',
  },
  {
    id: 'REL-TRANS-TC',
    fromComponentId: 'ZET-08-G131-CLUTCH',
    toComponentId: 'ZET-09-VG1700',
    relationType: 'mechanical-drive',
    label: {
      en: 'Propshaft 1 -> VG 1700-3W 3-shaft transfer case input',
      fr: 'Arbre intermédiaire 1 -> entrée boîte transfert VG 1700-3W',
      ar: 'عمود الإدارة ١ إلى مدخل علبة التحويل VG 1700-3W',
    },
    sourceRef: 'SRC-01 p. 18, 23',
  },
  {
    id: 'REL-TC-DRV',
    fromComponentId: 'ZET-09-VG1700',
    toComponentId: 'ZET-PS-DRIVELINE',
    relationType: 'mechanical-drive',
    label: {
      en: 'Permanent 6×6 torque split to Front Shaft 2 & Rear Shaft 3',
      fr: 'Répartition permanente 6×6 vers arbre avant 2 & arrière 3',
      ar: 'توزيع العزم الدائم إلى العمود الأمامي ٢ والخلفي ٣',
    },
    sourceRef: 'W00.50-1000-00 (SRC-01 p. 18)',
  },
  {
    id: 'REL-DRV-FA',
    fromComponentId: 'ZET-PS-DRIVELINE',
    toComponentId: 'ZET-10-AXLE-AL7',
    relationType: 'mechanical-drive',
    label: {
      en: 'Propshaft 2 -> AL7 front differential pinion flange',
      fr: 'Arbre 2 -> bride pignon pont avant AL7',
      ar: 'العمود ٢ إلى دفرنس المحور الأمامي AL7',
    },
    sourceRef: 'SRC-01 p. 18, 26',
  },
  {
    id: 'REL-DRV-HD7',
    fromComponentId: 'ZET-PS-DRIVELINE',
    toComponentId: 'ZET-10-AXLE-HD7',
    relationType: 'mechanical-drive',
    label: {
      en: 'Propshaft 3 -> HD7 through-drive axle input',
      fr: 'Arbre 3 -> entrée pont HD7 à passage direct',
      ar: 'العمود ٣ إلى مدخل المحور الخلفي الأول HD7',
    },
    sourceRef: 'SRC-01 p. 18, 27',
  },
  {
    id: 'REL-HD7-HL7',
    fromComponentId: 'ZET-10-AXLE-HD7',
    toComponentId: 'ZET-10-AXLE-HL7',
    relationType: 'mechanical-drive',
    label: {
      en: 'HD7 through-drive -> Propshaft 4 (6×6) -> HL7 rear axle',
      fr: 'Passage direct HD7 -> arbre inter-ponts 4 -> pont arrière HL7',
      ar: 'التمرير المباشر HD7 عبر العمود ٤ إلى المحور الخلفي الثاني HL7',
    },
    sourceRef: 'SRC-01 p. 18, 27',
  },
  {
    id: 'REL-STR-FA',
    fromComponentId: 'ZET-14-STEERING',
    toComponentId: 'ZET-10-AXLE-AL7',
    relationType: 'steering',
    label: {
      en: 'Pitman arm & drag link -> AL7 left knuckle & tie rod',
      fr: 'Bielle pendante & barre commande -> pivot gauche AL7 & barre accouplement',
      ar: 'ذراع التوجيه LS 8 BK إلى مفصل الدوران الأمامي AL7',
    },
    sourceRef: 'W46.00-1004-00 (SRC-01 p. 29)',
  },
  {
    id: 'REL-BRK-WHL',
    fromComponentId: 'ZET-15-BRAKES-AIR',
    toComponentId: 'ZET-19-WHEELS',
    relationType: 'pneumatic',
    label: {
      en: '10–12.5 bar air chambers -> S-cams -> 410 mm drums inside wheel hubs',
      fr: 'Vases d’air -> cames en S -> tambours 410 mm dans les roues',
      ar: 'أسطوانات الهواء -> أعمدة الكامة S -> طبول الفرامل بالعجلات الست',
    },
    sourceRef: 'SRC-01 p. 26-27; SRC-02 p. 108',
  },
  {
    id: 'REL-CHS-CRG',
    fromComponentId: 'ZET-19-CHASSIS',
    toComponentId: 'ZET-20-CARGO-MOUNT',
    relationType: 'structural',
    label: {
      en: 'S 500 MC rails -> CR4 disc-spring low-torsion mounts -> Cargo bed',
      fr: 'Longerons S 500 MC -> consoles souples CR4 -> plateau cargo',
      ar: 'شاسيه S 500 MC -> مثبتات CR4 المرنة -> صندوق الحمولة',
    },
    sourceRef: 'SRC-02 §7.19 pp. 293-302',
  },
  {
    id: 'REL-CAB-INT',
    fromComponentId: 'ZET-18-CAB-EXT',
    toComponentId: 'ZET-18-CAB-INT',
    relationType: 'structural',
    label: {
      en: 'Fixed 3-pt steel shell enclosing cockpit, INS/FIS & HVAC',
      fr: 'Coque acier 3 points abritant poste INS/FIS & climatisation',
      ar: 'هيكل المقصورة الثابت يضم لوحة القيادة والمقاعد والتكييف',
    },
    sourceRef: 'SRC-01 p. 10-12',
  },
  {
    id: 'REL-ELEC-CAB',
    fromComponentId: 'ZET-17-BATT-ALT',
    toComponentId: 'ZET-18-CAB-INT',
    relationType: 'electrical',
    label: {
      en: '24 V supply & main switch -> INS/FIS instrument cluster & starter',
      fr: 'Alimentation 24 V & coupe-batterie -> combiné INS/FIS & démarreur',
      ar: 'تغذية ٢٤ فولت إلى لوحة العدادات INS/FIS وبادئ التشغيل',
    },
    sourceRef: 'W54.10-1073-00 (SRC-01 p. 29)',
  },
  {
    id: 'REL-SUSP-AXLES',
    fromComponentId: 'ZET-13-SUSPENSION',
    toComponentId: 'ZET-10-AXLE-HD7',
    relationType: 'structural',
    label: {
      en: 'Independent parabolic leaf springs & dampers (0 walking-beam trunnion)',
      fr: 'Lames paraboliques indépendantes & amortisseurs (0 balancier)',
      ar: 'نوابض ورقية مستقلة وممتصات صدمات لكل محور دون عمود توازن',
    },
    sourceRef: 'W32.00-1003/1004-00 (SRC-01 p. 25)',
  },
];

export function getRelatedEdgesForComponent(componentId: string): RelationshipEdge[] {
  return SYSTEM_RELATIONSHIPS.filter(
    (e) => e.fromComponentId === componentId || e.toComponentId === componentId
  );
}

export function getRelatedComponentIds(componentId: string): string[] {
  const related = new Set<string>();
  for (const edge of SYSTEM_RELATIONSHIPS) {
    if (edge.fromComponentId === componentId) {
      related.add(edge.toComponentId);
    } else if (edge.toComponentId === componentId) {
      related.add(edge.fromComponentId);
    }
  }
  return Array.from(related);
}
