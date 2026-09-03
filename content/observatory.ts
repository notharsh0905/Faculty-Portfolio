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
    connections: ['machine-learning', 'artificial-intelligence', 'data-structures-algorithms'],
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
    connections: ['deep-learning', 'artificial-intelligence', 'data-structures-algorithms'],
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
    connections: ['deep-learning', 'machine-learning', 'data-structures-algorithms'],
  },
  {
    id: 'data-structures-algorithms',
    number: '04',
    title: 'Data Structures & Algorithms',
    shortLabel: 'DATA STRUCTURES & ALGORITHMS',
    tagline: 'Asymptotic complexity bounds, spatial indexing & memory optimization',
    position: [0.0, -1.8, 1.2],
    color: '#0284c7',
    coreRadius: 0.27,
    domainContext:
      'The fundamental computational science of abstract data organizations, memory layout efficiency, and asymptotic complexity bounds. Encompasses tree-based indexing, spatial partitioning hierarchies, graph theoretic traversals, and optimal dynamic programming pipelines.',
    theoreticalCore:
      'Asymptotic time-space upper/lower bounds (O, Ω, Θ), amortized resource analysis, spatial decomposition (k-d trees, octrees), and topological graph analysis.',
    methods: [
      'Asymptotic Complexity Bounds',
      'Spatial Indexing Hierarchies',
      'Graph-Theoretic Traversals',
      'Dynamic Programming & Amortization',
    ],
    status: 'VERIFIED // UNIVERSITY SOURCE',
    connections: ['deep-learning', 'machine-learning', 'artificial-intelligence'],
  },
];
