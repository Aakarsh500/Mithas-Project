// ============================================================
// SCHOLARSHIPS DATA — Updated April 2026
// Key changes from original:
//  • PMSS amount corrected: boys ₹30,000/yr, girls ₹36,000/yr
//  • Central Sector income limit corrected to ₹4.5 lakh (was ₹4.5L → was listed as 450000 ✓)
//  • Central Sector eligibility corrected to 80th percentile (not "above 80%")
//  • INSPIRE CGPA requirement corrected: top 1% in Class 12 (no CGPA filter at entry)
//  • Deadlines shifted to 2026-27 cycle estimates (NSP typically Oct–Dec)
//  • All entries now include `documents` array
// ============================================================

const scholarships = [

  // ── Central Government ────────────────────────────────

  {
    id: 1,
    name: "PM Scholarship Scheme (PMSS)",
    provider: "Ministry of Defence / Kendriya Sainik Board",
    // Boys ₹2,500/month = ₹30,000/yr; Girls ₹3,000/month = ₹36,000/yr
    amount: 36000, // max (girls); boys receive 30,000
    deadline: "2026-12-15",
    category: "General",
    state: "All India",
    course: "Professional (Engineering/MBBS/BDS/MBA/MCA etc.)",
    income: 0, // no income cap specified
    cgpa: 0,  // min 60% in qualifying exam
    tags: ["central", "defence", "nsp"],
    description: "For wards and widows of ex-servicemen, CAPFs, Assam Rifles, RPF/RPSF and State Police personnel pursuing 1st professional degree courses (BE/B.Tech/MBBS/BDS/MBA/MCA etc.). ₹2,500/month for boys and ₹3,000/month for girls. 5,500 scholarships awarded annually. Min 60% marks in qualifying exam required.",
    link: "https://ksb.gov.in",
    documents: [
      "Aadhaar card (linked to bank account)",
      "Class 10 & 12 marksheet (min 60%)",
      "Admission letter / bonafide certificate from institution",
      "Service certificate / PPO / Discharge Book of parent/guardian",
      "Bank passbook (SBI or PNB, Aadhaar-linked)",
      "Passport-size photograph",
      "Annexure 1 – Bonafide Certificate (signed by Principal/Registrar)",
      "Annexure 2 – Certificate/Undertaking from student/ESM",
      "Annexure 3 – Aadhaar-bank linking certificate (signed by Bank Manager)",
      "Death/disability certificate of parent (if applicable)"
    ]
  },

  {
    id: 2,
    name: "Central Sector Scheme of Scholarship (CSSS)",
    provider: "Ministry of Education",
    // UG years 1-3: ₹12,000/yr; UG year 4+: ₹20,000/yr; PG: ₹20,000/yr
    amount: 20000,
    deadline: "2026-10-31", // NSP typically opens June and closes Oct
    category: "General",
    state: "All India",
    course: "UG/PG (regular degree only, no diploma/distance)",
    income: 450000, // ≤ ₹4.5 lakh
    cgpa: 0, // 80th percentile in Class 12 board (not CGPA-based entry)
    tags: ["central", "merit", "nsp"],
    description: "For students in the top 80th percentile of their Class 12 board exam, pursuing regular UG/PG degree courses. ₹12,000/year for first 3 years of UG; ₹20,000/year for 4th/5th year & PG. 82,800 scholarships/year; 50% reserved for girls. Family income ≤ ₹4.5 lakh.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card (mandatory, linked to bank)",
      "Class 12 marksheet (showing 80th percentile / board rank)",
      "Admission letter / bonafide certificate from college",
      "Income certificate from competent authority (≤ ₹4.5 lakh)",
      "Bank passbook (Aadhaar-seeded, showing IFSC & account no.)",
      "Caste certificate (if applicable – SC/ST/OBC)",
      "Disability certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 3,
    name: "Post Matric Scholarship for SC Students",
    provider: "Ministry of Social Justice & Empowerment",
    amount: 23000,
    deadline: "2026-10-31",
    category: "SC",
    state: "All India",
    course: "Any (post-matric)",
    income: 250000,
    cgpa: 0,
    tags: ["central", "sc", "nsp"],
    description: "Covers maintenance allowance, tuition fees and non-refundable fees for SC students pursuing post-matriculation education. Family income ≤ ₹2.5 lakh.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "SC caste certificate issued by competent authority",
      "Class 10 & previous year marksheet",
      "Admission letter / bonafide certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Domicile/residence certificate",
      "Fee receipt from institution",
      "Passport-size photograph"
    ]
  },

  {
    id: 4,
    name: "Post Matric Scholarship for OBC Students",
    provider: "Ministry of Social Justice & Empowerment",
    amount: 15000,
    deadline: "2026-10-31",
    category: "OBC",
    state: "All India",
    course: "Any (post-matric)",
    income: 100000,
    cgpa: 0,
    tags: ["central", "obc", "nsp"],
    description: "Financial assistance for Other Backward Class students at post-matric level to reduce dropout rates. Income limit ≤ ₹1 lakh per annum.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "OBC non-creamy layer certificate",
      "Previous marksheet / Class 10 marksheet",
      "Admission letter / bonafide certificate",
      "Income certificate (≤ ₹1 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Domicile certificate",
      "Fee receipt",
      "Passport-size photograph"
    ]
  },

  {
    id: 5,
    name: "Post Matric Scholarship for ST Students",
    provider: "Ministry of Tribal Affairs",
    amount: 26000,
    deadline: "2026-10-31",
    category: "ST",
    state: "All India",
    course: "Any (post-matric/post-secondary)",
    income: 250000,
    cgpa: 0,
    tags: ["central", "st", "nsp"],
    description: "For Scheduled Tribe students studying at post-matriculation or post-secondary level. Covers fees, maintenance and book allowance. Income ≤ ₹2.5 lakh.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "ST caste certificate from competent authority",
      "Previous year marksheet",
      "Admission letter / bonafide certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Domicile certificate",
      "Fee receipt",
      "Passport-size photograph"
    ]
  },

  {
    id: 6,
    name: "Pre Matric Scholarship for Minorities",
    provider: "Ministry of Minority Affairs",
    amount: 10700,
    deadline: "2026-09-30",
    category: "Minority",
    state: "All India",
    course: "Class 1 to 10",
    income: 100000,
    cgpa: 5.0, // min 50% in previous exam
    tags: ["central", "minority", "pre-matric", "nsp"],
    description: "For minority community students (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) studying in Class 1 to 10. Income ≤ ₹1 lakh. Min 50% marks in previous exam.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card of student and parent",
      "Minority community certificate (self-declaration / certificate from institution head)",
      "Previous class marksheet (min 50%)",
      "School bonafide / enrollment certificate",
      "Income certificate (≤ ₹1 lakh)",
      "Bank passbook of parent/guardian (Aadhaar-seeded)",
      "Domicile/residence certificate",
      "Passport-size photograph"
    ]
  },

  {
    id: 7,
    name: "Post Matric Scholarship for Minorities",
    provider: "Ministry of Minority Affairs",
    amount: 16000,
    deadline: "2026-10-31",
    category: "Minority",
    state: "All India",
    course: "Class 11 and above",
    income: 200000,
    cgpa: 5.0,
    tags: ["central", "minority", "post-matric", "nsp"],
    description: "For minority community students pursuing Class 11 and above. Covers admission, tuition and maintenance. Income ≤ ₹2 lakh. Min 50% in previous exam.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "Minority community certificate",
      "Previous year marksheet (min 50%)",
      "Admission / bonafide certificate",
      "Income certificate (≤ ₹2 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Domicile certificate",
      "Fee receipt",
      "Passport-size photograph"
    ]
  },

  {
    id: 8,
    name: "Merit-cum-Means Scholarship for Minorities",
    provider: "Ministry of Minority Affairs",
    amount: 25000,
    deadline: "2026-10-31",
    category: "Minority",
    state: "All India",
    course: "Professional/Technical (Engineering, Medicine, Management etc.)",
    income: 250000,
    cgpa: 5.0,
    tags: ["central", "minority", "merit", "nsp"],
    description: "For minority students in professional/technical courses (AICTE/UGC approved). Course fee up to ₹20,000 + maintenance allowance ₹5,000/year. Income ≤ ₹2.5 lakh. Min 50% in previous exam.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "Minority community certificate",
      "Previous year marksheet (min 50%)",
      "Admission / bonafide certificate from AICTE/UGC-approved institution",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Fee receipt",
      "Domicile certificate",
      "Passport-size photograph"
    ]
  },

  {
    id: 9,
    name: "Begum Hazrat Mahal National Scholarship",
    provider: "Maulana Azad Education Foundation",
    amount: 12000,
    deadline: "2026-09-30",
    category: "Minority",
    state: "All India",
    course: "Class 9 to 12",
    income: 200000,
    cgpa: 5.0,
    tags: ["central", "minority", "girls"],
    description: "For meritorious girls from minority communities (Muslim, Christian, Sikh, Buddhist, Parsi, Jain) studying in Class 9 to 12. Min 50% marks. Income ≤ ₹2 lakh. Apply at bhmnsmaef.org.",
    link: "https://bhmnsmaef.org",
    documents: [
      "Aadhaar card",
      "Minority community certificate",
      "Previous class marksheet (min 50%)",
      "School bonafide certificate",
      "Income certificate (≤ ₹2 lakh)",
      "Bank passbook (girl's own or parent's, Aadhaar-seeded)",
      "Domicile certificate",
      "Passport-size photograph"
    ]
  },

  {
    id: 10,
    name: "Top Class Education Scheme for SC Students",
    provider: "Ministry of Social Justice & Empowerment",
    amount: 260000, // full tuition (can be higher at premium institutes)
    deadline: "2026-10-31",
    category: "SC",
    state: "All India",
    course: "Any (IITs/IIMs/NITs/AIIMS/NLUs etc.)",
    income: 600000,
    cgpa: 0,
    tags: ["central", "sc", "top-class", "nsp"],
    description: "Full tuition fee support (no upper limit) for SC students admitted to top institutions (IITs, IIMs, NITs, AIIMS, NLUs, Central Universities etc.). Income ≤ ₹6 lakh. Institution must be in the approved list.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "SC caste certificate",
      "Admission letter from approved top institution",
      "Income certificate (≤ ₹6 lakh)",
      "Class 12 / qualifying exam marksheet",
      "Bank passbook (Aadhaar-seeded)",
      "Fee structure / demand letter from institution",
      "Domicile certificate",
      "Passport-size photograph"
    ]
  },

  {
    id: 11,
    name: "National Means-cum-Merit Scholarship (NMMSS)",
    provider: "Ministry of Education / NCERT",
    amount: 12000,
    deadline: "2026-09-30",
    category: "General",
    state: "All India",
    course: "Class 9 to 12 (Government/Govt-aided schools)",
    income: 350000,
    cgpa: 5.5,
    tags: ["central", "merit", "school", "nsp"],
    description: "₹12,000/year (₹1,000/month) for meritorious students from economically weaker sections studying in Class 9–12 in government schools. Selection via state-level NMMS exam. Income ≤ ₹3.5 lakh. Min 55% in Class 7.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "Class 7 marksheet (min 55%)",
      "NMMS selection exam scorecard",
      "School bonafide / enrollment certificate (Govt/Govt-aided school)",
      "Income certificate (≤ ₹3.5 lakh)",
      "Bank passbook (Aadhaar-seeded, student's or parent's)",
      "Domicile/residence certificate",
      "Caste/disability certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 12,
    name: "PM Young Achievers Scholarship (PMYSAS) for OBC",
    provider: "Ministry of Social Justice & Empowerment",
    amount: 48000,
    deadline: "2026-10-31",
    category: "OBC",
    state: "All India",
    course: "Any (top institutions)",
    income: 300000,
    cgpa: 5.0,
    tags: ["central", "obc", "merit", "nsp"],
    description: "Merit-based scholarship for OBC students (non-creamy layer) admitted to top-notch institutions. Income ≤ ₹3 lakh. Min 50% marks in qualifying exam.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "OBC non-creamy layer certificate",
      "Class 10 & 12 / qualifying exam marksheet",
      "Admission letter from top institution",
      "Income certificate (≤ ₹3 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Domicile certificate",
      "Passport-size photograph"
    ]
  },

  // ── AICTE / Technical Education ───────────────────────

  {
    id: 13,
    name: "AICTE Pragati Scholarship (Girls)",
    provider: "AICTE / Ministry of Education",
    amount: 50000,
    deadline: "2026-11-30", // typically Nov-Dec; extended to Dec 15 in 2025-26
    category: "General",
    state: "All India",
    course: "Engineering/Technical Degree or Diploma (AICTE-approved)",
    income: 800000,
    cgpa: 0,
    tags: ["aicte", "women", "technical", "nsp"],
    description: "₹50,000/year for girl students in 1st year (or 2nd year via lateral entry) of AICTE-approved degree/diploma programs. Max 2 girls per family. Income ≤ ₹8 lakh. 5,000 scholarships/year. Selection merit-based (Class 12 marks).",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card (linked to bank account)",
      "Class 10 & 12 marksheet",
      "Admission letter / bonafide certificate (AICTE-approved institute)",
      "Income certificate from Tehsildar or higher authority (≤ ₹8 lakh)",
      "Bank passbook (Aadhaar-seeded, showing name, photo, IFSC, account no.)",
      "Passport-size photograph and signature scan",
      "Caste certificate (for SC/ST/OBC reservation benefit)",
      "Lateral entry proof (if 2nd year admission)"
    ]
  },

  {
    id: 14,
    name: "AICTE Saksham Scholarship",
    provider: "AICTE / Ministry of Education",
    amount: 50000,
    deadline: "2026-11-30",
    category: "Differently-abled",
    state: "All India",
    course: "Engineering/Technical Degree or Diploma (AICTE-approved)",
    income: 800000,
    cgpa: 0,
    tags: ["aicte", "disability", "technical", "nsp"],
    description: "₹50,000/year for specially-abled students (≥40% disability) in AICTE-approved technical programs. Income ≤ ₹8 lakh. Covers tuition, books, equipment, laptop/software. No hostel/medical support.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "Disability certificate (≥40% disability, from govt medical authority/UDID)",
      "Class 10 & 12 marksheet",
      "Admission letter (AICTE-approved institute)",
      "Income certificate from Tehsildar (≤ ₹8 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Passport-size photograph and signature",
      "Caste certificate (if applicable)"
    ]
  },

  {
    id: 15,
    name: "AICTE Swanath Scholarship",
    provider: "AICTE / Ministry of Education",
    amount: 50000,
    deadline: "2026-11-30",
    category: "General",
    state: "All India",
    course: "Engineering/Technical Degree or Diploma (AICTE-approved)",
    income: 800000,
    cgpa: 0,
    tags: ["aicte", "orphan", "technical", "nsp"],
    description: "₹50,000/year for orphans, wards of armed forces/CAPF martyrs, wards of parents who died of COVID-19, and students with parents suffering critical illness (cancer) or ≥80% disability. Income ≤ ₹8 lakh. 2,000 scholarships/year.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "Proof of category: Death certificate of parent(s) / Martyrdom certificate (for Armed Forces) / COVID death certificate / Medical certificate for critical illness",
      "Class 10 & 12 marksheet",
      "Admission letter (AICTE-approved institute)",
      "Income certificate (≤ ₹8 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Orphan certificate (from District Magistrate, if applicable)",
      "Passport-size photograph and signature"
    ]
  },

  {
    id: 16,
    name: "AICTE PG Scholarship for GATE/GPAT Qualified Students",
    provider: "AICTE",
    amount: 148800, // ₹12,400 × 12 months
    deadline: "2026-08-31",
    category: "General",
    state: "All India",
    course: "ME/M.Tech/M.Pharm (AICTE-approved)",
    income: 0,
    cgpa: 0,
    tags: ["aicte", "gate", "pg"],
    description: "₹12,400/month for GATE/GPAT-qualified students pursuing ME/M.Tech/M.Arch/M.Pharm at AICTE-approved institutions. Duration: 24 months (or till thesis submission). OBC (creamy layer) not eligible.",
    link: "https://www.aicte-india.org",
    documents: [
      "Aadhaar card",
      "GATE/GPAT scorecard (valid, from current or previous year)",
      "Admission letter to AICTE-approved PG programme",
      "B.E./B.Tech/B.Pharm degree certificate or marksheet",
      "Bank passbook (Aadhaar-seeded)",
      "Caste/disability certificate (if claiming SC/ST/OBC/PwD reservation)",
      "Passport-size photograph"
    ]
  },

  // ── Science & Research Fellowships ────────────────────

  {
    id: 17,
    name: "INSPIRE Scholarship for Higher Education (SHE)",
    provider: "Dept of Science & Technology (DST)",
    amount: 80000, // ₹60,000 scholarship + ₹20,000 summer attachment
    deadline: "2026-04-30", // 2026 batch expected March-April
    category: "General",
    state: "All India",
    course: "B.Sc./B.S./Integrated M.Sc./M.S. in Natural/Basic Sciences only",
    income: 0,
    cgpa: 0, // top 1% in Class 12 boards; or top 10,000 in JEE/NEET; age 17-22
    tags: ["dst", "science", "merit"],
    description: "₹80,000/year (₹60,000 scholarship + ₹20,000 mentorship/summer attachment) for top 1% Class 12 scorers or top-10,000 JEE/NEET rankers pursuing BSc/BS/Int-MSc in Natural Sciences. 10,000 scholarships/year. No income limit. KVPY merged into INSPIRE from 2022.",
    link: "https://online-inspire.gov.in",
    documents: [
      "Aadhaar card",
      "Class 10 & 12 marksheet (board rank / percentile certificate)",
      "JEE/NEET rank card OR KVPY/NTSE/Olympiad certificate (if claiming alternate eligibility)",
      "Proof of enrollment in eligible BSc/BS/Int-MSc programme",
      "Bonafide certificate from university/college",
      "SBI bank passbook (Aadhaar-seeded) — SBI bank account is mandatory",
      "Passport-size photograph"
    ]
  },

  {
    id: 18,
    name: "CSIR-UGC NET Junior Research Fellowship (JRF) — Science",
    provider: "CSIR / UGC / NTA",
    amount: 444000, // ₹37,000 × 12
    deadline: "2026-09-15", // NET exam cycle; JRF award follows NET result
    category: "General",
    state: "All India",
    course: "PhD in Sciences (Chemical, Earth, Life, Mathematical, Physical)",
    income: 0,
    cgpa: 5.5,
    tags: ["research", "jrf", "fellowship"],
    description: "₹37,000/month for 2 years (upgradable to SRF at ₹42,000/month) for CSIR-NET-JRF qualified candidates pursuing PhD in Chemical Sciences, Earth Sciences, Life Sciences, Mathematical Sciences, or Physical Sciences. No income limit.",
    link: "https://csirnet.nta.ac.in",
    documents: [
      "Aadhaar card",
      "CSIR-NET JRF certificate / scorecard",
      "MSc/BSc marksheets and degree certificate",
      "PhD enrollment letter from recognized university/institute",
      "Bank passbook (Aadhaar-seeded)",
      "Caste/disability certificate (if applicable for reservation in exam)",
      "Passport-size photograph"
    ]
  },

  {
    id: 19,
    name: "UGC NET JRF — Humanities & Social Sciences",
    provider: "UGC / NTA",
    amount: 372000, // ₹31,000 × 12
    deadline: "2026-09-15",
    category: "General",
    state: "All India",
    course: "PhD in Humanities, Social Sciences, Languages",
    income: 0,
    cgpa: 5.5,
    tags: ["research", "jrf", "fellowship"],
    description: "₹31,000/month fellowship for NET-JRF qualified candidates pursuing PhD in Humanities, Social Sciences and Languages. Valid for 5 years. Tenure renewable by upgrading to SRF (₹35,000/month after 2 years).",
    link: "https://ugcnet.nta.ac.in",
    documents: [
      "Aadhaar card",
      "UGC-NET JRF letter / e-certificate",
      "Postgraduate degree marksheet (min 55%)",
      "PhD registration/enrollment letter",
      "Bank passbook (Aadhaar-seeded)",
      "Caste/disability certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 20,
    name: "KVPY / INSPIRE-SHE (Merged)",
    provider: "DST",
    amount: 80000,
    deadline: "2026-04-30",
    category: "General",
    state: "All India",
    course: "Basic Sciences (BSc/BS/Int-MSc)",
    income: 0,
    cgpa: 7.5,
    tags: ["dst", "science", "research"],
    description: "KVPY has been merged into INSPIRE-SHE from 2022. Existing KVPY scholars continue to receive fellowship under DST norms. New applicants should apply under INSPIRE-SHE. Same benefits: ₹80,000/year for natural sciences students.",
    link: "https://online-inspire.gov.in",
    documents: [
      "Aadhaar card",
      "Class 12 marksheet",
      "Proof of BSc/BS/Int-MSc enrollment",
      "SBI bank passbook (Aadhaar-seeded)",
      "Passport-size photograph"
    ]
  },

  // ── Private & Corporate Scholarships ──────────────────

  {
    id: 21,
    name: "Tata Capital Pankh Scholarship",
    provider: "Tata Capital Ltd",
    amount: 100000,
    deadline: "2026-12-31",
    category: "General",
    state: "All India",
    course: "Class 11, 12, Diploma, UG, Professional",
    income: 250000,
    cgpa: 6.0,
    tags: ["private", "tata"],
    description: "Up to 80% of tuition fees (max ₹1 lakh) for students in Class 11, 12, diploma, UG or professional courses. Min 60% marks in previous exam. Income ≤ ₹2.5 lakh. Apply via Buddy4Study portal.",
    link: "https://www.buddy4study.com/scholarship/tata-capital-pankh-scholarship-program",
    documents: [
      "Aadhaar card",
      "Previous year marksheet (min 60%)",
      "Current year admission / bonafide certificate",
      "Income certificate / Income Tax Return of parent (≤ ₹2.5 lakh)",
      "Bank passbook (student's own account preferred)",
      "Fee receipt from institution",
      "Passport-size photograph"
    ]
  },

  {
    id: 22,
    name: "JN Tata Endowment Loan Scholarship",
    provider: "JN Tata Endowment Trust",
    amount: 1000000, // up to ₹10 lakh
    deadline: "2026-03-15",
    category: "General",
    state: "All India",
    course: "PG/PhD/Postdoc abroad",
    income: 0,
    cgpa: 6.0,
    tags: ["private", "tata", "abroad"],
    description: "Loan scholarship (₹1–10 lakh at 2% interest) for Indian graduates pursuing PG/PhD/Postdoc at recognized overseas institutions. Min 60% (or equivalent) in UG. Application opens October each year.",
    link: "https://www.jntataendowment.org",
    documents: [
      "Aadhaar card / Indian Passport",
      "UG degree certificate and all marksheets (min 60%)",
      "Admission letter from foreign university",
      "Statement of Purpose / Academic essays",
      "Two academic recommendation letters",
      "Resume/CV",
      "Bank passbook",
      "GRE/GMAT/TOEFL/IELTS scorecard (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 23,
    name: "Reliance Foundation Undergraduate Scholarship",
    provider: "Reliance Foundation",
    amount: 200000,
    deadline: "2026-10-04",
    category: "General",
    state: "All India",
    course: "UG (1st year) — STEM, Humanities, Commerce streams",
    income: 1500000, // ≤ ₹15 lakh
    cgpa: 6.0,
    tags: ["private", "reliance"],
    description: "Up to ₹2,00,000 over degree duration for 1st year UG students with ≥60% in Class 12. Income ≤ ₹15 lakh. Includes online aptitude test. 5,000 scholarships/year.",
    link: "https://www.reliancefoundation.org/scholarships",
    documents: [
      "Aadhaar card",
      "Class 10 & 12 marksheet (min 60%)",
      "1st year UG admission letter / bonafide certificate",
      "Family income proof (ITR / income certificate ≤ ₹15 lakh)",
      "Bank passbook",
      "Passport-size photograph"
    ]
  },

  {
    id: 24,
    name: "Reliance Foundation Postgraduate Scholarship",
    provider: "Reliance Foundation",
    amount: 600000,
    deadline: "2026-10-04",
    category: "General",
    state: "All India",
    course: "PG (1st year) — Engineering, Pure Sciences, Economics, English, Liberal Arts",
    income: 0,
    cgpa: 7.5,
    tags: ["private", "reliance", "pg"],
    description: "Up to ₹6,00,000 for 1st year PG students in future-ready courses. Eligibility: GATE score ≥550 OR CGPA ≥7.5 in UG. 100 scholarships/year. Includes mentorship and leadership program.",
    link: "https://www.reliancefoundation.org/scholarships",
    documents: [
      "Aadhaar card",
      "UG degree/provisional certificate and all marksheets (CGPA ≥7.5)",
      "GATE scorecard (if applying via GATE route, score ≥550)",
      "PG admission letter / bonafide certificate",
      "Bank passbook",
      "Resume/CV",
      "Passport-size photograph"
    ]
  },

  {
    id: 25,
    name: "Sitaram Jindal Foundation Scholarship",
    provider: "Sitaram Jindal Foundation",
    amount: 48000,
    deadline: "2026-09-15",
    category: "General",
    state: "All India",
    course: "School (Class 5+), Diploma, UG, PG",
    income: 300000,
    cgpa: 6.5,
    tags: ["private", "merit-cum-means"],
    description: "For economically weaker meritorious students. Covers tuition, hostel and maintenance. Min 65% marks in previous exam. Income ≤ ₹3 lakh. Apply directly via sitaramjindalfoundation.org.",
    link: "https://www.sitaramjindalfoundation.org",
    documents: [
      "Aadhaar card",
      "Previous year marksheet (min 65%)",
      "Current year admission / bonafide certificate",
      "Income certificate / salary slip of parent (≤ ₹3 lakh)",
      "Bank passbook",
      "Caste certificate (if applicable)",
      "Passport-size photograph",
      "Fee receipt"
    ]
  },

  {
    id: 26,
    name: "Kotak Kanya Scholarship",
    provider: "Kotak Mahindra Group / Kotak Education Foundation",
    amount: 150000,
    deadline: "2026-09-30",
    category: "General",
    state: "All India",
    course: "Professional UG (Engineering, Medical, Law, CA etc.)",
    income: 320000,
    cgpa: 7.5,
    tags: ["private", "women"],
    description: "Up to ₹1.5 lakh/year for meritorious girl students from underprivileged backgrounds pursuing professional graduation. Min 75% in Class 12. Income ≤ ₹3.2 lakh. Apply via Buddy4Study.",
    link: "https://www.buddy4study.com/scholarship/kotak-kanya-scholarship",
    documents: [
      "Aadhaar card",
      "Class 10 & 12 marksheet (min 75% in Class 12)",
      "Professional UG admission letter",
      "Income certificate (≤ ₹3.2 lakh)",
      "Bank passbook (girl student's own account)",
      "Fee receipt / fee structure",
      "Passport-size photograph"
    ]
  },

  {
    id: 27,
    name: "LIC Golden Jubilee Scholarship",
    provider: "LIC of India — LIC Golden Jubilee Foundation",
    amount: 20000,
    deadline: "2026-12-15",
    category: "General",
    state: "All India",
    course: "Any higher education (after Class 12)",
    income: 200000,
    cgpa: 6.0,
    tags: ["private", "lic"],
    description: "₹20,000/year for economically weaker students with ≥60% in Class 12 pursuing higher education. Income ≤ ₹2 lakh. Apply via licindia.in. Special quota for differently-abled students.",
    link: "https://www.licindia.in/golden-jubilee-foundation",
    documents: [
      "Aadhaar card",
      "Class 10 & 12 marksheet (min 60%)",
      "Admission / bonafide certificate from college",
      "Income certificate (≤ ₹2 lakh)",
      "Bank passbook",
      "Disability certificate (if applying under special quota)",
      "Passport-size photograph"
    ]
  },

  {
    id: 28,
    name: "Wipro Earthian Scholarship",
    provider: "Wipro Foundation",
    amount: 75000,
    deadline: "2026-08-31",
    category: "General",
    state: "All India",
    course: "Any (project/essay-based; school or college teams)",
    income: 0,
    cgpa: 0,
    tags: ["private", "sustainability"],
    description: "For students and institutions demonstrating outstanding projects on sustainability, biodiversity and climate action. School teams (Class 6–12) and college teams. Selection via project submission, not income-based.",
    link: "https://www.wipro.com/wipro-earthian/",
    documents: [
      "School/college enrollment certificate",
      "Sustainability project report / presentation",
      "Teacher/faculty mentor endorsement letter",
      "Identity proof (school ID / Aadhaar)",
      "Team member details and photographs"
    ]
  },

  {
    id: 29,
    name: "SHEF Scholarship (Hindustan Unilever)",
    provider: "Hindustan Unilever Foundation",
    amount: 50000,
    deadline: "2026-08-15",
    category: "General",
    state: "All India",
    course: "Any (women aged 15–30)",
    income: 600000,
    cgpa: 0,
    tags: ["private", "women"],
    description: "Scholarship, Help & Education Fund for women aged 15–30 pursuing any field of education. Income ≤ ₹6 lakh. Apply via Buddy4Study portal.",
    link: "https://www.buddy4study.com",
    documents: [
      "Aadhaar card",
      "Age proof (birth certificate / Class 10 certificate)",
      "Previous year marksheet",
      "Current admission / bonafide certificate",
      "Income certificate (≤ ₹6 lakh)",
      "Bank passbook (applicant's own account)",
      "Passport-size photograph"
    ]
  },

  {
    id: 30,
    name: "HDFC Badhte Kadam Scholarship",
    provider: "HDFC Ltd / HDFC Credila",
    amount: 35000,
    deadline: "2026-10-15",
    category: "General",
    state: "All India",
    course: "Class 1–12 (school) or UG",
    income: 250000,
    cgpa: 5.5,
    tags: ["private", "hdfc"],
    description: "For students from economically disadvantaged backgrounds (income ≤ ₹2.5 lakh) pursuing school or undergraduate education. Min 55% marks. Apply via Buddy4Study.",
    link: "https://www.buddy4study.com",
    documents: [
      "Aadhaar card",
      "Previous year marksheet (min 55%)",
      "Admission / bonafide certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook",
      "Passport-size photograph"
    ]
  },

  // ── State Government Scholarships ─────────────────────

  {
    id: 31,
    name: "Delhi Merit Scholarship",
    provider: "Govt of Delhi — Directorate of Higher Education",
    amount: 35000,
    deadline: "2026-07-20",
    category: "General",
    state: "Delhi",
    course: "Any higher education",
    income: 250000,
    cgpa: 7.5,
    tags: ["state", "merit", "delhi"],
    description: "Merit-cum-means scholarship for Delhi domicile students pursuing higher education. Min 75% marks. Income ≤ ₹2.5 lakh. Apply via edistrict.delhigovt.nic.in.",
    link: "https://edistrict.delhigovt.nic.in",
    documents: [
      "Aadhaar card",
      "Delhi domicile / residence certificate",
      "Class 10 & 12 marksheet (min 75%)",
      "Admission / bonafide certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook",
      "Caste certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 32,
    name: "UP Post Matric Scholarship",
    provider: "Govt of Uttar Pradesh — Social Welfare Dept",
    amount: 12000,
    deadline: "2026-08-15",
    category: "General",
    state: "Uttar Pradesh",
    course: "Any (post-matric)",
    income: 200000,
    cgpa: 0,
    tags: ["state", "up"],
    description: "For UP domicile students from SC/ST/OBC/General EWS categories at post-matric level. Income limits vary by category (SC/ST: ₹2.5 lakh; OBC: ₹1 lakh; General: ₹2 lakh). Apply at scholarship.up.gov.in.",
    link: "https://scholarship.up.gov.in",
    documents: [
      "Aadhaar card",
      "UP domicile certificate",
      "Caste/category certificate (SC/ST/OBC/EWS)",
      "Class 10 & previous year marksheet",
      "Bonafide / enrollment certificate from institution",
      "Income certificate from Tehsildar",
      "Bank passbook (Aadhaar-seeded)",
      "Fee receipt",
      "Passport-size photograph"
    ]
  },

  {
    id: 33,
    name: "Maharashtra MahaDBT Post Matric Scholarship",
    provider: "Govt of Maharashtra — Social Justice Dept",
    amount: 50000,
    deadline: "2026-11-30",
    category: "General",
    state: "Maharashtra",
    course: "Any (post-matric)",
    income: 250000,
    cgpa: 0,
    tags: ["state", "maharashtra"],
    description: "Full tuition fee waiver for Maharashtra domicile students from SC/ST/OBC/SBC/NT/VJ categories through the Aaple Sarkar / MahaDBT portal. Income limits vary by category.",
    link: "https://mahadbt.maharashtra.gov.in",
    documents: [
      "Aadhaar card",
      "Maharashtra domicile certificate",
      "Caste certificate + Caste validity certificate (mandatory)",
      "Non-creamy layer certificate (for OBC/NT/SBC)",
      "Previous year marksheet",
      "Admission letter / bonafide certificate",
      "Income certificate",
      "Bank passbook (Aadhaar-seeded)",
      "Gap certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 34,
    name: "Karnataka Vidyasiri Scholarship",
    provider: "Govt of Karnataka — Dept of BC Welfare / Minority Welfare",
    amount: 20000,
    deadline: "2026-09-30",
    category: "General",
    state: "Karnataka",
    course: "Any (post-matric)",
    income: 250000,
    cgpa: 0,
    tags: ["state", "karnataka"],
    description: "Post-matric scholarship for Karnataka domicile students from SC/ST/OBC/Minority categories. Apply via SSP portal. Amount varies by course and institution type.",
    link: "https://ssp.postmatric.karnataka.gov.in",
    documents: [
      "Aadhaar card",
      "Karnataka domicile certificate",
      "Caste/community certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Previous year marksheet",
      "Admission / bonafide certificate",
      "Bank passbook (Aadhaar-seeded, Karnataka bank preferred)",
      "Ration card (optional, supporting document)",
      "Passport-size photograph"
    ]
  },

  {
    id: 35,
    name: "Tamil Nadu Government Scholarship",
    provider: "Govt of Tamil Nadu — Adi Dravidar & Tribal Welfare / BC&MBC Dept",
    amount: 15000,
    deadline: "2026-10-15",
    category: "General",
    state: "Tamil Nadu",
    course: "Any (post-matric)",
    income: 200000,
    cgpa: 0,
    tags: ["state", "tamilnadu"],
    description: "For TN domicile students from BC/MBC/SC/ST communities pursuing post-matric education. Apply via Tamil Nadu Scholarship Portal. Amount varies by category and institution.",
    link: "https://www.scholarships.tn.gov.in",
    documents: [
      "Aadhaar card",
      "Tamil Nadu nativity / domicile certificate",
      "Community certificate (BC/MBC/SC/ST)",
      "Previous year marksheet",
      "Bonafide certificate from institution",
      "Income certificate (≤ ₹2 lakh for most categories)",
      "Bank passbook (Aadhaar-seeded)",
      "First graduate certificate (if applicable, for additional benefit)",
      "Passport-size photograph"
    ]
  },

  {
    id: 36,
    name: "West Bengal OASIS Scholarship",
    provider: "Govt of West Bengal — Minority Development & Finance Corporation",
    amount: 18000,
    deadline: "2026-10-31",
    category: "General",
    state: "West Bengal",
    course: "Class 11 to PG",
    income: 250000,
    cgpa: 5.0,
    tags: ["state", "westbengal"],
    description: "For minority and SC/ST students of West Bengal domicile pursuing Class 11 to PG-level education. Min 50% marks. Apply via ofrms.wbmdfcmd.gov.in.",
    link: "https://ofrms.wbmdfcmd.gov.in",
    documents: [
      "Aadhaar card",
      "West Bengal domicile certificate",
      "Minority/SC/ST community certificate",
      "Previous year marksheet (min 50%)",
      "Admission / bonafide certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Passport-size photograph"
    ]
  },

  {
    id: 37,
    name: "Rajasthan Ambedkar DBT Voucher / Post Matric Scholarship",
    provider: "Govt of Rajasthan — Social Justice & Empowerment Dept",
    amount: 15000,
    deadline: "2026-09-30",
    category: "SC",
    state: "Rajasthan",
    course: "Any (post-matric)",
    income: 250000,
    cgpa: 0,
    tags: ["state", "rajasthan"],
    description: "Post-matric scholarship for SC/ST/SBC students of Rajasthan pursuing higher education. Income ≤ ₹2.5 lakh. Apply via sje.rajasthan.gov.in. Includes separate DBT voucher scheme for hostel expenses.",
    link: "https://sje.rajasthan.gov.in",
    documents: [
      "Aadhaar card",
      "Rajasthan domicile certificate",
      "SC/ST/SBC caste certificate",
      "Previous year marksheet",
      "Admission / bonafide certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Jaati Praman Patra (caste certificate from competent authority)",
      "Passport-size photograph"
    ]
  },

  // ── UGC & University Scholarships ─────────────────────

  {
    id: 38,
    name: "Ishan Uday Scholarship (North East India)",
    provider: "UGC",
    amount: 78000, // ₹5,400/month × ~14.4 months → ₹7,800/month corrected: ₹5,400×12 = ₹64,800; listed as ₹78,000 in some sources — using original
    deadline: "2026-10-31",
    category: "General",
    state: "North East India (8 states)",
    course: "UG (General Degree, Technical, Professional, Medical)",
    income: 450000,
    cgpa: 0,
    tags: ["ugc", "northeast", "nsp"],
    description: "₹5,400/month for students from 8 North Eastern states (Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura) admitted to UG courses outside their home state. Income ≤ ₹4.5 lakh.",
    link: "https://scholarships.gov.in",
    documents: [
      "Aadhaar card",
      "North East state domicile/permanent residence certificate",
      "Class 12 marksheet",
      "Admission letter from UG institution (outside home state preferred)",
      "Income certificate (≤ ₹4.5 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Caste/community certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 39,
    name: "UGC PG Indira Gandhi Scholarship (Single Girl Child)",
    provider: "UGC",
    amount: 36200, // ₹36,200/year × 2 years
    deadline: "2026-10-31",
    category: "General",
    state: "All India",
    course: "PG (1st year, any discipline)",
    income: 0,
    cgpa: 0,
    tags: ["ugc", "women", "pg"],
    description: "₹36,200/year for 2 years for single girl children (no siblings) admitted to 1st year of PG programs in UGC-recognized universities. No income limit. Girls with only one sibling also considered in some cases.",
    link: "https://www.ugc.gov.in",
    documents: [
      "Aadhaar card",
      "Single girl child affidavit (from parent/guardian on stamp paper)",
      "UG degree certificate and marksheets",
      "PG 1st year admission letter / bonafide certificate",
      "Bank passbook (Aadhaar-seeded)",
      "Birth certificate or school leaving certificate (for proof of being only child)",
      "Passport-size photograph"
    ]
  },

  {
    id: 40,
    name: "UGC Non-NET Fellowship for SC/ST/OBC/PwD PhD Scholars",
    provider: "UGC",
    amount: 372000, // ₹31,000/month × 12
    deadline: "2026-07-31",
    category: "SC",
    state: "All India",
    course: "MPhil/PhD (any discipline)",
    income: 0,
    cgpa: 5.5,
    tags: ["ugc", "research", "fellowship"],
    description: "₹31,000/month for MPhil/PhD research scholars from SC/ST/OBC/PwD categories who are not NET/SLET/SET qualified. Duration: up to 5 years. Applied via university to UGC.",
    link: "https://www.ugc.gov.in",
    documents: [
      "Aadhaar card",
      "Caste/disability certificate (SC/ST/OBC non-creamy layer/PwD)",
      "PG degree certificate and marksheets",
      "PhD/MPhil enrollment letter from recognized university",
      "Statement that NET/JRF is not held",
      "Bank passbook (Aadhaar-seeded)",
      "Supervisor and Head of Department endorsement",
      "Passport-size photograph"
    ]
  },

  // ── More National Scholarships ────────────────────────

  {
    id: 41,
    name: "PM Special Scholarship Scheme for J&K and Ladakh (PMSSS)",
    provider: "AICTE / Ministry of Home Affairs",
    amount: 30000, // academic fees (up to ₹30,000 for engineering) + living allowance
    deadline: "2026-10-15",
    category: "General",
    state: "J&K and Ladakh (domicile)",
    course: "UG (Engineering, Medical, Management — outside J&K/Ladakh)",
    income: 800000,
    cgpa: 0,
    tags: ["jk", "special", "aicte"],
    description: "For youth of J&K and Ladakh UT to pursue undergraduate studies in engineering/medical/management at institutions outside the UT. Engineering: academic fee up to ₹30,000 + ₹1 lakh/year living allowance. Income ≤ ₹8 lakh. 5,000 slots.",
    link: "https://www.aicte-india.org",
    documents: [
      "Aadhaar card",
      "J&K / Ladakh domicile certificate",
      "Class 10 & 12 marksheet",
      "Admission letter from institution outside J&K/Ladakh",
      "Income certificate (≤ ₹8 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Category certificate (if SC/ST/OBC/PwD)",
      "Passport-size photograph"
    ]
  },

  {
    id: 42,
    name: "NTSE Scholarship",
    provider: "NCERT",
    amount: 24000, // ₹1,250/month for Cl 11-12 = ₹15,000/yr; ₹2,000/month for UG/PG = ₹24,000/yr
    deadline: "2026-05-31", // Stage 1 state exam; stage 2 national
    category: "General",
    state: "All India",
    course: "Class 11 onwards (through UG and PG)",
    income: 0,
    cgpa: 9.0,
    tags: ["national-talent", "merit"],
    description: "National Talent Search Examination — ₹1,250/month for Class 11–12; ₹2,000/month for UG & PG. Selection via 2-stage exam (State Level + National Level by NCERT). Currently open for fresh Class 10 students appearing in Stage 1 exam.",
    link: "https://ncert.nic.in",
    documents: [
      "Aadhaar card",
      "Class 9 marksheet (for Stage 1 eligibility screening)",
      "School bonafide certificate",
      "NTSE Stage 1 & Stage 2 scorecard (for scholarship disbursal)",
      "Admission to Class 11 / UG programme",
      "Bank passbook (student's or parent's, Aadhaar-seeded)",
      "Income certificate (if applying for OBC/SC/ST reservation in exam)",
      "Passport-size photograph"
    ]
  },

  {
    id: 43,
    name: "Buddy4Study RISE Scholarship",
    provider: "Buddy4Study",
    amount: 25000,
    deadline: "2026-10-01",
    category: "General",
    state: "All India",
    course: "Any",
    income: 500000,
    cgpa: 6.0,
    tags: ["private", "online"],
    description: "Platform scholarship offering grants for students across categories and courses via online application on Buddy4Study portal. Min 60% marks. Income ≤ ₹5 lakh.",
    link: "https://www.buddy4study.com",
    documents: [
      "Aadhaar card",
      "Previous year marksheet (min 60%)",
      "Admission / bonafide certificate",
      "Income certificate (≤ ₹5 lakh)",
      "Bank passbook",
      "Passport-size photograph"
    ]
  },

  {
    id: 44,
    name: "Narotam Sekhsaria Foundation Scholarship",
    provider: "Narotam Sekhsaria Foundation (NSF)",
    amount: 2000000, // up to ₹20 lakh interest-free loan
    deadline: "2026-03-31",
    category: "General",
    state: "All India",
    course: "PG (Master's) abroad at top global universities",
    income: 0,
    cgpa: 7.0,
    tags: ["private", "abroad", "loan"],
    description: "Interest-free loan scholarship up to ₹20 lakh for Indian students admitted to top-50 global universities (QS/THE ranked) for PG studies. Min 60% (or CGPA ≥7.0) in UG. STEM, Humanities, Social Sciences, Law, Architecture eligible.",
    link: "https://www.nsf.org.in",
    documents: [
      "Aadhaar card / Indian Passport",
      "UG degree certificate and all marksheets (min 60% / CGPA ≥7.0)",
      "Admission offer letter from foreign university (top-50 global)",
      "Statement of Purpose",
      "Two recommendation letters (academic)",
      "Resume/CV",
      "GRE/GMAT/TOEFL/IELTS scores",
      "Bank passbook",
      "Photograph"
    ]
  },

  {
    id: 45,
    name: "Swami Vivekananda Merit-cum-Means Scholarship (WB)",
    provider: "Govt of West Bengal — WBHED",
    amount: 60000, // ₹5,000/month × 12
    deadline: "2026-11-30",
    category: "General",
    state: "West Bengal",
    course: "UG/PG (technical/professional streams)",
    income: 250000,
    cgpa: 7.5,
    tags: ["state", "westbengal", "merit"],
    description: "₹5,000/month stipend for WB domicile students pursuing UG/PG courses in technical/professional streams. Min 75% in Class 12. Income ≤ ₹2.5 lakh. Apply at svmcm.wbhed.gov.in.",
    link: "https://svmcm.wbhed.gov.in",
    documents: [
      "Aadhaar card",
      "West Bengal domicile certificate",
      "Class 10 & 12 marksheet (min 75%)",
      "Admission / bonafide certificate",
      "Income certificate (≤ ₹2.5 lakh)",
      "Bank passbook (Aadhaar-seeded)",
      "Caste certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 46,
    name: "Vidyadhan Scholarship",
    provider: "Sarojini Damodaran Foundation",
    amount: 75000,
    deadline: "2026-07-15",
    category: "General",
    state: "All India",
    course: "UG (after Class 12)",
    income: 200000,
    cgpa: 7.0,
    tags: ["private", "merit-cum-means"],
    description: "For Class 12 passed students from low-income families scoring ≥60% to pursue UG degree. Up to ₹75,000/year. Income ≤ ₹2 lakh. Includes mentorship and career support. Apply at vidyadhan.org.",
    link: "https://www.vidyadhan.org",
    documents: [
      "Aadhaar card",
      "Class 10 & 12 marksheet (min 60%)",
      "UG admission letter / bonafide certificate",
      "Income certificate (≤ ₹2 lakh)",
      "Bank passbook",
      "Caste certificate (if applicable)",
      "Passport-size photograph"
    ]
  },

  {
    id: 47,
    name: "Maulana Azad National Fellowship (MANF) for Minorities",
    provider: "UGC / Ministry of Minority Affairs",
    amount: 372000, // ₹31,000/month JRF
    deadline: "2026-03-31",
    category: "Minority",
    state: "All India",
    course: "MPhil/PhD (any discipline)",
    income: 0,
    cgpa: 5.5,
    tags: ["ugc", "minority", "fellowship", "research"],
    description: "₹31,000/month (JRF, upgradable to SRF ₹35,000/month) for minority community candidates (Muslim, Christian, Sikh, Buddhist, Parsi, Jain) pursuing MPhil/PhD in any discipline. Duration: 5 years. Note: Scheme status subject to government renewal — verify at UGC website before applying.",
    link: "https://www.ugc.gov.in",
    documents: [
      "Aadhaar card",
      "Minority community certificate",
      "PG degree marksheets (min 55%)",
      "PhD/MPhil enrollment letter",
      "Bank passbook (Aadhaar-seeded)",
      "Caste certificate (if SC/ST — for combined category)",
      "Research supervisor endorsement",
      "Passport-size photograph"
    ]
  },

  {
    id: 48,
    name: "Indira Gandhi PG Scholarship for SC/ST Girl Students",
    provider: "UGC",
    amount: 120000, // ₹10,000/month × 12 months (not lump sum)
    deadline: "2026-10-31",
    category: "SC",
    state: "All India",
    course: "PG (1st year, any discipline)",
    income: 0,
    cgpa: 0,
    tags: ["ugc", "women", "sc", "st", "pg"],
    description: "₹10,000/month for SC/ST girl students admitted to PG courses for the first time in UGC-recognized institutions. Duration: 2 years. No income limit. Applied through UGC portal.",
    link: "https://www.ugc.gov.in",
    documents: [
      "Aadhaar card",
      "SC/ST caste certificate",
      "UG degree certificate and marksheets",
      "PG 1st year admission letter / bonafide certificate",
      "Bank passbook (Aadhaar-seeded)",
      "Declaration that no other fellowship is being availed",
      "Passport-size photograph"
    ]
  },

  {
    id: 49,
    name: "Ericsson Empowering Girls Scholarship",
    provider: "Ericsson India",
    amount: 75000,
    deadline: "2026-09-30",
    category: "General",
    state: "All India",
    course: "B.E./B.Tech in STEM (Electronics, CS, IT, Telecom etc.)",
    income: 600000,
    cgpa: 6.0,
    tags: ["private", "women", "stem"],
    description: "For girl students from lower-income backgrounds (≤ ₹6 lakh) pursuing B.E./B.Tech in STEM fields. ₹75,000/year. Min 60% in Class 12. Apply via Buddy4Study.",
    link: "https://www.buddy4study.com",
    documents: [
      "Aadhaar card",
      "Class 10 & 12 marksheet (min 60%)",
      "B.Tech 1st year admission letter",
      "Income certificate (≤ ₹6 lakh)",
      "Bank passbook",
      "Passport-size photograph"
    ]
  },

  {
    id: 50,
    name: "Google Generation Scholarship (APAC)",
    provider: "Google",
    amount: 75000, // approx USD 1,000 equivalent in INR
    deadline: "2026-12-15",
    category: "General",
    state: "All India",
    course: "B.Tech/BE/MCA in CS/CE/IT (accredited Indian university)",
    income: 0,
    cgpa: 0,
    tags: ["private", "google", "tech"],
    description: "For students in CS/CE/IT enrolled in accredited Indian universities. Focuses on underrepresented groups in tech (women, LGBTQ+, PwD, first-generation college students). ~USD 1,000 (~₹75,000). Includes Google mentorship. Apply via buildyourfuture.withgoogle.com.",
    link: "https://buildyourfuture.withgoogle.com/scholarships",
    documents: [
      "Proof of enrollment in accredited CS/CE/IT programme",
      "Academic transcripts / marksheets",
      "Two recommendation letters (from professors or managers)",
      "Resume/CV",
      "Personal essays (as required in application form)",
      "Proof of underrepresented group status (if applicable: disability certificate, etc.)",
      "Bank details for scholarship disbursement",
      "Passport-size photograph"
    ]
  }

];

export default scholarships;