import { ArchiveCategory } from '@/types/academic';

export const archiveCategories: ArchiveCategory[] = [
  {
    categoryKey: 'publications',
    categoryNumber: 'CAT 01',
    title: 'Scholarly Journal Publications',
    status: '01 VERIFIED RECORD INTEGRATED',
    description:
      'Peer-reviewed journal publication indexed with certificate verification: IJDDT Vol. 16, No. 88s (October 2026; Scopus / Q3, DYR Labs Pvt. Ltd.).',
  },
  {
    categoryKey: 'conferences',
    categoryNumber: 'CAT 02',
    title: 'Refereed Conference Presentations',
    status: '01 VERIFIED RECORD INTEGRATED',
    description:
      'Conference paper presentation documented at ICICCC-2026, Galgotias College of Engineering and Technology, Greater Noida (IEEE UP Section, Oct 8–9, 2026).',
  },
  {
    categoryKey: 'awards-fdps',
    categoryNumber: 'CAT 03',
    title: 'Awards, FDPs & Technical Certifications',
    status: '03 VERIFIED RECORDS INTEGRATED',
    description:
      'Includes TCS APEX Faculty Forward Best Project recognition (Feb 2026), SVNIT/IEEE Gujarat 6-day National FDP on Generative & Agentic AI, and GI Ventures/NVIDIA Partner 40-hour AI & ML training (ID: 2627021).',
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
  schemaNote: 'ARCHIVE SCHEMA // PUBLICATIONS · CONFERENCES · AWARDS · FDPs · CERTIFICATES',
  leadQuote:
    '"Five primary scholarly and professional records have been verified via uploaded certificates and integrated into this archive."',
  explanation:
    'Journal publication, conference presentation, TCS capstone recognition, national FDP, and NVIDIA Partner AI/ML training credentials are archived below with inspectable certificate previews and external verification links where available.',
  sourcePolicy:
    'SOURCE POLICY: Only primary certificates, official university records, or verifiable credential registries are published in this archive. Where a certificate records a distinct affiliation (e.g., NIT Jalandhar on ICICCC-2026), it is explicitly noted.',
};
