import { Course } from '@/types/academic';

export const teachingContextNotice = {
  header: 'Academic Curriculum Context',
  subheading: 'DEPARTMENTAL SYLLABUS SUBJECTS // UIET CSJMU KANPUR',
  disclaimer:
    'Course titles listed below represent documented curriculum subjects within the departmental undergraduate syllabus at UIET, CSJM University, rather than specific personal teaching assignments. Formal instructional allocations are administered through institutional registers.',
};

export const coursesList: Course[] = [
  {
    number: '01',
    title: 'Distributed Systems',
    area: 'SYSTEMS ARCHITECTURE',
    level: 'UNDERGRADUATE SYLLABUS',
    description:
      'Study of multi-node computing architectures, message-passing protocols, consensus mechanisms, failure models, and distributed synchronization.',
    status: 'SYLLABUS SUBJECT',
  },
  {
    number: '02',
    title: 'Software Testing',
    area: 'QUALITY & VERIFICATION',
    level: 'UNDERGRADUATE SYLLABUS',
    description:
      'Theoretical and practical principles of verification and validation, test case design, code coverage criteria, regression testing, and quality assurance.',
    status: 'SYLLABUS SUBJECT',
  },
  {
    number: '03',
    title: 'Data Structures',
    area: 'ALGORITHMIC FOUNDATIONS',
    level: 'UNDERGRADUATE SYLLABUS',
    description:
      'Core algorithmic foundations: linear and non-linear memory organizations, trees, heaps, hash tables, graph traversals, and asymptotic complexity bounds.',
    status: 'ALIGNED WITH DOCUMENTED RESEARCH INTEREST',
    isHighlighted: true,
  },
  {
    number: '04',
    title: 'Programming in C',
    area: 'COMPUTING FOUNDATIONS',
    level: 'UNDERGRADUATE SYLLABUS',
    description:
      'Procedural systems programming: pointer mechanics, dynamic memory allocation, structured data types, file operations, and compilation pipelines.',
    status: 'SYLLABUS SUBJECT',
  },
  {
    number: '05',
    title: 'Cyber Security',
    area: 'INFORMATION ASSURANCE',
    level: 'UNDERGRADUATE SYLLABUS',
    description:
      'Information security fundamentals: cryptographic primitives, network authentication protocols, access control models, and vulnerability containment.',
    status: 'SYLLABUS SUBJECT',
  },
];
