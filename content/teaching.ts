import { Course } from '@/types/academic';

export const teachingContextNotice = {
  header: 'Teaching Subjects',
  subheading: 'FACULTY-CONFIRMED SUBJECTS // UIET CSJMU KANPUR',
  disclaimer:
    'The five subjects listed below are confirmed personal teaching subjects, with Data Structures and Design and Analysis of Algorithms noted as favourite subjects to teach. No course codes, schedules, semester allocations, or teaching years are inferred.',
};

export const coursesList: Course[] = [
  {
    number: '01',
    title: 'Data Structures',
    area: 'ALGORITHMIC FOUNDATIONS',
    level: 'CONFIRMED TEACHING SUBJECT',
    description:
      'Linear and non-linear data representations including arrays, linked lists, stacks, queues, trees, heaps, hash tables, and graphs, alongside traversal strategies and memory organization trade-offs.',
    status: 'FAVOURITE TEACHING SUBJECT',
    isHighlighted: true,
    isFavourite: true,
  },
  {
    number: '02',
    title: 'Design and Analysis of Algorithms',
    area: 'ALGORITHMIC THEORY',
    level: 'CONFIRMED TEACHING SUBJECT',
    description:
      'Systematic algorithm construction and asymptotic analysis covering recurrence relations, divide-and-conquer, greedy strategies, dynamic programming, backtracking, graph algorithms, and complexity classes.',
    status: 'FAVOURITE TEACHING SUBJECT',
    isHighlighted: true,
    isFavourite: true,
  },
  {
    number: '03',
    title: 'Software Engineering',
    area: 'SOFTWARE SYSTEMS',
    level: 'CONFIRMED TEACHING SUBJECT',
    description:
      'Structured principles of software development lifecycles, requirements specification, architectural design, modularity, project planning, maintenance practices, and engineering documentation.',
    status: 'CONFIRMED TEACHING SUBJECT',
  },
  {
    number: '04',
    title: 'Software Testing',
    area: 'QUALITY & VERIFICATION',
    level: 'CONFIRMED TEACHING SUBJECT',
    description:
      'Principles of verification and validation, black-box and white-box test case design, boundary and equivalence partitioning, coverage criteria, regression testing, and defect lifecycle management.',
    status: 'CONFIRMED TEACHING SUBJECT',
  },
  {
    number: '05',
    title: 'Operating Systems',
    area: 'SYSTEMS SOFTWARE',
    level: 'CONFIRMED TEACHING SUBJECT',
    description:
      'Core system resource management spanning processes and threads, CPU scheduling, synchronization and deadlocks, main memory and virtual paging, file systems, and I/O coordination.',
    status: 'CONFIRMED TEACHING SUBJECT',
  },
];

/**
 * Retained strictly as general departmental syllabus context — distinct from
 * the faculty-confirmed personal teaching subjects above.
 */
export const departmentalCurriculumContext = {
  heading: 'General departmental syllabus context',
  note:
    'The following subjects appear in the broader undergraduate computer science syllabus context at UIET, CSJMU Kanpur and are kept separate from the confirmed personal teaching assignments above.',
  subjects: ['Distributed Systems', 'Programming in C', 'Cyber Security'],
};
