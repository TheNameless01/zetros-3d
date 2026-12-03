import type { Language, LubeCategoryCode } from '../types';

export interface UIStrings {
  brandTitle: string;
  modelSubtitle: string;
  phaseBadge: string;
  assembliesTitle: string;
  searchPlaceholder: string;
  showAll: string;
  isolate: string;
  unisolate: string;
  hide: string;
  show: string;
  selectHint: string;
  inspectorTitle: string;
  closeInspector: string;
  blockoutNoticeTitle: string;
  blockoutNoticeBody: string;
  exactLocation: string;
  technicalSpecs: string;
  inspectionProcedure: string;
  maintenanceOp: string;
  safetyWarnings: string;
  diagramReference: string;
  sourceProvenance: string;
  linkedFilters: string;
  linkedFluids: string;
  linkedLubrication: string;
  lubeGovernanceNote: string;
  noComponentSelectedTitle: string;
  noComponentSelectedBody: string;
  lubeSummaryTitle: string;
  greaseScenariosTitle: string;
  cameraLabel: string;
  explodeLabel: string;
  hoodOpen: string;
  hoodClosed: string;
  cutawayOn: string;
  cutawayOff: string;
  resetCamera: string;
  resetVehicle: string;
  tourStart: string;
  tourStop: string;
  tourPrev: string;
  tourNext: string;
  tourPause: string;
  tourResume: string;
  tourStepPrefix: string;
  hideHud: string;
  showHud: string;
  academyPlaceholderNote: string;
  lubeCategoryLabels: Record<LubeCategoryCode, string>;
  confidenceLabels: Record<'VERIFIED' | 'VARIANT-DEPENDENT' | 'UNCONFIRMED', string>;
  assetPipelineTitle: string;
  assetPipelineSummary: string;
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    brandTitle: 'ZETROS 2733A 6×6',
    modelSubtitle: 'Series 949 · BM 949.066 · 2013',
    phaseBadge: '3D Teardown & Maintenance Reference',
    assembliesTitle: 'Assemblies & Systems',
    searchPlaceholder: 'Filter assembly, ID, or code...',
    showAll: 'Show all',
    isolate: 'Isolate',
    unisolate: 'Show all',
    hide: 'Hide',
    show: 'Show',
    selectHint: 'Click any component on the truck or list to inspect',
    inspectorTitle: 'Technical Inspector',
    closeInspector: 'Close',
    blockoutNoticeTitle: 'Verified-Proportion 3D Blockout',
    blockoutNoticeBody:
      'Procedural 1:1 metric geometry built from Mercedes-Benz Series 949 dimensional specs. Technical data below is strictly sourced from verified research files.',
    exactLocation: 'Physical Location',
    technicalSpecs: 'Technical Specifications',
    inspectionProcedure: 'Inspection Procedure',
    maintenanceOp: 'Maintenance Operation',
    safetyWarnings: 'Safety Precautions',
    diagramReference: 'OEM Diagram Ref',
    sourceProvenance: 'Source Provenance',
    linkedFilters: 'Associated Filters',
    linkedFluids: 'Fluids & Capacities',
    linkedLubrication: 'Lubrication Governance (Cat. A–E Separated)',
    lubeGovernanceNote:
      'Categories A (Confirmed Nipples), B (Conditional), C (Manual Oiling), D (Oil Bath/Unknown), and E (Maintenance-Free) are strictly separated.',
    noComponentSelectedTitle: 'Vehicle Overview — BM 949.066',
    noComponentSelectedBody:
      'Use OrbitControls to inspect the 6×6 chassis, toggle the forward-tilting hood or X-ray cutaway, adjust exploded view separation, or launch the guided walkaround tour.',
    lubeSummaryTitle: 'Chassis Lubrication Breakdown',
    greaseScenariosTitle: 'Driver 26–27 Nipple Scenarios (Phase 1.8)',
    cameraLabel: 'Camera',
    explodeLabel: 'Explode',
    hoodOpen: 'Close Hood',
    hoodClosed: 'Tilt Hood',
    cutawayOn: 'Solid Body',
    cutawayOff: 'X-Ray Shell',
    resetCamera: 'Reset Cam',
    resetVehicle: 'Reset Truck',
    tourStart: 'Guided Tour',
    tourStop: 'Exit Tour',
    tourPrev: 'Prev',
    tourNext: 'Next',
    tourPause: 'Pause',
    tourResume: 'Resume',
    tourStepPrefix: 'Stop',
    hideHud: 'Hide UI',
    showHud: 'Show UI',
    academyPlaceholderNote: 'Maintenance Academy lessons & interactive assessments are reserved for Phase 3.',
    lubeCategoryLabels: {
      A: 'Cat A — Confirmed Grease Nipples',
      B: 'Cat B — Configuration-Dependent',
      C: 'Cat C — Manual Oiling (0 Nipples)',
      D: 'Cat D — Oil-Bath / No Nipple',
      E: 'Cat E — Maintenance-Free (Do Not Grease)',
    },
    confidenceLabels: {
      VERIFIED: 'VERIFIED',
      'VARIANT-DEPENDENT': 'VARIANT-DEPENDENT',
      UNCONFIRMED: 'UNCONFIRMED',
    },
    assetPipelineTitle: '3D Asset Slot Pipeline',
    assetPipelineSummary: 'Procedural blockout active · Ready for .glb/.gltf drop-in',
  },
  fr: {
    brandTitle: 'ZETROS 2733A 6×6',
    modelSubtitle: 'Série 949 · BM 949.066 · 2013',
    phaseBadge: 'Simulateur Technique & Démontage 3D',
    assembliesTitle: 'Sous-ensembles & Systèmes',
    searchPlaceholder: 'Filtrer composant, ID ou code...',
    showAll: 'Tout afficher',
    isolate: 'Isoler',
    unisolate: 'Tout afficher',
    hide: 'Masquer',
    show: 'Afficher',
    selectHint: 'Cliquez sur un composant du camion ou de la liste',
    inspectorTitle: 'Fiche Technique',
    closeInspector: 'Fermer',
    blockoutNoticeTitle: 'Maquette 3D à Proportions Vérifiées',
    blockoutNoticeBody:
      'Géométrie procédurale à l’échelle 1:1 basée sur les cotes Mercedes-Benz Série 949. Les données techniques proviennent exclusivement des dossiers de recherche validés.',
    exactLocation: 'Emplacement Physique Exact',
    technicalSpecs: 'Spécifications Techniques',
    inspectionProcedure: 'Procédure de Contrôle',
    maintenanceOp: 'Opération de Maintenance',
    safetyWarnings: 'Consignes de Sécurité',
    diagramReference: 'Réf. Schéma OEM',
    sourceProvenance: 'Sources Documentaires',
    linkedFilters: 'Filtres Associés',
    linkedFluids: 'Fluides & Contenances',
    linkedLubrication: 'Points de Graissage (Cat. A–E Séparées)',
    lubeGovernanceNote:
      'Les catégories A (Graisseurs confirmés), B (Conditionnels), C (Huilage manuel), D (Bain d’huile/sans graisseur) et E (Sans entretien) ne sont jamais additionnées.',
    noComponentSelectedTitle: 'Vue d’Ensemble — BM 949.066',
    noComponentSelectedBody:
      'Naviguez librement autour du châssis 6×6, basculez le capot avant ou la vue transparente (rayons X), séparez les ensembles en vue éclatée ou lancez la visite guidée.',
    lubeSummaryTitle: 'Inventaire Graissage Châssis',
    greaseScenariosTitle: 'Scénarios 26–27 Graisseurs (Phase 1.8)',
    cameraLabel: 'Caméra',
    explodeLabel: 'Éclaté',
    hoodOpen: 'Fermer Capot',
    hoodClosed: 'Ouvrir Capot',
    cutawayOn: 'Carrosserie Pleine',
    cutawayOff: 'Vue Rayons X',
    resetCamera: 'Réinit. Cam',
    resetVehicle: 'Réinit. Camion',
    tourStart: 'Visite Guidée',
    tourStop: 'Quitter Visite',
    tourPrev: 'Préc.',
    tourNext: 'Suiv.',
    tourPause: 'Pause',
    tourResume: 'Reprendre',
    tourStepPrefix: 'Étape',
    hideHud: 'Masquer UI',
    showHud: 'Afficher UI',
    academyPlaceholderNote: 'Les leçons et évaluations interactives de l’Académie sont réservées à la Phase 3.',
    lubeCategoryLabels: {
      A: 'Cat A — Graisseurs Confirmés',
      B: 'Cat B — Selon Configuration',
      C: 'Cat C — Huilage Manuel (0 graisseur)',
      D: 'Cat D — Bain d’Huile / Sans Graisseur',
      E: 'Cat E — Sans Entretien (Ne pas graisser)',
    },
    confidenceLabels: {
      VERIFIED: 'VÉRIFIÉ',
      'VARIANT-DEPENDENT': 'SELON VARIANTE',
      UNCONFIRMED: 'NON CONFIRMÉ',
    },
    assetPipelineTitle: 'Pipeline Modèles 3D',
    assetPipelineSummary: 'Maquette procédurale active · Prêt pour import .glb/.gltf',
  },
  ar: {
    brandTitle: 'زيتروس 2733A 6×6',
    modelSubtitle: 'السلسلة 949 · BM 949.066 · 2013',
    phaseBadge: 'محاكي الفك والتشريح الفني ثلاثي الأبعاد',
    assembliesTitle: 'المجموعات والأنظمة',
    searchPlaceholder: 'ابحث عن مكون أو رمز...',
    showAll: 'إظهار الكل',
    isolate: 'عزل',
    unisolate: 'إظهار الكل',
    hide: 'إخفاء',
    show: 'إظهار',
    selectHint: 'انقر على أي مكون في الشاحنة أو القائمة للفحص',
    inspectorTitle: 'المفتش الفني',
    closeInspector: 'إغلاق',
    blockoutNoticeTitle: 'نموذج هندسي أولي بأبعاد موثقة',
    blockoutNoticeBody:
      'مجسم إجرائي بمقياس 1:1 مبني على أبعاد مرسيدس بنز السلسلة 949. جميع المواصفات التقنية مأخوذة حصرياً من ملفات البحث الموثقة.',
    exactLocation: 'الموقع الفعلي الدقيق',
    technicalSpecs: 'المواصفات الفنية',
    inspectionProcedure: 'إجراء الفحص',
    maintenanceOp: 'عملية الصيانة',
    safetyWarnings: 'إحتياطات السلامة',
    diagramReference: 'مرجع المخطط الأصلي',
    sourceProvenance: 'المصادر الموثقة',
    linkedFilters: 'الفلاتر المرتبطة',
    linkedFluids: 'السوائل والكميات',
    linkedLubrication: 'تصنيف نقاط التشحيم (الفئات A–E منفصلة)',
    lubeGovernanceNote:
      'يتم فصل الفئات A (مشاحم مؤكدة)، B (حسب التجهيز)، C (تزييت يدوي)، D (حمام زيت/بدون مشحمة)، و E (عديم الصيانة) بشكل صارم دون دمج.',
    noComponentSelectedTitle: 'نظرة عامة على الشاحنة — BM 949.066',
    noComponentSelectedBody:
      'استخدم الفأرة للتجول حول الشاحنة، افتح غطاء المحرك الأمامي أو فعّل العرض الشفاف، جرب التفكيك المتباعد للأجزاء، أو ابدأ الجولة الإرشادية.',
    lubeSummaryTitle: 'توزيع نقاط التشحيم بالشاسيه',
    greaseScenariosTitle: 'سيناريوهات 26–27 نقطة تشحيم (المرحلة 1.8)',
    cameraLabel: 'الكاميرا',
    explodeLabel: 'تفكيك',
    hoodOpen: 'إغلاق الغطاء',
    hoodClosed: 'فتح الغطاء',
    cutawayOn: 'هيكل صلب',
    cutawayOff: 'عرض شفاف',
    resetCamera: 'ضبط الكاميرا',
    resetVehicle: 'إعادة ضبط',
    tourStart: 'جولة إرشادية',
    tourStop: 'إنهاء الجولة',
    tourPrev: 'السابق',
    tourNext: 'التالي',
    tourPause: 'إيقاف مؤقت',
    tourResume: 'استئناف',
    tourStepPrefix: 'محطة',
    hideHud: 'إخفاء الواجهة',
    showHud: 'إظهار الواجهة',
    academyPlaceholderNote: 'دروس واختبارات أكاديمية الصيانة مخصصة للمرحلة الثالثة القادمة.',
    lubeCategoryLabels: {
      A: 'فئة A — مشاحم مؤكدة فعلياً',
      B: 'فئة B — مشاحم حسب التجهيز',
      C: 'فئة C — تزييت يدوي (0 مشحمة)',
      D: 'فئة D — حمام زيت / بدون مشحمة',
      E: 'فئة E — عديم الصيانة (لا يُشحّم)',
    },
    confidenceLabels: {
      VERIFIED: 'موثّق',
      'VARIANT-DEPENDENT': 'حسب الطراز',
      UNCONFIRMED: 'غير مؤكد',
    },
    assetPipelineTitle: 'مسار نماذج GLB ثلاثية الأبعاد',
    assetPipelineSummary: 'النموذج الهندسي الأولي نشط · جاهز لاستبدال ملفات .glb',
  },
};
