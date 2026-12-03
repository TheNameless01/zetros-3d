import type { AccuracyClass, Language, LubeCategoryCode, MaintenanceCategoryFilter } from '../types';

export interface UIStrings {
  brandTitle: string;
  modelSubtitle: string;
  assembliesTitle: string;
  assembliesCountLabel: string;
  searchPlaceholder: string;
  configTitle: string;
  emissionLabel: string;
  transmissionLabel: string;
  lubeScenarioLabel: string;
  hitchLabel: string;
  showAll: string;
  isolate: string;
  unisolate: string;
  hide: string;
  show: string;
  selectHint: string;
  inspectorTitle: string;
  closeInspector: string;
  overviewHeading: string;
  mechanicalFunctionHeading: string;
  technicalSpecsHeading: string;
  specDimensions: string;
  specWeight: string;
  specMaterial: string;
  specCapacity: string;
  specOperating: string;
  notDocumented: string;
  exactLocation: string;
  inspectionProcedure: string;
  maintenanceOp: string;
  safetyWarnings: string;
  diagramReference: string;
  sourceProvenance: string;
  relationshipsHeading: string;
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
  subsystemExplodeLabel: string;
  hoodOpen: string;
  hoodClosed: string;
  xrayLabel: string;
  cutawayLabel: string;
  relationshipModeLabel: string;
  maintenanceModeLabel: string;
  pinsLabel: string;
  academyLabel: string;
  diagnosticsLabel: string;
  audioLabel: string;
  resetCamera: string;
  resetVehicle: string;
  focusCamera: string;
  openLessonBtn: string;
  returnCompleteBtn: string;
  chapterLabel: string;
  prevLabel: string;
  nextLabel: string;
  playLabel: string;
  pauseLabel: string;
  hideHud: string;
  showHud: string;
  lubeCategoryLabels: Record<LubeCategoryCode, string>;
  accuracyLabels: Record<AccuracyClass, string>;
  maintenanceFilterLabels: Record<MaintenanceCategoryFilter, string>;
  verificationStyleLabels: Record<'confirmed' | 'conditional' | 'unknown' | 'maintenance-free' | 'manual-oiling', string>;
  academyTabs: {
    lessons: string;
    checklists: string;
    quiz: string;
  };
  lessonObjective: string;
  lessonProcedure: string;
  lessonCompleted: string;
  lessonPendingQuiz: string;
  submitAnswer: string;
  click3dPromptHint: string;
  correctFeedback: string;
  incorrectFeedback: string;
  narrationOn: string;
  sfxOn: string;
  volumeLabel: string;
  speakLesson: string;
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    brandTitle: 'ZETROS 2733A 6×6',
    modelSubtitle: 'Series 949 · BM 949.066 · 2013',
    assembliesTitle: 'Assemblies (19)',
    assembliesCountLabel: 'Modular Registry',
    searchPlaceholder: 'Search component, ID, filter...',
    configTitle: 'Vehicle Configuration',
    emissionLabel: 'Emission Standard',
    transmissionLabel: 'Transmission',
    lubeScenarioLabel: 'Grease Zerk Config',
    hitchLabel: 'Rear Ringfeder Hitch',
    showAll: 'Show All',
    isolate: 'Isolate',
    unisolate: 'Show All',
    hide: 'Hide',
    show: 'Show',
    selectHint: 'Click any 3D component, marker, or list entry to inspect',
    inspectorTitle: 'Technical Inspector',
    closeInspector: 'Close',
    overviewHeading: 'Overview',
    mechanicalFunctionHeading: 'Mechanical Function & Systems',
    technicalSpecsHeading: 'Technical Specifications',
    specDimensions: 'Dimensions',
    specWeight: 'Weight',
    specMaterial: 'Material',
    specCapacity: 'Capacity',
    specOperating: 'Operating / Service',
    notDocumented: 'Not documented',
    exactLocation: 'Physical Location',
    inspectionProcedure: 'Inspection Procedure',
    maintenanceOp: 'Maintenance Operation',
    safetyWarnings: 'Safety Precautions',
    diagramReference: 'OEM Diagram Ref',
    sourceProvenance: 'Source Reference',
    relationshipsHeading: 'System Relationships',
    linkedFilters: 'Associated Filters',
    linkedFluids: 'Fluids & Capacities',
    linkedLubrication: 'Lubrication Governance (Cat. A–E Separated)',
    lubeGovernanceNote:
      'Categories A (Confirmed Nipples), B (Conditional), C (Manual Oiling), D (Oil Bath / Unknown), and E (Maintenance-Free) are never combined.',
    noComponentSelectedTitle: 'BM 949.066 Engineering Overview',
    noComponentSelectedBody:
      'Orbit freely, toggle X-Ray or section Cutaway, scrub Global or Subsystem Explosion, enable Maintenance Markers, or step through the 10-chapter Academy timeline below.',
    lubeSummaryTitle: 'Chassis Lubrication Breakdown',
    greaseScenariosTitle: 'Driver 26–27 Zerk Scenarios',
    cameraLabel: 'View',
    explodeLabel: 'Explode',
    subsystemExplodeLabel: 'Explode Subsystem',
    hoodOpen: 'Close Hood',
    hoodClosed: 'Tilt Hood',
    xrayLabel: 'X-Ray',
    cutawayLabel: 'Cutaway',
    relationshipModeLabel: 'Links',
    maintenanceModeLabel: 'Maint. Pins',
    pinsLabel: 'Callouts',
    academyLabel: 'Academy',
    diagnosticsLabel: 'Perf',
    audioLabel: 'Audio',
    resetCamera: 'Reset Cam',
    resetVehicle: 'Reset All',
    focusCamera: 'Focus',
    openLessonBtn: 'Open Lesson',
    returnCompleteBtn: 'Full Truck',
    chapterLabel: 'Chapter',
    prevLabel: 'Prev',
    nextLabel: 'Next',
    playLabel: 'Play',
    pauseLabel: 'Pause',
    hideHud: 'Zen View',
    showHud: 'Show HUD',
    lubeCategoryLabels: {
      A: 'Cat A — Confirmed Grease Nipples (10)',
      B: 'Cat B — Configuration-Dependent (0–32)',
      C: 'Cat C — Manual Oiling (0 Nipples)',
      D: 'Cat D — Oil-Bath / Unknown (0 Nipples)',
      E: 'Cat E — Maintenance-Free (Do Not Grease)',
    },
    accuracyLabels: {
      Documented: 'Documented',
      Illustrative: 'Illustrative',
      Approximate: 'Approximate',
      Conditional: 'Conditional',
      Unverified: 'Unverified',
    },
    maintenanceFilterLabels: {
      all: 'All Points',
      lubrication: 'Lubrication',
      filters: 'Filters',
      fluids: 'Fluid Checks',
      inspection: 'Inspection',
      replacement: 'Replacement',
      serviceable: 'Serviceable',
    },
    verificationStyleLabels: {
      confirmed: 'Confirmed',
      conditional: 'Conditional',
      unknown: 'Unknown',
      'maintenance-free': 'Maint-Free',
      'manual-oiling': 'Manual Oil',
    },
    academyTabs: {
      lessons: 'Lessons (10)',
      checklists: 'Checklists',
      quiz: 'Knowledge Check',
    },
    lessonObjective: 'Learning Objective',
    lessonProcedure: 'Verified Procedure Steps',
    lessonCompleted: 'Verified Complete',
    lessonPendingQuiz: 'Complete Check to Pass',
    submitAnswer: 'Verify Answer',
    click3dPromptHint: '3D Selection Exercise: Click the target component directly on the 3D truck.',
    correctFeedback: 'Verified — Lesson completed and saved locally.',
    incorrectFeedback: 'Not quite — review the technical hint and inspect the 3D assembly.',
    narrationOn: 'Voice Narration',
    sfxOn: 'UI Click Audio',
    volumeLabel: 'Volume',
    speakLesson: 'Read Chapter Aloud',
  },
  fr: {
    brandTitle: 'ZETROS 2733A 6×6',
    modelSubtitle: 'Série 949 · BM 949.066 · 2013',
    assembliesTitle: 'Sous-ensembles (19)',
    assembliesCountLabel: 'Registre Modulaire',
    searchPlaceholder: 'Filtrer composant, ID, filtre...',
    configTitle: 'Configuration Véhicule',
    emissionLabel: 'Norme Émissions',
    transmissionLabel: 'Boîte de Vitesses',
    lubeScenarioLabel: 'Config Graisseurs',
    hitchLabel: 'Attelage Ringfeder Arrière',
    showAll: 'Tout Afficher',
    isolate: 'Isoler',
    unisolate: 'Tout Afficher',
    hide: 'Masquer',
    show: 'Afficher',
    selectHint: 'Cliquez sur un composant 3D, un repère ou la liste',
    inspectorTitle: 'Inspecteur Technique',
    closeInspector: 'Fermer',
    overviewHeading: 'Présentation',
    mechanicalFunctionHeading: 'Fonction Mécanique & Systèmes',
    technicalSpecsHeading: 'Spécifications Techniques',
    specDimensions: 'Dimensions',
    specWeight: 'Masse',
    specMaterial: 'Matériau',
    specCapacity: 'Contenance',
    specOperating: 'Service / Limites',
    notDocumented: 'Non documenté',
    exactLocation: 'Emplacement Physique',
    inspectionProcedure: 'Procédure de Contrôle',
    maintenanceOp: 'Opération de Maintenance',
    safetyWarnings: 'Consignes de Sécurité',
    diagramReference: 'Réf. Schéma OEM',
    sourceProvenance: 'Source Documentaire',
    relationshipsHeading: 'Relations Mécaniques',
    linkedFilters: 'Filtres Associés',
    linkedFluids: 'Fluides & Contenances',
    linkedLubrication: 'Gouvernance Graissage (Cat. A–E Séparées)',
    lubeGovernanceNote:
      'Les catégories A (Confirmés), B (Conditionnels), C (Huilage manuel), D (Bain d’huile/Inconnu) et E (Sans entretien) ne sont jamais cumulées.',
    noComponentSelectedTitle: 'Vue Technique — BM 949.066',
    noComponentSelectedBody:
      'Naviguez en 3D, basculez Rayons X ou Coupe mécanique, réglez l’éclaté global ou par sous-ensemble, ou suivez les 10 chapitres de l’Académie ci-dessous.',
    lubeSummaryTitle: 'Inventaire Graissage Châssis',
    greaseScenariosTitle: 'Scénarios 26–27 Graisseurs',
    cameraLabel: 'Vue',
    explodeLabel: 'Éclaté',
    subsystemExplodeLabel: 'Éclater Sous-ensemble',
    hoodOpen: 'Fermer Capot',
    hoodClosed: 'Ouvrir Capot',
    xrayLabel: 'Rayons X',
    cutawayLabel: 'Coupe',
    relationshipModeLabel: 'Liens',
    maintenanceModeLabel: 'Repères',
    pinsLabel: 'Étiquettes',
    academyLabel: 'Académie',
    diagnosticsLabel: 'Perf',
    audioLabel: 'Audio',
    resetCamera: 'Réinit. Cam',
    resetVehicle: 'Réinit. Tout',
    focusCamera: 'Centrer',
    openLessonBtn: 'Leçon Liée',
    returnCompleteBtn: 'Camion Complet',
    chapterLabel: 'Chapitre',
    prevLabel: 'Préc.',
    nextLabel: 'Suiv.',
    playLabel: 'Lire',
    pauseLabel: 'Pause',
    hideHud: 'Vue Libre',
    showHud: 'Afficher UI',
    lubeCategoryLabels: {
      A: 'Cat A — Graisseurs Confirmés (10)',
      B: 'Cat B — Selon Configuration (0–32)',
      C: 'Cat C — Huilage Manuel (0 graisseur)',
      D: 'Cat D — Bain d’Huile / Inconnu (0)',
      E: 'Cat E — Sans Entretien (Ne pas graisser)',
    },
    accuracyLabels: {
      Documented: 'Documenté',
      Illustrative: 'Illustratif',
      Approximate: 'Approximatif',
      Conditional: 'Conditionnel',
      Unverified: 'Non vérifié',
    },
    maintenanceFilterLabels: {
      all: 'Tous Points',
      lubrication: 'Graissage',
      filters: 'Filtres',
      fluids: 'Niveaux Fluides',
      inspection: 'Contrôle',
      replacement: 'Remplacement',
      serviceable: 'Graissables',
    },
    verificationStyleLabels: {
      confirmed: 'Confirmé',
      conditional: 'Conditionnel',
      unknown: 'Inconnu',
      'maintenance-free': 'Sans Entretien',
      'manual-oiling': 'Huilage Manuel',
    },
    academyTabs: {
      lessons: 'Leçons (10)',
      checklists: 'Contrôles',
      quiz: 'Validation',
    },
    lessonObjective: 'Objectif Pédagogique',
    lessonProcedure: 'Étapes de Procédure',
    lessonCompleted: 'Chapitre Validé',
    lessonPendingQuiz: 'Valider le Test',
    submitAnswer: 'Valider Réponse',
    click3dPromptHint: 'Exercice 3D : Cliquez directement sur le composant cible sur le camion.',
    correctFeedback: 'Validé — Leçon enregistrée localement.',
    incorrectFeedback: 'Incorrect — relisez la fiche technique et examinez le modèle 3D.',
    narrationOn: 'Narration Vocale',
    sfxOn: 'Effets Sonores',
    volumeLabel: 'Volume',
    speakLesson: 'Lire le Chapitre',
  },
  ar: {
    brandTitle: 'زيتروس 2733A 6×6',
    modelSubtitle: 'السلسلة 949 · BM 949.066 · 2013',
    assembliesTitle: 'المجموعات (19)',
    assembliesCountLabel: 'السجل المركزي',
    searchPlaceholder: 'ابحث عن مكون أو رمز أو فلتر...',
    configTitle: 'تجهيز المركبة',
    emissionLabel: 'معيار الانبعاثات',
    transmissionLabel: 'ناقل الحركة',
    lubeScenarioLabel: 'سيناريو المشاحم',
    hitchLabel: 'خطاف القطر الخلفي Ringfeder',
    showAll: 'إظهار الكل',
    isolate: 'عزل',
    unisolate: 'إظهار الكل',
    hide: 'إخفاء',
    show: 'إظهار',
    selectHint: 'انقر على أي جزء أو مؤشر في الشاحنة أو القائمة للفحص',
    inspectorTitle: 'المفتش الفني',
    closeInspector: 'إغلاق',
    overviewHeading: 'نظرة عامة',
    mechanicalFunctionHeading: 'الوظيفة الميكانيكية والأنظمة',
    technicalSpecsHeading: 'المواصفات الفنية',
    specDimensions: 'الأبعاد',
    specWeight: 'الوزن',
    specMaterial: 'المادة',
    specCapacity: 'السعة',
    specOperating: 'التشغيل والخدمة',
    notDocumented: 'غير موثق',
    exactLocation: 'الموقع الفعلي',
    inspectionProcedure: 'إجراء الفحص',
    maintenanceOp: 'عملية الصيانة',
    safetyWarnings: 'إحتياطات السلامة',
    diagramReference: 'مرجع المخطط الأصلي',
    sourceProvenance: 'المصدر الموثق',
    relationshipsHeading: 'العلاقات الميكانيكية',
    linkedFilters: 'الفلاتر المرتبطة',
    linkedFluids: 'السوائل والسعات',
    linkedLubrication: 'تصنيف نقاط التشحيم (الفئات A–E منفصلة)',
    lubeGovernanceNote:
      'يتم فصل الفئات A (مؤكدة)، B (حسب التجهيز)، C (تزييت يدوي)، D (حمام زيت/غير مؤكد)، و E (عديم الصيانة) دون دمج أبداً.',
    noComponentSelectedTitle: 'نظرة هندسية — BM 949.066',
    noComponentSelectedBody:
      'استعرض المجسم، فعّل الأشعة السينية أو المقطع العرضي، جرب التفكيك الكلي أو الفرعي، أو تابع الدروس العشرة في الشريط السفلي.',
    lubeSummaryTitle: 'توزيع نقاط التشحيم بالشاسيه',
    greaseScenariosTitle: 'سيناريوهات 26–27 نقطة تشحيم',
    cameraLabel: 'الكاميرا',
    explodeLabel: 'تفكيك',
    subsystemExplodeLabel: 'تفكيك المجموعة',
    hoodOpen: 'إغلاق الغطاء',
    hoodClosed: 'فتح الغطاء',
    xrayLabel: 'أشعة X',
    cutawayLabel: 'مقطع عرضي',
    relationshipModeLabel: 'الروابط',
    maintenanceModeLabel: 'مؤشرات الصيانة',
    pinsLabel: 'التسميات',
    academyLabel: 'الأكاديمية',
    diagnosticsLabel: 'الأداء',
    audioLabel: 'الصوت',
    resetCamera: 'ضبط الكاميرا',
    resetVehicle: 'إعادة الكل',
    focusCamera: 'تركيز',
    openLessonBtn: 'فتح الدرس',
    returnCompleteBtn: 'الشاحنة كاملة',
    chapterLabel: 'الفصل',
    prevLabel: 'السابق',
    nextLabel: 'التالي',
    playLabel: 'تشغيل',
    pauseLabel: 'إيقاف',
    hideHud: 'إخفاء الواجهة',
    showHud: 'إظهار الواجهة',
    lubeCategoryLabels: {
      A: 'فئة A — مشاحم مؤكدة (10)',
      B: 'فئة B — حسب التجهيز (0–32)',
      C: 'فئة C — تزييت يدوي (0 مشحمة)',
      D: 'فئة D — حمام زيت / غير مؤكد (0)',
      E: 'فئة E — عديم الصيانة (لا يُشحّم)',
    },
    accuracyLabels: {
      Documented: 'موثّق',
      Illustrative: 'توضيحي',
      Approximate: 'تقريبي',
      Conditional: 'مشروط',
      Unverified: 'غير مؤكد',
    },
    maintenanceFilterLabels: {
      all: 'جميع النقاط',
      lubrication: 'التشحيم',
      filters: 'الفلاتر',
      fluids: 'فحص السوائل',
      inspection: 'الفحص',
      replacement: 'الاستبدال',
      serviceable: 'قابل للتشحيم',
    },
    verificationStyleLabels: {
      confirmed: 'مؤكد',
      conditional: 'مشروط',
      unknown: 'غير مؤكد',
      'maintenance-free': 'دون تشحيم',
      'manual-oiling': 'تزييت يدوي',
    },
    academyTabs: {
      lessons: 'الدروس (10)',
      checklists: 'قوائم الفحص',
      quiz: 'اختبار التحقق',
    },
    lessonObjective: 'الهدف التعليمي',
    lessonProcedure: 'خطوات الإجراء الموثق',
    lessonCompleted: 'مكتمل ومُتحقق منه',
    lessonPendingQuiz: 'أكمل الاختبار للاجتياز',
    submitAnswer: 'تحقق من الإجابة',
    click3dPromptHint: 'تدريب تفاعلي: انقر مباشرة على المكون المطلوب في المجسم ثلاثي الأبعاد.',
    correctFeedback: 'إجابة صحيحة — تم توثيق إتمام الدرس محلياً.',
    incorrectFeedback: 'غير صحيح — راجع الملاحظة الفنية وافحص المجسم.',
    narrationOn: 'السرد الصوتي',
    sfxOn: 'أصوات النقرات',
    volumeLabel: 'مستوى الصوت',
    speakLesson: 'قراءة الفصل صوتياً',
  },
};
