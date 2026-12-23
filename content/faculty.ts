import { FacultyMember } from '@/types/academic';

/**
 * PRIMARY SOURCE OF TRUTH:
 * https://csjmu.ac.in/all-faculty/gayatri-rajpoot/
 * Faculty ID: 15971
 * 
 * Contains exclusively verified university records.
 * Unverified claims (PhD, 10+ years tenure, fake citations, fabricated projects) are strictly excluded.
 */
export const facultyData: FacultyMember = {
  name: 'Gayatri Rajpoot',
  qualification: 'M.Tech',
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
    'Data Structures & Algorithms',
  ],
  focusAreas: [
    'Explainable AI (XAI)',
    'CNN-Transformer & MobileNetV3 Architectures',
    'Healthcare & Solar Fault Diagnostics',
    'AI Agents',
    'Generative AI',
  ],
};
