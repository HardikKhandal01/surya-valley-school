export const WEBSITE_SCHOOL_INFO = {
  name: "Surya Valley Sr. Sec. Public School",
  shortName: "Surya Valley",
  tagline: "Nurturing Confident & Future-Ready Learners",
  established: "2008",
  affiliationNo: "CBSE/RAJ/1730942",
  schoolCode: "10847",
  session: "2026–27",
  address: "Sector 4, Vaishali Nagar, Jaipur, Rajasthan 302021",
  phone: "+91 141 235 8490",
  whatsapp: "919829054321",
  whatsappDisplay: "+91 98290 54321",
  email: "office@suryavalley.edu.in",
  timings: "Mon – Sat: 8:00 AM – 2:00 PM",
  smartAppUrl: "https://surya-valley-school-app.vercel.app",
  youtubeUrl: "https://www.youtube.com/@CBSE",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Vaishali+Nagar,Jaipur,Rajasthan+302021&output=embed",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
};

export const LIVE_ANNOUNCEMENTS = [
  "ADMISSIONS OPEN FOR SESSION 2026–27 (LKG TO CLASS 12) • APPLY ONLINE TODAY",
  "100% CBSE CLASS 10 & 12 BOARD RESULTS FOR 10 CONSECUTIVE YEARS",
  "PRE-BOARD & ANNUAL EXAM DATESHEET LIVE IN EXAMINATION CENTER",
  "PAY MONTHLY FEES & DOWNLOAD REPORT CARDS INSTANTLY VIA SURYA VALLEY SMART APP",
  "ANNUAL SCIENCE & ROBOTICS EXHIBITION AT VAISHALI NAGAR CAMPUS",
];

export interface HeroSlide {
  id: string;
  badge: string;
  headline: string;
  subheadline: string;
  image: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string; external?: boolean };
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-campus",
    badge: "CBSE AFFILIATED • EST. 2008 • JAIPUR",
    headline: "Where Indian Values Meet Future-Ready Education",
    subheadline:
      "NEP 2020 aligned curriculum, smart classrooms, Atal Tinkering Lab, and complete digital transparency for Jaipur families.",
    image:
      "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=1600&q=85",
    primaryCta: { label: "Admissions 2026–27", href: "#admissions" },
    secondaryCta: { label: "Explore Campus", href: "#campus-design" },
  },
  {
    id: "hero-academics",
    badge: "100% CBSE BOARD RESULT • 1:22 MENTOR RATIO",
    headline: "Nurturing Confident Thinkers From LKG to Class 12",
    subheadline:
      "Concept-first NCERT teaching paired with Olympiad, JEE, NEET, CUET & Commerce foundation mentorship right inside school hours.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=85",
    primaryCta: { label: "View Syllabus Book", href: "#syllabus" },
    secondaryCta: {
      label: "Open Smart School App",
      href: "https://surya-valley-school-app.vercel.app",
      external: true,
    },
  },
  {
    id: "hero-innovation",
    badge: "AI, ROBOTICS & HOLISTIC GROWTH",
    headline: "A Safe, Smart Campus Designed for Curiosity",
    subheadline:
      "2-acre CCTV-monitored campus with GPS school buses, daily 10:00 AM parent attendance alerts, and 12+ co-curricular clubs.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=85",
    primaryCta: { label: "Check Student Result", href: "#student-portal" },
    secondaryCta: { label: "Book Campus Visit", href: "#quick-contact" },
  },
];

export const SCHOOL_TRUST_STATS = [
  { numeric: 18, suffix: "+", label: "Years of Excellence", sub: "Est. 2008, Jaipur" },
  { numeric: 1850, suffix: "+", label: "Happy Students", sub: "LKG to Class 12" },
  { numeric: 100, suffix: "%", label: "CBSE Board Result", sub: "10 Years Running" },
  { numeric: 85, suffix: "+", label: "Qualified Faculty", sub: "1:22 Mentor Ratio" },
  { numeric: 3400, suffix: "+", label: "Proud Alumni", sub: "IIT, AIIMS & Global" },
];

export const WELCOME_PILLARS = [
  "NEP 2020 & NCF 2023 Aligned Curriculum",
  "100% CCTV Monitored & GPS Bus Fleet",
  "Dedicated Atal Tinkering & Robotics Lab",
  "Own Branded Smart School App (EN / हिंदी)",
  "Zero-Tuition CBSE Board Prep System",
  "12+ Sports, Music, MUN & Cultural Clubs",
];

export const PRINCIPAL_MESSAGE = {
  name: "Dr. Rajendra Kumar Sharma",
  designation: "Principal • M.Sc., M.Ed., Ph.D. (22+ Years in CBSE Leadership)",
  headline: "Shaping Futures Through Discipline, Empathy & Innovation",
  quote:
    "True education blends strong Indian sanskar with fearless scientific curiosity. At Surya Valley, every child is known by name, mentored personally, and kept connected with parents through complete digital transparency.",
  body:
    "Our goal goes far beyond textbook marks. Through experiential STEM labs, stage confidence, sports discipline, and daily parent communication via our Smart School App, we prepare confident young citizens ready for both board examinations and life.",
  highlights: [
    "Daily 10:00 AM Auto-Absent WhatsApp Alert to Parents",
    "Weekly Doubt-Clearing & Zero-Tuition CBSE Board Prep",
    "Verified Faculty, Safe Campus & 1-Click Digital Certificates",
  ],
  portraitPhoto:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85",
};

export interface FacultyMember {
  name: string;
  role: string;
  qualification: string;
  experience: string;
  department: "Leadership" | "Science Hub" | "Commerce Hub" | "IT & STEM";
  photo: string;
}

export const FACULTY_DIRECTORY: FacultyMember[] = [
  {
    name: "Dr. Rajendra Kumar Sharma",
    role: "Principal",
    qualification: "M.Sc., M.Ed., Ph.D.",
    experience: "22+ Years CBSE Leadership",
    department: "Leadership",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mrs. Sunanda Rathore",
    role: "Vice Principal & Academic Head",
    qualification: "M.A. English, B.Ed.",
    experience: "18+ Years Experience",
    department: "Leadership",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mrs. Anjali Rathore",
    role: "Senior Coordinator (Primary)",
    qualification: "M.A., B.Ed., Montessori Dip.",
    experience: "14+ Years Experience",
    department: "Leadership",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mr. Arvind Khandelwal",
    role: "PGT Physics & JEE Mentor",
    qualification: "M.Sc. Physics, B.Ed.",
    experience: "15+ Years Experience",
    department: "Science Hub",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Meenakshi Pareek",
    role: "PGT Chemistry & Lab Head",
    qualification: "M.Sc., Ph.D. Chemistry",
    experience: "12+ Years Experience",
    department: "Science Hub",
    photo:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mr. Harishankar Tiwari",
    role: "PGT Mathematics",
    qualification: "M.Sc. Maths, B.Ed.",
    experience: "16+ Years Experience",
    department: "Science Hub",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mrs. Seema Agarwal",
    role: "PGT Accountancy & Finance",
    qualification: "M.Com, CA Inter, B.Ed.",
    experience: "13+ Years Experience",
    department: "Commerce Hub",
    photo:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mr. Nitin Choudhary",
    role: "PGT Economics & BST",
    qualification: "M.A. Economics, B.Ed.",
    experience: "11+ Years Experience",
    department: "Commerce Hub",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Mr. Praveen Sharma",
    role: "PGT Computer Science & AI",
    qualification: "MCA, M.Tech (IT)",
    experience: "10+ Years Experience",
    department: "IT & STEM",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Ms. Ritu Shekhawat",
    role: "ATL Robotics & Coding Lead",
    qualification: "B.Tech ECE, STEM Certified",
    experience: "8+ Years Experience",
    department: "IT & STEM",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
  },
];

export const ACADEMIC_PROGRAMS = [
  {
    stage: "Foundational Wing",
    classes: "LKG – Class II",
    tag: "NEP Play-Way",
    description:
      "Activity-based Montessori learning focused on joyful phonics, early numeracy, fine motor skills, storytelling, and stage confidence.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
  },
  {
    stage: "Primary Wing",
    classes: "Classes III – V",
    tag: "Concept Clarity",
    description:
      "Strong NCERT foundation in English, Hindi, Maths, EVS, and computer literacy with visual smart-board demonstrations and reading clubs.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80",
  },
  {
    stage: "Middle Wing",
    classes: "Classes VI – VIII",
    tag: "STEM & Projects",
    description:
      "Hands-on Physics, Chemistry & Biology lab practicals, Scratch/Python coding, Olympiad prep, and inter-school debate & MUN exposure.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
  {
    stage: "Senior Secondary",
    classes: "Classes IX – XII",
    tag: "Board & Career Hub",
    description:
      "CBSE Board mastery across Science, Commerce & Humanities backed by integrated mentorship for JEE, NEET, CUET, CA & NDA.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  },
];

export interface CampusFacilityPlugin {
  id: string;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  specs: string[];
  image: string;
  secondaryImage: string;
}

export const CAMPUS_FACILITY_PLUGINS: CampusFacilityPlugin[] = [
  {
    id: "smart-class",
    name: "Smart Digital Classrooms",
    shortLabel: "Smart Classes",
    tagline: "Interactive 4K Panels & Airy Ergonomic Seating",
    description:
      "Every classroom features interactive touch panels, animated 3D NCERT modules, natural cross-ventilation, and a strict 1:22 mentor ratio so no child is left behind.",
    specs: ["75-inch Interactive Boards", "Ergonomic Student Desks", "Audio-Visual NCERT Library"],
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "science-labs",
    name: "Composite Science Laboratories",
    shortLabel: "Science Labs",
    tagline: "Dedicated Physics, Chemistry & Biology Wings",
    description:
      "Separate CBSE-standard laboratories stocked with modern apparatus, digital microscopes, fume safety setups, and trained lab assistants for hands-on experimentation.",
    specs: ["Separate Phy / Chem / Bio Labs", "Safety Gear & First-Aid", "CBSE Practical Exam Ready"],
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "computer-ai",
    name: "Computer Science & AI Lab",
    shortLabel: "Computer & AI",
    tagline: "1:1 Workstations for Python, Web & CBSE IT 402",
    description:
      "High-speed fiber-connected lab where students build real Python projects, learn safe digital citizenship, and practice AI literacy from Class 6 onwards.",
    specs: ["60+ Dedicated Workstations", "Python, Scratch & AI Modules", "Firewall & Cyber Safety"],
    image:
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "atl-robotics",
    name: "Atal Tinkering & Robotics Lab",
    shortLabel: "Robotics Lab",
    tagline: "3D Printing, Arduino Sensors & Young Innovators",
    description:
      "Our innovation hub encourages students to design real-world working prototypes, smart irrigation models, and robotics projects for national exhibitions.",
    specs: ["3D Printers & Robotics Kits", "Mentored by Tech Experts", "Annual Innovation Expo"],
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "library",
    name: "Central Reading Library",
    shortLabel: "Library",
    tagline: "8,000+ Books, Journals & Digital Issue Tracker",
    description:
      "A peaceful reading sanctuary offering NCERT references, Olympiad guides, biographies, and Hindi/English literature tracked seamlessly through our Smart School App.",
    specs: ["8,000+ Curated Volumes", "Quiet Study Reading Zone", "App-Linked Book Tracking"],
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "sports",
    name: "Sports Arena & Yoga Ground",
    shortLabel: "Sports Complex",
    tagline: "2-Acre Turf, Basketball, Skating, Chess & Yoga",
    description:
      "Daily physical education led by NIS-trained coaches fostering stamina, teamwork, and district/state-level participation across indoor and outdoor sports.",
    specs: ["Cricket, Basketball & Athletics", "Indoor Chess & Table Tennis", "Morning Yoga & Martial Arts"],
    image:
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1517649763962-0c62326601db?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "cafeteria",
    name: "Hygienic Campus Cafeteria",
    shortLabel: "Cafeteria",
    tagline: "Fresh Nutritious Meals & RO Purified Water",
    description:
      "Clean, FSSAI-compliant dining zone serving freshly prepared vegetarian snacks and balanced meals, with zero-junk-food school guidelines and RO water coolers on every floor.",
    specs: ["100% Pure Veg & Hygienic", "RO + UV Drinking Water", "Supervised Dining Area"],
    image:
      "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "transport-safety",
    name: "GPS Buses & 24x7 CCTV Safety",
    shortLabel: "Transport & CCTV",
    tagline: "Verified Drivers, Lady Attendants & 1-Tap App Call",
    description:
      "Safe commuting across Vaishali Nagar, Mansarovar, and Jhotwara with speed-governed buses, trained lady attendants, CCTV coverage, and instant driver contact inside the Parent App.",
    specs: ["120+ HD CCTV Cameras", "GPS-Tracked Jaipur Bus Routes", "1-Tap Call Driver in App"],
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1592066575517-58df903152f2?auto=format&fit=crop&w=700&q=80",
  },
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

export const SMART_APP_HIGHLIGHTS = [
  {
    role: "For Parents & Students",
    points: [
      "Zero-password Roll No. access to Results & Report Card PDF",
      "Online UPI Fee Payment with instant printable Receipt PDF",
      "Daily Homework, Mon–Sat Timetable & 1-Tap Call Bus Driver",
      "1-Tap English / हिंदी Bilingual Toggle",
    ],
  },
  {
    role: "For Teachers & Faculty",
    points: [
      "14-Class Attendance Hub (LKG–12th) with 4-Digit PIN Lock",
      "10:00 AM Auto-Absent WhatsApp Parent Alerts",
      "1-Click Daily Homework Publisher synced to parents",
      "Digital Self Check-in & Online Leave Requests",
    ],
  },
  {
    role: "For Principal Admin",
    points: [
      "1-Click Sudden Holiday / Collector Leave Red Alert Broadcast",
      "1-Click Official TC, Bonafide & Character Certificate PDF",
      "Campus Expense Sheet, CSV Export & Auto Staff Payroll",
      "18 Security Locks + 20 Live Alerts + SHA-256 Data Vault",
    ],
  },
];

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
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
  },
  {
    num: "05",
    event: "Annual Sports Meet",
    guest: "Coach Mahendra Saini (State Athletics)",
    role: "Chief Guest • Inter-House Trophy",
    image:
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80",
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
