import { ArchiveCategory } from '@/types/academic';

export const archiveCategories: ArchiveCategory[] = [
  {
    categoryKey: 'publications',
    categoryNumber: 'CAT 01',
    title: 'Scholarly Journal Publications',
    status: 'NO PRIMARY RECORDS INTEGRATED',
    description:
      'Refereed journal contributions and peer-reviewed articles. In adherence to source policy, records will be cataloged upon institutional or DOI register verification.',
  },
  {
    categoryKey: 'conferences',
    categoryNumber: 'CAT 02',
    title: 'Refereed Conference Proceedings',
    status: 'NO PRIMARY RECORDS INTEGRATED',
    description:
      'Proceedings papers, symposium contributions, and academic workshop technical presentations pending formal bibliographic verification.',
  },
  {
    categoryKey: 'outputs',
    categoryNumber: 'CAT 03',
    title: 'Research & Technical Outputs',
    status: 'NOT YET INTEGRATED',
    description:
      'Technical reports, analytical monographs, and computational implementations subject to institutional verification.',
  },
  {
    categoryKey: 'academic-material',
    categoryNumber: 'CAT 04',
    title: 'Academic & Instructional Material',
    status: 'PENDING INSTITUTIONAL RECORD',
    description:
      'Course instructional dossiers, lab instruction manuals, and syllabus documentation maintained within UIET departmental registers.',
  },
  {
    categoryKey: 'institutional-records',
    categoryNumber: 'CAT 05',
    title: 'Institutional Service Records',
    status: 'VERIFIED REGISTRY ACTIVE',
    description:
      'Faculty designation, department appointment, official email, and documented research interests authenticated on the official CSJMU portal.',
  },
];

export const archiveStatusNotice = {
  header: 'Scholarly Archive & Documentation Ledger',
  schemaNote: 'ARCHIVE SCHEMA // METADATA · VENUE · YEAR · DOI · FULL TEXT',
  leadQuote:
    '"No primary publication records have been integrated into this public repository to date."',
  explanation:
    'Publication metadata and conference proceedings will be indexed once authenticated through primary university library records, Scopus, or official DOI registries.',
  sourcePolicy:
    'SOURCE POLICY: In strict adherence to academic integrity protocols, only primary or authoritative bibliographic records with verifiable institutional provenance are accepted into this archive.',
};
