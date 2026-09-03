export type RecordStatusType =
  | 'verified'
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
  researchInterests: string[];
}

export interface ResearchInterestDetail {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  topics: string[];
  status: string;
}

export interface MatrixRow {
  domain: string;
  method: string;
  observation: string;
  application: string;
  statusTag: string;
  statusType: 'verified' | 'exploration';
}

export interface ResearchExploration {
  id: string;
  chapterNumber: string;
  themeLabel: string;
  title: string;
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
  categoryNumber: string;
  title: string;
  status: string;
}
