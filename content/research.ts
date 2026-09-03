import {
  ResearchInterestDetail,
  MatrixRow,
  ResearchExploration,
  MethodologyStage,
} from '@/types/academic';

export const researchInterestsList: ResearchInterestDetail[] = [
  {
    id: 'deep-learning',
    number: '01',
    title: 'Deep Learning',
    category: 'UNIVERSITY-DOCUMENTED RESEARCH INTEREST',
    domainContext:
      'Deep learning is a specialized branch of machine learning concerned with computational models capable of learning hierarchical representations from multi-dimensional data. Within academic computer science, it formalizes gradient propagation across deep neural topologies, convolutional feature maps for sensory tensors, and geometric latent representations.',
    conceptualVocabulary: [
      'Hierarchical Representation',
      'Neural Architectures',
      'Feature Learning',
      'Gradient Optimization',
      'Latent Space Geometry',
    ],
    adjacentRelationships:
      'Constitutes a specialized subset of Machine Learning that replaces hand-engineered features with automated multi-layer representation extraction.',
    observatoryDomainId: 'deep-learning',
    status: 'VERIFIED RESEARCH INTEREST',
    disclaimer: 'Domain context is general academic material · Not a personal methodological claim',
  },
  {
    id: 'machine-learning',
    number: '02',
    title: 'Machine Learning',
    category: 'UNIVERSITY-DOCUMENTED RESEARCH INTEREST',
    domainContext:
      'Machine learning encompasses the mathematical and algorithmic foundations of statistical learning, predictive modeling, and automated pattern classification. Focus areas include inductive learning theory, regularization manifolds, dimensional reduction, cross-validation metrics, and non-parametric estimation over noisy sensory distributions.',
    conceptualVocabulary: [
      'Statistical Inference',
      'Inductive Bias',
      'Regularization Manifolds',
      'Dimensional Reduction',
      'Empirical Risk Minimization',
    ],
    adjacentRelationships:
      'Forms the computational learning engine of Artificial Intelligence, providing statistical mechanisms that generalize from empirical observations.',
    observatoryDomainId: 'machine-learning',
    status: 'VERIFIED RESEARCH INTEREST',
    disclaimer: 'Domain context is general academic material · Not a personal methodological claim',
  },
  {
    id: 'artificial-intelligence',
    number: '03',
    title: 'Artificial Intelligence',
    category: 'UNIVERSITY-DOCUMENTED RESEARCH INTEREST',
    domainContext:
      'Artificial intelligence represents the broader discipline enabling synthetic perception, automated reasoning, knowledge representation, and autonomous decision making. It encompasses heuristic graph search, spatial agent coordination, probabilistic reasoning under uncertainty, and edge-deployable intelligence architectures for physical infrastructure.',
    conceptualVocabulary: [
      'Heuristic Search',
      'Knowledge Representation',
      'Autonomous Perception',
      'State-Space Exploration',
      'Agent Coordination',
    ],
    adjacentRelationships:
      'Serves as the overarching computational paradigm encompassing symbolic reasoning, heuristic search, and learned statistical models.',
    observatoryDomainId: 'artificial-intelligence',
    status: 'VERIFIED RESEARCH INTEREST',
    disclaimer: 'Domain context is general academic material · Not a personal methodological claim',
  },
  {
    id: 'data-structures-algorithms',
    number: '04',
    title: 'Data Structures & Algorithms',
    category: 'UNIVERSITY-DOCUMENTED RESEARCH INTEREST',
    domainContext:
      'Data structures and algorithms form the foundational computational science of abstract data modeling, asymptotic complexity bounds, memory layout optimization, and algorithmic efficiency. Includes graph theoretic formulations, tree-based indexing, spatial partitioning, dynamic programming, and amortized resource management.',
    conceptualVocabulary: [
      'Asymptotic Complexity',
      'Spatial Indexing',
      'Graph Traversals',
      'Memory Optimization',
      'Amortized Analysis',
    ],
    adjacentRelationships:
      'Acts as the foundational computational substrate underlying all intelligent systems, guaranteeing mathematical tractability and memory efficiency.',
    observatoryDomainId: 'data-structures-algorithms',
    status: 'VERIFIED RESEARCH INTEREST',
    disclaimer: 'Domain context is general academic material · Not a personal methodological claim',
  },
];

export const conceptualDisciplinaryMap = {
  title: 'Conceptual Disciplinary Map',
  label: 'GENERAL DISCIPLINARY RELATIONSHIP // NOT FACULTY METHODOLOGY',
  description:
    'A structural taxonomy illustrating the theoretical containment hierarchy between general intelligence paradigms, statistical learning theory, and deep representation models, supported by foundational algorithmic science.',
  levels: [
    {
      level: 'OVERARCHING PARADIGM',
      domain: 'Artificial Intelligence',
      role: 'Broad discipline of autonomous perception, heuristic search, and computational reasoning.',
    },
    {
      level: 'INDUCTIVE ENGINE',
      domain: 'Machine Learning',
      role: 'Statistical inference, empirical risk minimization, and pattern classification.',
    },
    {
      level: 'REPRESENTATIONAL CORE',
      domain: 'Deep Learning',
      role: 'Multi-layer neural architectures learning hierarchical feature representations.',
    },
    {
      level: 'FOUNDATIONAL SUBSTRATE',
      domain: 'Data Structures & Algorithms',
      role: 'Asymptotic bounds, memory layout efficiency, graph theory, and indexing structures supporting all computational layers.',
    },
  ],
};

export const analyticalMatrix: MatrixRow[] = [
  {
    id: 'mat-dl',
    domain: 'Deep Learning & Visual Representation',
    classification: 'DOCUMENTED RESEARCH DOMAIN',
    domainContext: 'Multi-layer convolutional tensor feature learning and non-linear representations.',
    portfolioExploration: 'Non-destructive photovoltaic surface silicon inspection (Theme 01.0 // PV-01)',
    statusTag: 'DOCUMENTED INTEREST',
    statusType: 'verified',
    observatoryDomainId: 'deep-learning',
    extendedDetails:
      'Official university research interest. In portfolio inquiry, explored through conceptual monocrystalline silicon defect formulation and thermographic imaging models.',
  },
  {
    id: 'mat-ml',
    domain: 'Machine Learning & Predictive Modeling',
    classification: 'DOCUMENTED RESEARCH DOMAIN',
    domainContext: 'Statistical classification, dimensional reduction, and inductive generalization.',
    portfolioExploration: 'Canopy perimeter anomaly and early smoke plume detection (Theme 02.0 // EN-02)',
    statusTag: 'DOCUMENTED INTEREST',
    statusType: 'verified',
    observatoryDomainId: 'machine-learning',
    extendedDetails:
      'Official university research interest. In portfolio inquiry, explored through spatial chromatic boundary segmentation across complex ecological canopy vistas.',
  },
  {
    id: 'mat-ai',
    domain: 'Artificial Intelligence & Spatial Systems',
    classification: 'DOCUMENTED RESEARCH DOMAIN',
    domainContext: 'Heuristic search, multi-perspective geometry, and autonomous agent orchestration.',
    portfolioExploration: 'Multi-camera architectural surveillance coordination (Theme 03.0 // SP-03)',
    statusTag: 'DOCUMENTED INTEREST',
    statusType: 'verified',
    observatoryDomainId: 'artificial-intelligence',
    extendedDetails:
      'Official university research interest. In portfolio inquiry, explored through geometric sightline alignment and distributed video stream perspective synthesis.',
  },
  {
    id: 'mat-dsa',
    domain: 'Data Structures & Algorithms',
    classification: 'DOCUMENTED RESEARCH DOMAIN',
    domainContext: 'Asymptotic complexity analysis, spatial indexing hierarchies, and memory layouts.',
    portfolioExploration: 'Curricular instruction and scalable algorithmic pipelines',
    statusTag: 'DOCUMENTED INTEREST',
    statusType: 'verified',
    observatoryDomainId: 'data-structures-algorithms',
    extendedDetails:
      'Official university research interest and core pedagogical discipline in the undergraduate computer science syllabus at UIET, CSJMU Kanpur.',
  },
];

export const explorationsList: ResearchExploration[] = [
  {
    id: 'chapter-01',
    chapterNumber: '01',
    themeLabel: 'THEME 01.0',
    title: 'Sustainable Solar Fault Detection',
    plateNumber: 'PLATE PV-01',
    statusNotice: 'PORTFOLIO EXPLORATION · METHODOLOGY NOT INSTITUTIONALLY VERIFIED',
    researchQuestion:
      'What computational approaches could be used to identify anomalous patterns in photovoltaic systems without destructive physical testing?',
    whyItMatters:
      'Localized hot-spots and micro-fractures degrade photovoltaic energy harvest and shorten the lifecycle of clean energy infrastructure.',
    observationDomain:
      'Silicon wafer surface topography, optical thermography, and electroluminescent degradation patterns.',
    computationalDirection:
      'Exploratory convolutional feature extraction, semantic segmentation algorithms, and automated anomaly classification.',
    targetApplication:
      'Clean energy infrastructure maintenance, solar farm efficiency retention, and defect localization.',
    imageRef: 'REF — PV-01',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/AEtjO1WXC1Ke8reZxj9xtZqVxPULzyHYntvgBcuzlkwJAb21NKzMT_6Zr8MJVRQtgmvIZBI2OfRPvk9GDJdNH1Az7-q3JBG1UQD5sWmbojENcKShxAlkq5z-EEddyybye008TUzvHcFPfP_kRGKu8NBJjWE3bscyX46EtHvjkeywL2HI_j75UagqIsP2HdlWQ-IlH3gKimXqRFdNdZkRgzblm0ar60Lpz4bncXCIzdWdEpcPOY45wArcl3hQzDdo',
    imageAlt:
      'Observation Plate PV-01: Photovoltaic silicon crystalline matrix with optical diagnostic inspection beam',
    imageCaption:
      'Observation Plate PV-01 // Monocrystalline silicon topology study.',
    imageDesc:
      'Observation Plate PV-01: Photovoltaic silicon crystalline matrix with diagnostic inspection overlay, illustrating non-destructive fault localization concepts developed for portfolio inquiry.',
    sourceStatus: 'CONCEPTUAL VISUAL REFERENCE',
  },
  {
    id: 'chapter-02',
    chapterNumber: '02',
    themeLabel: 'THEME 02.0',
    title: 'Forest Fire Detection',
    plateNumber: 'PLATE EN-02',
    statusNotice: 'PORTFOLIO EXPLORATION · METHODOLOGY NOT INSTITUTIONALLY VERIFIED',
    researchQuestion:
      'How can visual recognition models isolate nascent airborne smoke plumes against complex, undulating vegetative canopies?',
    whyItMatters:
      'Wildfire containment depends on low-latency detection before incipient combustion achieves runaway propagation.',
    observationDomain:
      'High-altitude forest canopy vistas, aerosol dispersal profiles, and chromatic vegetation contrast.',
    computationalDirection:
      'Exploratory spatial boundary segmentation, optical flow tracking, and aerosol contrast modeling.',
    targetApplication:
      'Autonomous wildfire early warning, ecological preservation, and disaster response alerting.',
    imageRef: 'REF — EN-02',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/AEtjO1WUfzS-PoV5fifwXphTqrXI0bS5Vmy1wqaou5ZZaEO9x3sviqZIXyr5sAfyPnTwB-ySftu-XsN2YxjoyUeG2UO2McW_xiInm8CQg60I4-pRKoaGFYNOXZsMXArXRGzjbRDpUiR8vkxucU41-JuFsd1FHDQ0Nc2ryxezt2HewpXWjGYc_7IsQqIBHZZ5hiyuOuqFAyGbIcCPzdwk07-RAGzDrvbwOiDK-yXgkfro0B7iWIqFeBW40VGMJO9y',
    imageAlt:
      'Observation Plate EN-02: Atmospheric high-altitude aerial view of forest canopy with nascent smoke plume',
    imageCaption:
      'Observation Plate EN-02 // Visual anomaly detection and aerial canopy monitoring.',
    imageDesc:
      'Observation Plate EN-02: High-altitude aerial perspective of mountain forest canopy with a nascent smoke plume, illustrating vision-based perimeter monitoring concepts developed for portfolio inquiry.',
    sourceStatus: 'CONCEPTUAL VISUAL REFERENCE',
  },
  {
    id: 'chapter-03',
    chapterNumber: '03',
    themeLabel: 'THEME 03.0',
    title: 'Surveillance System Management',
    plateNumber: 'PLATE SP-03',
    statusNotice: 'PORTFOLIO EXPLORATION · METHODOLOGY NOT INSTITUTIONALLY VERIFIED',
    researchQuestion:
      'How can multi-camera perspective coordination minimize visual blind spots in structured institutional environments?',
    whyItMatters:
      'Manual multi-stream monitoring is prone to cognitive fatigue; automated perspective synthesis ensures reliable monitoring.',
    observationDomain:
      'Multi-angle geometric sightlines, spatial occlusions, and architectural corridor topologies.',
    computationalDirection:
      'Spatial coordinate transformation, perspective alignment, and distributed video stream orchestration.',
    targetApplication:
      'Smart campus security management, institutional monitoring, and automated spatial alerting.',
    imageRef: 'REF — SP-03',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/AEtjO1WQODLe7X8rJgJzfGW4JmBgqd3uh0urqssftCQe5PAV644JskuKu3dpMFReltxbvtOAiPLXdpwdkDaH2wChDMMOASW-llsKYS7OJPki6SpTyljb1RdnhfdrK34JmAEYxsubcYbzXv9UYxa58YXvFvk0Uvw7uB7p9wKQjtMC4YBWZDMy23IfD0kfJUYhOvS5qrxgYlWJ9jGQ3H1KXhWrjLOaN1oFWKmQhtJLJcFKiZ1aTeIMU35DGZ2i04Ss',
    imageAlt:
      'Observation Plate SP-03: Computational spatial perception study with multi-angle perspective sightlines',
    imageCaption:
      'Observation Plate SP-03 // Multi-angle perspective synthesis study.',
    imageDesc:
      'Observation Plate SP-03: Computational spatial perception study of an architectural atrium with multi-angle perspective sightlines, illustrating conceptual multi-sensor video surveillance management.',
    sourceStatus: 'CONCEPTUAL VISUAL REFERENCE',
  },
];

export const methodologyNotice = {
  title: 'Illustrative Research Workflow',
  subtitle: 'CONCEPTUAL RESEARCH PIPELINE // ACADEMIC SPECIFICATION',
  disclaimer:
    'This workflow is presented as an illustrative academic framework for the portfolio and does not represent an institutionally verified project-specific protocol.',
};

export const methodologyStages: MethodologyStage[] = [
  {
    number: '01',
    title: 'Observe',
    description:
      'Conceptual acquisition of primary multi-modal sensory inputs (optical, thermal, spatial) across monitored environments.',
    input: 'RAW TELEMETRY SPECIFICATION',
  },
  {
    number: '02',
    title: 'Collect',
    description:
      'Signal pre-processing, noise filtering, perspective calibration, and baseline alignment.',
    input: 'STANDARDIZED DATA CONSTRUCTS',
  },
  {
    number: '03',
    title: 'Analyze',
    description:
      'Feature space extraction, gradient profiling, and statistical distribution modeling.',
    input: 'FEATURE VECTORS',
  },
  {
    number: '04',
    title: 'Model',
    description:
      'Formulation of machine learning architectures calibrated for domain-specific classification.',
    input: 'ML INFERENCE FORMULATIONS',
  },
  {
    number: '05',
    title: 'Evaluate',
    description:
      'Cross-validation formulations across operational conditions, occlusions, and edge testbeds.',
    input: 'VALIDATION SPECIFICATIONS',
  },
  {
    number: '06',
    title: 'Document',
    description:
      'Scholarly synthesis, archival recording, and academic cataloging in university registers.',
    input: 'ARCHIVAL DOCUMENTATION',
  },
];
