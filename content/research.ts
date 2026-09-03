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
    category: 'COMPUTATIONAL DOMAIN',
    description:
      'The study of multi-layered artificial neural architectures capable of hierarchical feature representation from raw multi-dimensional data. Within academic computer science, this includes convolutional networks for visual feature extraction, recurrent and attention mechanisms for temporal sequence analysis, and generative latent spaces.',
    topics: [
      'Convolutional Representations',
      'Hierarchical Feature Learning',
      'Latent Space Geometry',
    ],
    status: 'Officially Documented University Research Interest',
  },
  {
    id: 'machine-learning',
    number: '02',
    title: 'Machine Learning',
    category: 'COMPUTATIONAL DOMAIN',
    description:
      'The mathematical and computational foundations of statistical learning, predictive modeling, and automated pattern classification. Focus areas include inductive learning theory, regularization schemes, dimensional reduction, cross-validation metrics, and non-parametric estimation over noisy sensory distributions.',
    topics: [
      'Statistical Inference',
      'Supervised & Unsupervised Models',
      'Dimensional Reduction',
    ],
    status: 'Officially Documented University Research Interest',
  },
  {
    id: 'artificial-intelligence',
    number: '03',
    title: 'Artificial Intelligence',
    category: 'COMPUTATIONAL DOMAIN',
    description:
      'Broader algorithmic paradigms enabling synthetic perception, automated reasoning, knowledge representation, and decision making. Encompasses heuristic search techniques, spatial agent coordination, probabilistic reasoning under uncertainty, and edge-deployable intelligence architectures for physical infrastructure.',
    topics: [
      'Heuristic Search',
      'Automated Reasoning',
      'Perception Systems',
      'Edge AI',
    ],
    status: 'Officially Documented University Research Interest',
  },
  {
    id: 'data-structures-algorithms',
    number: '04',
    title: 'Data Structures & Algorithms',
    category: 'COMPUTATIONAL DOMAIN',
    description:
      'The foundational computational science of abstract data modeling, asymptotic complexity bounds, memory layout optimization, and algorithmic efficiency. Includes graph theoretic formulations, tree-based indexing, spatial partitioning, dynamic programming, and amortized resource management.',
    topics: [
      'Asymptotic Complexity',
      'Graph Algorithms',
      'Spatial Indexing',
      'Memory Structures',
    ],
    status: 'Officially Documented University Research Interest',
  },
];

export const analyticalMatrix: MatrixRow[] = [
  {
    domain: 'Deep Learning & Computer Vision',
    method: 'Convolutional feature extraction & thermographic image analysis',
    observation: 'Micro-scale: Photovoltaic surface silicon matrix (REF — PV-01)',
    application: 'Solar renewable infrastructure inspection & fault localization',
    statusTag: 'PORTFOLIO EXPLORATION',
    statusType: 'exploration',
  },
  {
    domain: 'Machine Learning & Visual Analytics',
    method: 'Spatial segmentation & chromatic optical flow tracking',
    observation: 'Meso-scale: Aerial forest canopy vistas & smoke plumes (REF — EN-02)',
    application: 'Wildfire early warning & ecological perimeter monitoring',
    statusTag: 'PORTFOLIO EXPLORATION',
    statusType: 'exploration',
  },
  {
    domain: 'Artificial Intelligence & Systems',
    method: 'Multi-perspective geometry & edge video orchestration',
    observation: 'Macro-scale: Multi-sensor institutional corridors (REF — SP-03)',
    application: 'Smart campus surveillance coordination & anomaly localization',
    statusTag: 'PORTFOLIO EXPLORATION',
    statusType: 'exploration',
  },
  {
    domain: 'Data Structures & Algorithms',
    method: 'Asymptotic complexity bounds, non-linear indexing, & graph analysis',
    observation: 'Core computational theory & algorithmic efficiency',
    application: 'Undergraduate instruction & scalable computational pipelines',
    statusTag: 'VERIFIED INTEREST',
    statusType: 'verified',
  },
];

export const explorationsList: ResearchExploration[] = [
  {
    id: 'chapter-01',
    chapterNumber: '01',
    themeLabel: 'THEME 01.0',
    title: 'Sustainable Solar Fault Detection',
    statusNotice: 'RESEARCH EXPLORATION — METHODOLOGY PENDING VERIFICATION',
    researchQuestion:
      'How can computational image analysis support non-destructive surface inspection of photovoltaic modules?',
    whyItMatters:
      'Micro-cracks and localized hot-spots degrade energy harvest and shorten the lifecycle of clean energy infrastructure.',
    observationDomain:
      'Silicon wafer surface topography, optical thermography, and electroluminescent degradation patterns.',
    computationalDirection:
      'Deep learning feature extraction, image segmentation algorithms, and automated anomaly classification.',
    targetApplication:
      'Clean energy infrastructure maintenance, solar farm efficiency retention, and defect localization.',
    imageRef: 'REF — PV-01',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/AEtjO1WXC1Ke8reZxj9xtZqVxPULzyHYntvgBcuzlkwJAb21NKzMT_6Zr8MJVRQtgmvIZBI2OfRPvk9GDJdNH1Az7-q3JBG1UQD5sWmbojENcKShxAlkq5z-EEddyybye008TUzvHcFPfP_kRGKu8NBJjWE3bscyX46EtHvjkeywL2HI_j75UagqIsP2HdlWQ-IlH3gKimXqRFdNdZkRgzblm0ar60Lpz4bncXCIzdWdEpcPOY45wArcl3hQzDdo',
    imageAlt:
      'Photovoltaic silicon crystalline matrix with optical diagnostic inspection beam',
    imageCaption:
      'Surface diagnostics // Monocrystalline silicon topology study.',
    imageDesc:
      'Photovoltaic silicon crystalline matrix with optical diagnostic inspection overlay, illustrating non-destructive fault localization research concepts.',
  },
  {
    id: 'chapter-02',
    chapterNumber: '02',
    themeLabel: 'THEME 02.0',
    title: 'Forest Fire Detection',
    statusNotice: 'RESEARCH EXPLORATION — METHODOLOGY PENDING VERIFICATION',
    researchQuestion:
      'How can visual recognition models isolate airborne smoke plumes against complex, undulating vegetative canopies?',
    whyItMatters:
      'Wildfire containment depends on low-latency detection before incipient combustion achieves runaway propagation.',
    observationDomain:
      'High-altitude forest canopy vistas, aerosol dispersal profiles, and chromatic vegetation contrast.',
    computationalDirection:
      'Machine learning spatial segmentation, boundary detection, and optical aerosol tracking.',
    targetApplication:
      'Autonomous wildfire early warning, ecological preservation, and disaster response alerting.',
    imageRef: 'REF — EN-02',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/AEtjO1WUfzS-PoV5fifwXphTqrXI0bS5Vmy1wqaou5ZZaEO9x3sviqZIXyr5sAfyPnTwB-ySftu-XsN2YxjoyUeG2UO2McW_xiInm8CQg60I4-pRKoaGFYNOXZsMXArXRGzjbRDpUiR8vkxucU41-JuFsd1FHDQ0Nc2ryxezt2HewpXWjGYc_7IsQqIBHZZ5hiyuOuqFAyGbIcCPzdwk07-RAGzDrvbwOiDK-yXgkfro0B7iWIqFeBW40VGMJO9y',
    imageAlt:
      'Atmospheric high-altitude aerial view of forest canopy with nascent smoke plume',
    imageCaption:
      'Perimeter appraisal // Visual anomaly detection and aerial canopy monitoring.',
    imageDesc:
      'High-altitude aerial perspective of mountain forest canopy with a nascent smoke plume, illustrating conceptual vision-based perimeter monitoring formulations.',
  },
  {
    id: 'chapter-03',
    chapterNumber: '03',
    themeLabel: 'THEME 03.0',
    title: 'Surveillance System Management',
    statusNotice: 'RESEARCH EXPLORATION — METHODOLOGY PENDING VERIFICATION',
    researchQuestion:
      'How can multi-camera perspective coordination minimize visual blind spots in structured institutional environments?',
    whyItMatters:
      'Manual stream inspection is prone to cognitive fatigue; automated perspective synthesis ensures reliable monitoring.',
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
      'Computational spatial perception study with multi-angle perspective and geometric sightlines',
    imageCaption:
      'Spatial coordination // Multi-angle perspective synthesis study.',
    imageDesc:
      'Computational spatial perception study of an architectural atrium with multi-angle perspective sightlines, illustrating conceptual multi-sensor video surveillance management.',
  },
];

export const methodologyStages: MethodologyStage[] = [
  {
    number: '01',
    title: 'Observe',
    description:
      'Acquisition of primary multi-modal sensory inputs (optical, thermal, spatial) across monitored environments.',
    input: 'RAW TELEMETRY',
  },
  {
    number: '02',
    title: 'Collect',
    description:
      'Signal pre-processing, noise filtering, perspective calibration, and baseline alignment.',
    input: 'STANDARDIZED DATA',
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
    input: 'ML INFERENCE',
  },
  {
    number: '05',
    title: 'Evaluate',
    description:
      'Rigorous cross-validation across varying operational conditions, occlusions, and edge testbeds.',
    input: 'VALIDATION',
  },
  {
    number: '06',
    title: 'Document',
    description:
      'Academic verification, scholarly synthesis, and archival recording in university registers.',
    input: 'ARCHIVAL RECORD',
  },
];
