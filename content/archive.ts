import { ArchiveCategory } from '@/types/academic';

export const archiveCategories: ArchiveCategory[] = [
  {
    categoryNumber: 'CATEGORY 01',
    title: 'Deep Learning & Neural Architectures',
    status: 'RECORD PENDING VERIFICATION',
  },
  {
    categoryNumber: 'CATEGORY 02',
    title: 'Machine Learning & Applied Computer Vision',
    status: 'RECORD PENDING VERIFICATION',
  },
  {
    categoryNumber: 'CATEGORY 03',
    title: 'Data Structures, Algorithms & Computational Systems',
    status: 'RECORD PENDING VERIFICATION',
  },
];

export const archiveStatusNotice = {
  header: 'Archival Status // Institutional Verification Pending',
  schemaNote: 'ARCHIVE SCHEMA: METADATA · VENUE · YEAR · DOI · FULL TEXT',
  leadQuote:
    '"Archival publication records, refereed conference proceedings, and journal contributions are currently pending institutional verification against university library registers."',
  complianceStatement:
    'In strict compliance with academic verification standards, no publication titles, co-authors, DOI links, or citation metrics are published on this website until confirmed through authoritative institutional sources.',
};
