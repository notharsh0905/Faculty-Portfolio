export type RecordStatusType =
  | 'verified'
  | 'domain-context'
  | 'exploration'
  | 'pending'
  | 'institutional';

export interface FacultyMember {
  name: string;
  qualification: string;
  designation: string;
  department: string;
  constituentUnit: string;
  institution: string;
  campusLocation: string;
  officialEmail: string;
  officialProfileUrl: string;
  serviceRecordNote: string;
  serviceRecordDate: string;
  researchInterests: string[];
}

export interface ResearchInterestDetail {
  id: string;
  number: string;
  title: string;
  category: string;
  domainContext: string;
  conceptualVocabulary: string[];
  adjacentRelationships: string;
  observatoryDomainId: string;
  status: string;
  disclaimer: string;
}

export interface MatrixRow {
  id: string;
  domain: string;
  classification: string;
  domainContext: string;
  portfolioExploration: string;
  statusTag: string;
  statusType: 'verified' | 'exploration' | 'context';
  observatoryDomainId: string;
  extendedDetails: string;
}

export interface ResearchExploration {
  id: string;
  chapterNumber: string;
  themeLabel: string;
  title: string;
  plateNumber: string;
  statusNotice: string;
  researchQuestion: string;
  whyItMatters: string;
  observationDomain: string;
  computationalDirection: string;
  targetApplication: string;
  imageRef: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  imageDesc: string;
  sourceStatus: string;
}

export interface Course {
  number: string;
  title: string;
  area: string;
  level: string;
  description: string;
  status: string;
  isHighlighted?: boolean;
}

export interface MethodologyStage {
  number: string;
  title: string;
  description: string;
  input: string;
}

export interface ArchiveCategory {
  categoryKey: string;
  categoryNumber: string;
  title: string;
  status: string;
  description: string;
}
