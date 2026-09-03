# Rule 08: Content Integrity & Verification Protocol

## 1. Zero Hallucination Policy
Academic integrity is the foundational requirement of this project. Under no circumstances may an agent or developer fabricate or extrapolate scholarly claims.

## 2. Verified Base Records (The Only Authorized Production Data Currently)
- **Full Name**: Gayatri Rajpoot
- **Position / Designation**: Assistant Professor
- **Department**: Department of Information Technology
- **Institution**: University Institute of Engineering and Technology (UIET), Chhatrapati Shahu Ji Maharaj University (CSJMU), Kanpur, Uttar Pradesh, India
- **Tenure**: In role since 11 August 2015 (~10+ years academic tenure)
- **Institutional Email**: `gayatrirajpoot@csjmu.ac.in`
- **Known Research Areas**:
  1. **Sustainable Solar Fault Detection** (PhD Research)
  2. **Computer Vision** (Forest fire detection project)
  3. **Intelligent Surveillance** (Surveillance system management project)

## 3. Strict Classification of Information

### A. Unknown / Unverified Data -> `[CONTENT PENDING]`
Whenever a layout slot, CV section, or metadata attribute requires data not yet verified, it must be represented internally and in documentation as:
```
[CONTENT PENDING]
```
Examples:
- Specific journal citations and DOI links.
- Co-authors and research collaborators.
- Thesis defense dates or supervising university details.
- Quantitative benchmark scores (e.g. mAP, FPS, accuracy percentages).
- Sponsored research grant amounts.

### B. Development Harness Fixtures -> `[DUMMY DATA — REPLACE WITH VERIFIED FACULTY INFORMATION]`
When writing automated tests, mock fixtures, or UI preview harnesses during local development, temporary mock items MUST carry the explicit tag:
```
[DUMMY DATA — REPLACE WITH VERIFIED FACULTY INFORMATION]
```
These mock items must be blocked by build-time assertions from ever reaching the production deployment.

## 4. Verification Checkpoint Before Publishing
Before any publication list, project card, or biography text is considered ready for public deployment:
1. Verify against official CSJMU departmental records or verified Google Scholar / ORCID / Scopus profiles provided by the faculty.
2. Confirm spelling of all co-author names, conference acronyms, and publication years.
3. Validate that all external DOI links resolve to genuine peer-reviewed publications.
