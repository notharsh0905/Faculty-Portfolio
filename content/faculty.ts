import { FacultyMember } from '@/types/academic';

/**
 * SOURCE OF TRUTH:
 * https://csjmu.ac.in/all-faculty/gayatri-rajpoot/
 * 
 * Contains exclusively verified university records.
 * Unverified claims (PhD, 10+ years tenure, fake citations) are strictly excluded.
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
  serviceRecordNote: '11 August 2015 — Date requires institutional verification',
  researchInterests: [
    'Deep Learning',
    'Machine Learning',
    'Artificial Intelligence',
    'Data Structures & Algorithms',
  ],
};
