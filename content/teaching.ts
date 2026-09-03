import { Course } from '@/types/academic';

export const coursesList: Course[] = [
  {
    number: '01',
    title: 'Distributed Systems',
    area: 'SYSTEMS',
    level: 'UNDERGRADUATE',
    description:
      'Study of multi-node computing architectures, message-passing protocols, consensus mechanisms, failure models, and distributed synchronization.',
    status: 'SYLLABUS SUBJECT',
  },
  {
    number: '02',
    title: 'Software Testing',
    area: 'QUALITY',
    level: 'UNDERGRADUATE',
    description:
      'Theoretical and practical principles of verification and validation, test case design, code coverage criteria, regression testing, and quality assurance.',
    status: 'SYLLABUS SUBJECT',
  },
  {
    number: '03',
    title: 'Data Structures',
    area: 'ALGORITHMS',
    level: 'UNDERGRADUATE',
    description:
      'Core algorithmic foundations: linear and non-linear memory organizations, trees, heaps, hash tables, graph traversals, and asymptotic analysis.',
    status: 'ALIGNED WITH RESEARCH INTEREST',
    isHighlighted: true,
  },
  {
    number: '04',
    title: 'Programming in C',
    area: 'FOUNDATIONS',
    level: 'UNDERGRADUATE',
    description:
      'Procedural systems programming: pointer mechanics, dynamic memory allocation, structured data types, file operations, and compilation pipelines.',
    status: 'SYLLABUS SUBJECT',
  },
  {
    number: '05',
    title: 'Cyber Security',
    area: 'SECURITY',
    level: 'UNDERGRADUATE',
    description:
      'Information security fundamentals: cryptographic primitives, network authentication protocols, access control models, and vulnerability containment.',
    status: 'SYLLABUS SUBJECT',
  },
];
