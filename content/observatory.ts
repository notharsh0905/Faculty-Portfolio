export interface ObservatoryDomainNode {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  tagline: string;
  position: [number, number, number];
  color: string;
  coreRadius: number;
  domainContext: string;
  theoreticalCore: string;
  methods: string[];
  status: string;
  connections: string[];
}

export const observatoryDomains: ObservatoryDomainNode[] = [
  {
    id: 'deep-learning',
    number: '01',
    title: 'Deep Learning',
    shortLabel: 'DEEP LEARNING',
    tagline: 'Multi-layer hierarchical representation learning',
    position: [0.0, 2.2, -0.5],
    color: '#38bdf8',
    coreRadius: 0.26,
    domainContext:
      'A disciplinary computational domain concerned with representation learning across multi-layer non-linear transformations. Within academic computer science, it formalizes gradient propagation across deep neural topologies, convolutional feature maps for sensory tensors, and geometric latent representations.',
    theoreticalCore:
      'Backpropagation mechanics, loss landscape convexity bounds, convolutional tensor algebra, and residual gradient highways.',
    methods: [
      'Convolutional Feature Extraction',
      'Hierarchical Representation',
      'Latent Space Geometry',
      'Non-linear Optimization',
    ],
    status: 'VERIFIED // UNIVERSITY SOURCE',
    connections: ['machine-learning', 'artificial-intelligence', 'computer-vision'],
  },
  {
    id: 'machine-learning',
    number: '02',
    title: 'Machine Learning',
    shortLabel: 'MACHINE LEARNING',
    tagline: 'Statistical inference, inductive modeling & pattern classification',
    position: [-3.4, 0.4, 0.4],
    color: '#0ea5e9',
    coreRadius: 0.24,
    domainContext:
      'The foundational mathematical discipline encompassing statistical estimation, predictive regression, and automated pattern discrimination. It explores inductive bias, regularization manifolds, dimensional reduction, and probabilistic classification under uncertainty.',
    theoreticalCore:
      'Empirical risk minimization, Vapnik-Chervonenkis dimension bounds, kernel methods, and expectation-maximization estimators.',
    methods: [
      'Supervised & Unsupervised Modeling',
      'Statistical Hypothesis Formulation',
      'Dimensional Manifold Reduction',
      'Regularization & Cross-validation',
    ],
    status: 'VERIFIED // UNIVERSITY SOURCE',
    connections: ['deep-learning', 'artificial-intelligence', 'computer-vision'],
  },
  {
    id: 'artificial-intelligence',
    number: '03',
    title: 'Artificial Intelligence',
    shortLabel: 'ARTIFICIAL INTELLIGENCE',
    tagline: 'Heuristic search, autonomous perception & computational reasoning',
    position: [3.4, 0.6, 0.2],
    color: '#7dd3fc',
    coreRadius: 0.25,
    domainContext:
      'The macroscopic study of synthetic perception, automated reasoning, knowledge representation, and autonomous multi-agent coordination. Focuses on heuristic graph search, constraint satisfaction, probabilistic inference, and edge-deployable intelligence architectures.',
    theoreticalCore:
      'Heuristic state-space graph search (A*, IDA*), Markov decision processes, Bayesian belief networks, and constraint logic programming.',
    methods: [
      'Heuristic State Search',
      'Autonomous Perception Models',
      'Probabilistic Belief Networks',
      'Spatial Agent Coordination',
    ],
    status: 'VERIFIED // UNIVERSITY SOURCE',
    connections: ['deep-learning', 'machine-learning', 'computer-vision'],
  },
  {
    id: 'computer-vision',
    number: '04',
    title: 'Computer Vision',
    shortLabel: 'COMPUTER VISION',
    tagline: 'Camera projection, feature correspondence & visual target tracking',
    position: [0.0, -1.8, 1.2],
    color: '#0284c7',
    coreRadius: 0.27,
    domainContext:
      'The study of extracting geometric and semantic structure from images and video streams. Computer Vision intersects Artificial Intelligence, Machine Learning, and Deep Learning while retaining core foundations in classical image processing, projective geometry, and sequential state estimation.',
    theoreticalCore:
      'Pinhole camera projection, intrinsic/extrinsic calibration, multi-view epipolar correspondence, spatial filtering, and sequential state tracking (including Kalman filtering).',
    methods: [
      'Camera Projection & Calibration',
      'Feature Point Correspondence',
      'Classical Image Processing',
      'Target Tracking & State Estimation',
    ],
    status: 'CONFIRMED RESEARCH DOMAIN',
    connections: ['deep-learning', 'machine-learning', 'artificial-intelligence'],
  },
];
