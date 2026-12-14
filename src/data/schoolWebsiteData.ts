export const WEBSITE_SCHOOL_INFO = {
  name: "Surya Valley Sr. Sec. Public School",
  shortName: "Surya Valley",
  established: "2008",
  affiliationNo: "CBSE/RAJ/1730942",
  session: "2026–27",
  address: "Sector 4, Vaishali Nagar, Jaipur, Rajasthan 302021",
  phone: "+91 141 235 8490",
  whatsapp: "919829054321",
  email: "office@suryavalley.edu.in",
  timings: "Mon – Sat: 8:00 AM – 2:00 PM",
  smartAppUrl: "https://surya-valley-school-app.vercel.app",
};

export const LIVE_ANNOUNCEMENTS = [
  "ADMISSIONS OPEN FOR SESSION 2026–27 (LKG TO CLASS 12)",
  "PRE-BOARD & ANNUAL EXAM DATESHEET RELEASED IN EXAMINATION CENTER",
  "DECEMBER MONTHLY FEE DUE DATE: 10 DEC 2026 — PAY VIA SMART SCHOOL APP",
  "ANNUAL SPORTS MEET & SCIENCE EXHIBITION ON 18 DEC 2026 AT JAIPUR CAMPUS",
];

export const SCHOOL_TRUST_STATS = [
  { value: "18+", label: "Years of Excellence", sub: "Est. 2008, Jaipur" },
  { value: "1,850+", label: "Happy Students", sub: "LKG to Class 12" },
  { value: "100%", label: "CBSE Board Result", sub: "10 Years Running" },
  { value: "85+", label: "Qualified Faculty", sub: "1:22 Mentor Ratio" },
];

export interface CampusPhotoItem {
  id: string;
  title: string;
  category: "Campus" | "Academics" | "Labs" | "Celebrations";
  caption: string;
  image: string;
}

export const CAMPUS_PHOTO_CAROUSEL: CampusPhotoItem[] = [
  {
    id: "campus-main",
    title: "Vaishali Nagar Smart Campus",
    category: "Campus",
    caption: "2-acre CCTV-monitored academic block with airy classrooms and green courtyard.",
    image:
      "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "smart-class",
    title: "Interactive Digital Classrooms",
    category: "Academics",
    caption: "Concept-driven NCERT teaching with visual smart boards and personal attention.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "robotics-lab",
    title: "Atal Tinkering & Robotics Lab",
    category: "Labs",
    caption: "Hands-on 3D printing, STEM kits, and electronics prototyping for Classes 6–12.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "annual-day",
    title: "Annual Day Mahotsav 'Udaan'",
    category: "Celebrations",
    caption: "Grand stage performances celebrating Rajasthani folk heritage, music, and drama.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "library",
    title: "8,000+ Volume Central Library",
    category: "Campus",
    caption: "Quiet reading sanctuary stocked with reference books, journals, and Olympiad guides.",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "computer-lab",
    title: "Modern Computer & Coding Wing",
    category: "Labs",
    caption: "Dedicated 1:1 workstations teaching Python, Scratch, and CBSE IT Code 402.",
    image:
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "cultural-fest",
    title: "Republic Day & Cultural Parades",
    category: "Celebrations",
    caption: "Flag hoisting, march past, and patriotic showcases graced by distinguished guests.",
    image:
      "https://images.unsplash.com/photo-1444623151656-030273ddb785?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "mentorship",
    title: "Group Projects & Olympiad Prep",
    category: "Academics",
    caption: "Collaborative problem-solving circles mentored by senior subject heads.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80",
  },
];

export const PRINCIPAL_MESSAGE = {
  name: "Dr. Rajendra Kumar Sharma",
  designation: "Principal • M.Sc., M.Ed., Ph.D. (22+ Years in CBSE Leadership)",
  quote:
    "True education blends strong Indian sanskar with modern scientific curiosity. At Surya Valley, every child is known by name, mentored personally, and kept connected with parents through complete digital transparency.",
  highlights: [
    "Daily 10:00 AM Auto-Absent WhatsApp Alert to Parents",
    "Weekly Doubt-Clearing & Zero-Tuition CBSE Board Prep",
    "Safe CCTV Campus with Verified Staff & GPS Buses",
  ],
  campusPhoto:
    "https://images.unsplash.com/photo-1503676685182-2531a01b5b5c?auto=format&fit=crop&w=900&q=80",
};

export const BOARD_TOPPERS = [
  { name: "Kavya Khandelwal", stream: "Class 12 Science", score: "97.6%", badge: "School Topper" },
  { name: "Rohan Singh Rathore", stream: "Class 12 Commerce", score: "96.8%", badge: "District Merit" },
  { name: "Ananya Agarwal", stream: "Class 10 CBSE", score: "98.2%", badge: "100 in Maths" },
  { name: "Devansh Pareek", stream: "Class 10 CBSE", score: "96.4%", badge: "Olympiad Gold" },
];

export const PARENT_TESTIMONIALS = [
  {
    parent: "Mrs. Sunita Sharma",
    child: "Mother of Aarav (Class 5-A)",
    text: "Subah attendance mark hote hi phone par update aa jata hai aur teachers har bachhe par personal dhyan dete hain. Best school in Vaishali Nagar.",
  },
  {
    parent: "Mr. Vivek Agarwal",
    child: "Father of Ananya (Class 10)",
    text: "Bina kisi bahar ki coaching ke meri beti ke 98.2% aaye. School ki pre-board test series aur discipline sach mein kamaal ka hai.",
  },
  {
    parent: "Mrs. Pooja Rathore",
    child: "Mother of Kabir (Class 8-B)",
    text: "Padhai ke saath robotics, sports aur 26 Jan / Annual Day ke programs se bacche ka stage confidence bahut badh gaya hai.",
  },
];

export const CBSE_DISCLOSURE_ITEMS = [
  { label: "Name of School", value: "Surya Valley Sr. Sec. Public School, Jaipur" },
  { label: "CBSE Affiliation No.", value: "CBSE/RAJ/1730942 (Valid till March 2030)" },
  { label: "School Code", value: "10847 • Jaipur Region" },
  { label: "Building & Fire Safety NOC", value: "Verified by Nagar Nigam Jaipur (2026–27)" },
  { label: "Safe Drinking Water & Sanitation", value: "RO Plant + Certified Hygiene Audit" },
  { label: "Academic Calendar & Fee Policy", value: "100% Transparent — Zero Hidden Charges" },
];

export interface WheelSlice {
  id: string;
  tag: string;
  title: string;
  shortLabel: string;
  highlight: string;
  description: string;
  bullets: string[];
  accentBg: string;
  image: string;
}

export const CAMPUS_WHEEL_SLICES: WheelSlice[] = [
  {
    id: "chief-guests",
    tag: "CULTURE & PRIDE",
    title: "Chief Guests & Grand Celebrations",
    shortLabel: "Chief Guests",
    highlight: "26 Jan • 15 Aug • Janmashtami",
    description:
      "Every national festival and cultural celebration is graced by IAS officers, educators, defense veterans, and community leaders who inspire our students.",
    bullets: [
      "26 Jan Republic Day Parade & Cultural March",
      "15 Aug Independence Day Flag Hoisting",
      "Janmashtami Jhanki & Annual Day Mahotsav",
    ],
    accentBg: "from-amber-600 to-rose-700",
    image:
      "https://images.unsplash.com/photo-1444623151656-030273ddb785?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "achievements",
    tag: "EXCELLENCE RECORD",
    title: "Academic & Board Achievements",
    shortLabel: "Achievements",
    highlight: "100% CBSE Board Result",
    description:
      "Consistent 100% pass record in CBSE Class 10 & 12 with 42+ students scoring above 95% and national medals in Science & Maths Olympiads.",
    bullets: [
      "District Merit Holders in Class 12 Science & Commerce",
      "18 National Olympiad Gold Medals (2025–26)",
      "Best Emerging School Award — Jaipur Zone",
    ],
    accentBg: "from-yellow-600 to-amber-700",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "activities",
    tag: "HOLISTIC GROWTH",
    title: "Co-Curricular & Student Clubs",
    shortLabel: "Activities",
    highlight: "12+ Active Student Clubs",
    description:
      "Beyond textbooks: Robotics, English Debate, Rajasthani Folk Dance, Classical Music, Vedic Maths, and Fine Arts nurture confident young leaders.",
    bullets: [
      "Atal Tinkering & Robotics Innovation Club",
      "Inter-School Debate, Quiz & MUN Society",
      "Classical Music, Kathak & Fine Arts Studio",
    ],
    accentBg: "from-rose-700 to-red-900",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sports-trips",
    tag: "OUTDOOR SPIRIT",
    title: "Sports Arena & Educational Trips",
    shortLabel: "Games & Trips",
    highlight: "2-Acre Ground + Annual Tours",
    description:
      "Dedicated coaching in Cricket, Basketball, Athletics, Yoga & Chess, paired with annual educational excursions across Jaipur and Rajasthan.",
    bullets: [
      "Annual Jaipur Science Park & Planetarium Visit",
      "Nahargarh Heritage Trek & Nature Camp",
      "State-Level Cricket, Skating & Athletics Meets",
    ],
    accentBg: "from-emerald-700 to-teal-800",
    image:
      "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "programs",
    tag: "SMART CAMPUS",
    title: "Modern Labs & Digital Programs",
    shortLabel: "Programs",
    highlight: "Smart Boards + AI-Safe Campus",
    description:
      "Interactive digital classrooms, composite Science labs, 8,000+ book library, CCTV-monitored corridors, and our own Surya Valley Smart School App.",
    bullets: [
      "100% CCTV Monitored & GPS Bus Tracking",
      "10:00 AM Auto-Absent WhatsApp Parent Alert",
      "Paperless Fee Receipts & Digital Report Cards",
    ],
    accentBg: "from-indigo-700 to-blue-900",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "career-guidance",
    tag: "FUTURE READY",
    title: "Foundation & Career Mentorship",
    shortLabel: "Careers",
    highlight: "JEE • NEET • CUET • NDA Prep",
    description:
      "Structured career counselling from Class 9 onwards with foundation workshops for IIT-JEE, NEET, CA, CLAT, and NDA right inside school hours.",
    bullets: [
      "Monthly Alumni & Industry Expert Talks",
      "Aptitude Mapping & Stream Selection Guidance",
      "Dedicated Spoken English & Personality Labs",
    ],
    accentBg: "from-purple-700 to-fuchsia-900",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  },
];

export interface ClassFeeCatalogItem {
  id: string;
  classLabel: string;
  wing: string;
  admissionFee: number;
  monthlyTuition: number;
  annualCharges: number;
  ageCriteria: string;
}

export const ADMISSION_FEE_CATALOGUE: ClassFeeCatalogItem[] = [
  { id: "lkg-ukg", classLabel: "LKG & UKG", wing: "Pre-Primary", admissionFee: 4500, monthlyTuition: 1800, annualCharges: 3000, ageCriteria: "3.5 – 5.5 Years" },
  { id: "cls-1-5", classLabel: "Class 1 to 5", wing: "Primary Wing", admissionFee: 5500, monthlyTuition: 2500, annualCharges: 4000, ageCriteria: "6 – 10 Years" },
  { id: "cls-6-8", classLabel: "Class 6 to 8", wing: "Middle Wing", admissionFee: 6500, monthlyTuition: 3000, annualCharges: 4500, ageCriteria: "11 – 13 Years" },
  { id: "cls-9-10", classLabel: "Class 9 & 10", wing: "Secondary (CBSE)", admissionFee: 7500, monthlyTuition: 3600, annualCharges: 5500, ageCriteria: "14 – 15 Years" },
  { id: "cls-11-12", classLabel: "Class 11 & 12", wing: "Sr. Secondary (Sci/Com/Arts)", admissionFee: 8500, monthlyTuition: 4200, annualCharges: 6500, ageCriteria: "16 – 17 Years" },
];

export const OPTIONAL_ADDONS = [
  { id: "bus", label: "GPS School Bus (Jaipur Routes)", monthly: 1200 },
  { id: "robotics", label: "Coding & Robotics Lab Program", monthly: 400 },
  { id: "sports", label: "Evening Sports & Skating Academy", monthly: 500 },
];

export const SYLLABUS_BOOK_SPREADS = [
  {
    id: "pre-primary",
    wing: "Pre-Primary (LKG – UKG)",
    subtitle: "Activity-Based Montessori & NEP 2020 Foundation",
    leftTitle: "Core Learning Areas",
    leftItems: [
      "Phonics, Rhymes & English Picture Storytelling",
      "Hindi Varnamala & Spoken Vocabulary",
      "Number Recognition (1–100), Shapes & Patterns",
      "Environmental Awareness (My Family, Seasons, Nature)",
    ],
    rightTitle: "Assessment & Skill Goals",
    rightItems: [
      "Zero written exam pressure — Observation Portfolio",
      "Fine motor skills: Clay, Origami & Colouring",
      "Good habits, stage confidence & morning assembly",
      "Monthly Parent-Teacher Growth Interaction",
    ],
  },
  {
    id: "primary",
    wing: "Primary Wing (Class 1 – 5)",
    subtitle: "NCERT + Conceptual Clarity & Language Fluency",
    leftTitle: "Subjects Covered",
    leftItems: [
      "English Grammar, Reading Comprehension & Composition",
      "Hindi Vyakaran & Sahitya (NCERT Rimjhim)",
      "Mathematics (Mental Maths, Fractions, Geometry Basics)",
      "EVS / General Science, Computer Basics & GK",
    ],
    rightTitle: "Exam & Activity Structure",
    rightItems: [
      "2 Periodic Tests + Half-Yearly + Annual Exam",
      "Weekly Smart Board Visual Science Demos",
      "Handwriting, Olympiad & Storytelling Competitions",
      "Digital Report Card available via Roll No.",
    ],
  },
  {
    id: "middle",
    wing: "Middle Wing (Class 6 – 8)",
    subtitle: "Analytical Thinking, Labs & Coding Introduction",
    leftTitle: "Subjects Covered",
    leftItems: [
      "Mathematics (Algebra, Mensuration, Data Handling)",
      "Science (Physics, Chemistry & Biology Lab Practicals)",
      "Social Science (History, Civics, Geography) & Sanskrit",
      "Python / Scratch Coding & Digital Literacy",
    ],
    rightTitle: "Exam & Skill Focus",
    rightItems: [
      "CBSE Pattern Term 1 & Term 2 Examinations",
      "Science Model Exhibition & Quiz Participation",
      "Olympiad & NTSE Early Foundation Worksheets",
      "Compulsory Yoga, Sports & Club Leadership",
    ],
  },
  {
    id: "secondary",
    wing: "Secondary (Class 9 – 10)",
    subtitle: "CBSE Board Mastery & Career Stream Readiness",
    leftTitle: "Board Subjects (NCERT)",
    leftItems: [
      "English Language & Literature + Hindi Course A/B",
      "Mathematics (Standard & Basic Tracks)",
      "Science (Dedicated Physics, Chem & Bio Labs)",
      "Social Science + Information Technology (Code 402)",
    ],
    rightTitle: "Board Prep System",
    rightItems: [
      "3 Full-Length Pre-Board Exams with Board Marking",
      "Weekly Doubt-Clearing & Sample Paper Marathons",
      "Individual Weak-Topic Remediation Plan",
      "100% Board Pass Track Record Since 2016",
    ],
  },
  {
    id: "sr-secondary",
    wing: "Sr. Secondary (Class 11 – 12)",
    subtitle: "Science • Commerce • Humanities + Entrance Focus",
    leftTitle: "Streams Offered",
    leftItems: [
      "Science (PCM / PCB) with JEE & NEET Foundation",
      "Commerce (Accountancy, BST, Economics, Applied Maths)",
      "Humanities (History, Political Science, Geography)",
      "Optionals: Computer Science (Python), Physical Ed.",
    ],
    rightTitle: "Career & Board Support",
    rightItems: [
      "CBSE Practical Viva & Lab Journal Mentorship",
      "CUET, NDA & CA Foundation Mock Test Series",
      "1-on-1 College & Scholarship Counselling",
      "Merit Scholarships for 90%+ Scorers",
    ],
  },
];

export const EXAM_CENTER_UPDATES = [
  { date: "15 Dec 2026", badge: "DATESHEET", title: "Class 10 & 12 Pre-Board Exam Begins", detail: "Reporting time 8:15 AM. Admit cards issued online." },
  { date: "20 Dec 2026", badge: "PRACTICAL", title: "CBSE Science & Computer Practical Viva", detail: "Lab coat & signed project files mandatory." },
  { date: "12 Feb 2027", badge: "ANNUAL", title: "LKG to Class 9 & 11 Annual Examinations", detail: "Complete syllabus revision starts 25 Jan." },
  { date: "22 Mar 2027", badge: "RESULT", title: "Annual Result Day & Digital Report Card", detail: "Download directly via Student Portal using Roll No." },
];

export const DEMO_STUDENT_PORTAL = [
  {
    rollNo: "1042",
    name: "Aarav Sharma",
    className: "Class 5-A",
    fatherName: "Mr. Ramesh Sharma",
    attendancePct: "94%",
    exam: "Annual Exam 2026",
    percentage: "91.0%",
    grade: "A+",
    status: "PASS",
    subjects: [
      { name: "English", marks: 94 },
      { name: "Mathematics", marks: 91 },
      { name: "Science", marks: 89 },
      { name: "Hindi", marks: 90 },
    ],
  },
  {
    rollNo: "1043",
    name: "Aanya Gupta",
    className: "Class 5-A",
    fatherName: "Mr. Sandeep Gupta",
    attendancePct: "97%",
    exam: "Annual Exam 2026",
    percentage: "94.0%",
    grade: "A+",
    status: "PASS",
    subjects: [
      { name: "English", marks: 96 },
      { name: "Mathematics", marks: 95 },
      { name: "Science", marks: 93 },
      { name: "Hindi", marks: 92 },
    ],
  },
  {
    rollNo: "1044",
    name: "Ishaan Verma",
    className: "Class 5-A",
    fatherName: "Mr. Pradeep Verma",
    attendancePct: "89%",
    exam: "Annual Exam 2026",
    percentage: "85.0%",
    grade: "A",
    status: "PASS",
    subjects: [
      { name: "English", marks: 82 },
      { name: "Mathematics", marks: 86 },
      { name: "Science", marks: 84 },
      { name: "Hindi", marks: 88 },
    ],
  },
];

export const CHIEF_GUEST_EVENTS = [
  {
    num: "01",
    event: "Republic Day (26 Jan)",
    guest: "Col. Rajendra Singh Rathore (Retd.)",
    role: "Chief Guest • Flag Hoisting & Parade",
    image:
      "https://images.unsplash.com/photo-1444623151656-030273ddb785?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "02",
    event: "Independence Day (15 Aug)",
    guest: "Shri Devendra Kumar, RAS",
    role: "Chief Guest • Patriotism & Award Ceremony",
    image:
      "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "03",
    event: "Janmashtami Mahotsav",
    guest: "Dr. Meenakshi Sharma",
    role: "Guest of Honour • Cultural Jhanki & Dahi Handi",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "04",
    event: "Annual Day 'Udaan'",
    guest: "Prof. Arvind Pareek (RU Jaipur)",
    role: "Chief Guest • Academic Toppers Felicitation",
    image:
      "https://images.unsplash.com/photo-1503676685182-2531a01b5b5c?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "05",
    event: "Annual Sports Meet",
    guest: "Coach Mahendra Saini (State Athletics)",
    role: "Chief Guest • Inter-House Trophy",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "06",
    event: "Science & Robotics Expo",
    guest: "Er. Kavita Choudhary (ISRO Alumna)",
    role: "Guest Judge • Young Innovator Awards",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
  },
];

export const CAREER_OPENINGS = [
  { role: "PGT Physics & Mathematics", exp: "2+ Years CBSE Exp.", type: "Full-Time • Vaishali Nagar" },
  { role: "TGT English & Social Science", exp: "B.Ed Mandatory", type: "Full-Time • Morning Shift" },
  { role: "PRT & Pre-Primary Mother Teacher", exp: "NTT / B.Ed", type: "Full-Time • Activity Wing" },
  { role: "Sports & Yoga Coach", exp: "B.P.Ed / NIS", type: "Full-Time • Campus Ground" },
];