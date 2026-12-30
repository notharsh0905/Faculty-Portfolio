import { ExperienceRecord, FacultyMember } from '@/types/academic';

/**
 * PRIMARY SOURCE OF TRUTH:
 * https://csjmu.ac.in/all-faculty/gayatri-rajpoot/
 * Faculty ID: 15971
 *
 * Qualification updated to PhD (with M.Tech retained as previous degree) and
 * fourth research domain updated to Computer Vision per faculty confirmation.
 * Unverified details (PhD awarding institution, date, supervisor, Dr. honorific,
 * prior employers, or inferred years of tenure) are strictly excluded.
 */
export const facultyData: FacultyMember = {
  name: 'Gayatri Rajpoot',
  qualification: 'PhD',
  previousQualification: 'M.Tech',
  designation: 'Assistant Professor',
  department: 'Department of Computer Science',
  constituentUnit: 'University Institute of Engineering and Technology (UIET)',
  institution: 'Chhatrapati Shahu Ji Maharaj University, Kanpur',
  campusLocation: 'Kalyanpur, Kanpur, Uttar Pradesh, India · PIN 208024',
  officialEmail: 'gayatrirajpoot@csjmu.ac.in',
  officialProfileUrl: 'https://csjmu.ac.in/all-faculty/gayatri-rajpoot/',
  portraitSrc: '/images/gayatri-rajpoot-portrait.jpg',
  portraitAlt:
    'Portrait of Gayatri Rajpoot, Assistant Professor in Computer Science at UIET, Chhatrapati Shahu Ji Maharaj University, Kanpur',
  serviceRecordNote: 'SOURCE STATUS: RECORD REQUIRES PRIMARY VERIFICATION',
  serviceRecordDate: '11 August 2015',
  researchInterests: [
    'Deep Learning',
    'Machine Learning',
    'Artificial Intelligence',
    'Computer Vision',
  ],
  focusAreas: [
    'Explainable AI (XAI)',
    'CNN-Transformer & MobileNetV3 Architectures',
    'Healthcare & Solar Fault Diagnostics',
    'AI Agents',
    'Generative AI',
  ],
};

/**
 * Verified current academic appointment only.
 * Complete prior employment history / CV is not stored in this repository;
 * legacy entry reference date requires primary verification before computing tenure.
 */
export const experienceRecords: ExperienceRecord[] = [
  {
    id: 'csjmu-assistant-professor',
    role: 'Assistant Professor',
    department: facultyData.department,
    constituentUnit: facultyData.constituentUnit,
    institution: facultyData.institution,
    campusLocation: facultyData.campusLocation,
    statusLabel: 'Current appointment · University-documented',
    referenceId: 'CSJMU ID 15971',
    dateReference: facultyData.serviceRecordDate,
    dateCaveat:
      'A legacy service entry reference dated 11 August 2015 requires primary verification. No years of experience or tenure duration are calculated or stated here.',
    officialProfileUrl: facultyData.officialProfileUrl,
    source: 'Official CSJMU faculty portal',
  },
];
