import { College, Application, UserDeadlines } from './types';

export const COLLEGES_DATA: College[] = [
  {
    id: 'iit-delhi',
    name: 'Indian Institute of Technology (IITD)',
    shortName: 'IIT Delhi',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop&q=80',
    location: 'Hauz Khas, New Delhi',
    state: 'Delhi',
    nirfRank: 2,
    rating: 4.9,
    feesPA: '₹2.30 Lakhs',
    feesNum: 230000,
    pkgAvg: '₹25.8 LPA',
    pkgAvgNum: 25.8,
    pkgHighest: '₹4.0 Cr',
    pkgHighestLabel: '₹4.0 Cr (Intl.)',
    entranceExams: ['JEE Advanced'],
    tagBgColor: '#EBE9F9',
    tagTextColor: '#4C3EAD',
    courseTagBg: '#D1FAE5',
    courseTagText: '#065F46',
    overview: 'Indian Institute of Technology Delhi is one of the 23 IITs created to be Centres of Excellence for training, research and development in science, engineering and technology in India. Established as College of Engineering in 1961, the Institute was later declared an Institution of National Importance.',
    established: 1961,
    campusSize: '320 Acres',
    ownership: 'Public',
    amenities: [
      { icon: 'Wifi', name: 'WiFi Campus' },
      { icon: 'Dumbbell', name: 'Modern Gym' },
      { icon: 'Utensils', name: 'Cafeteria' },
      { icon: 'BookOpen', name: 'Library' }
    ],
    cutoffRanks: {
      'JEE Advanced': 120,
    },
    recruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'Amazon', 'Apple', 'Uber'],
    reviews: [
      {
        id: 'r1',
        author: 'Arjun Mehta',
        rating: 5,
        date: 'May 12, 2026',
        comment: 'World class research facilities, extremely competitive peer group, and stellar placements. Life at Hauz Khas campus is simply amazing!',
        batch: 'B.Tech CSE, Batch of 2025'
      },
      {
        id: 'r2',
        author: 'Sneha Sharma',
        rating: 4.8,
        date: 'April 20, 2026',
        comment: 'Great professors who motivate you to try innovative projects. Coding culture is unmatched.',
        batch: 'B.Tech Electrical, Batch of 2026'
      }
    ],
    admissionOngoing: true,
    admissionDates: {
      examName: 'JEE Advanced',
      examDate: 'May 26, 2024',
      counselingDate: 'June 10, 2024',
      progressPercent: 75
    },
    courses: [
      { name: 'B.Tech in Computer Science & Engineering', duration: '4 Years', feePerYear: '₹2.20 L', seats: 90 },
      { name: 'B.Tech in Electrical Engineering', duration: '4 Years', feePerYear: '₹2.20 L', seats: 120 },
      { name: 'B.Tech in Mechanical Engineering', duration: '4 Years', feePerYear: '₹2.20 L', seats: 110 },
      { name: 'Integrated M.Tech (Dual Degree)', duration: '5 Years', feePerYear: '₹2.20 L', seats: 45 },
      { name: 'M.Tech in Artificial Intelligence', duration: '2 Years', feePerYear: '₹52,000', seats: 30 }
    ]
  },
  {
    id: 'iit-bombay',
    name: 'Indian Institute of Technology (IITB)',
    shortName: 'IIT Bombay',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80',
    location: 'Powai, Mumbai',
    state: 'Maharashtra',
    nirfRank: 3,
    rating: 4.9,
    feesPA: '₹2.10 Lakhs',
    feesNum: 210000,
    pkgAvg: '₹23.5 LPA',
    pkgAvgNum: 23.5,
    pkgHighest: '₹3.6 Cr',
    pkgHighestLabel: '₹3.6 Cr (Intl.)',
    entranceExams: ['JEE Advanced'],
    tagBgColor: '#EAEBFA',
    tagTextColor: '#4B39AC',
    courseTagBg: '#D1FAE5',
    courseTagText: '#065F46',
    overview: 'Established in 1958, IIT Bombay is global leader in engineering education and research. Famously situated beside Powai Lake and bounded by green national parks, it boasts a highly energetic entrepreneurship ecosystem with over 200 startups incubated.',
    established: 1958,
    campusSize: '550 Acres',
    ownership: 'Public',
    amenities: [
      { icon: 'Wifi', name: 'WiFi Campus' },
      { icon: 'Dumbbell', name: 'Modern Gym' },
      { icon: 'Utensils', name: 'Cafeteria' },
      { icon: 'BookOpen', name: 'Library' }
    ],
    cutoffRanks: {
      'JEE Advanced': 95,
    },
    recruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'Rubrik', 'Intel', 'Sony'],
    reviews: [
      {
        id: 'r3',
        author: 'Ravi Kumar',
        rating: 5,
        date: 'June 02, 2026',
        comment: 'Mood Indigo festival is legendary. Academics are highly demanding but the placements wrap up unbelievably fast with extreme numbers.',
        batch: 'B.Tech CSE, Batch of 2024'
      }
    ],
    admissionOngoing: true,
    admissionDates: {
      examName: 'JEE Advanced',
      examDate: 'May 26, 2024',
      counselingDate: 'June 10, 2024',
      progressPercent: 75
    },
    courses: [
      { name: 'B.Tech in Computer Science & Engineering', duration: '4 Years', feePerYear: '₹2.10 L', seats: 110 },
      { name: 'B.Tech in Aerospace Engineering', duration: '4 Years', feePerYear: '₹2.10 L', seats: 60 },
      { name: 'B.Tech in Electrical Engineering', duration: '4 Years', feePerYear: '₹2.10 L', seats: 100 },
      { name: 'B.Tech + M.Tech (Dual Degree)', duration: '5 Years', feePerYear: '₹2.10 L', seats: 50 }
    ]
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani - Main Campus',
    shortName: 'BITS Pilani',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    image: 'https://images.unsplash.com/photo-1607237138185-eedd996e5b09?w=800&auto=format&fit=crop&q=80',
    location: 'Pilani, Rajasthan',
    state: 'Rajasthan',
    nirfRank: 25,
    rating: 4.8,
    feesPA: '₹5.40 Lakhs',
    feesNum: 540000,
    pkgAvg: '₹18.2 LPA',
    pkgAvgNum: 18.2,
    pkgHighest: '₹1.4 Cr',
    pkgHighestLabel: '₹1.4 Cr (Intl.)',
    entranceExams: ['BITSAT'],
    tagBgColor: '#ECEFFC',
    tagTextColor: '#3B5998',
    courseTagBg: '#E6F4EA',
    courseTagText: '#137333',
    overview: 'Birla Institute of Technology & Science, Pilani is a prestigious private deemed university. It is pioneering for its \"Zero Attendance Policy\", flexible multi-disciplinary degrees, and the flagship 6-month Practice School (industry internship) system.',
    established: 1964,
    campusSize: '328 Acres',
    ownership: 'Private',
    amenities: [
      { icon: 'Wifi', name: 'WiFi Campus' },
      { icon: 'Dumbbell', name: 'Modern Gym' },
      { icon: 'Utensils', name: 'Cafeteria' },
      { icon: 'BookOpen', name: 'Library' }
    ],
    cutoffRanks: {
      'BITSAT': 320, // out of 390
    },
    recruiters: ['Nvidia', 'Apple', 'Google', 'Qualcomm', 'HFTs', 'De Shaw'],
    reviews: [
      {
        id: 'r4',
        author: 'Tushar Sen',
        rating: 4.7,
        date: 'May 16, 2026',
        comment: 'No attendance rule is the best! Gives genuine freedom to study on your own terms or code and work with startups.',
        batch: 'B.E. Computer Science, Batch of 2026'
      }
    ],
    admissionOngoing: true,
    admissionDates: {
      examName: 'BITSAT',
      examDate: 'June 24, 2024',
      counselingDate: 'July 15, 2024',
      progressPercent: 60
    },
    courses: [
      { name: 'B.E. (Hons.) Computer Science', duration: '4 Years', feePerYear: '₹5.40 L', seats: 120 },
      { name: 'B.E. (Hons.) Electronics & Instrumentation', duration: '4 Years', feePerYear: '₹5.40 L', seats: 90 },
      { name: 'B.E. (Hons.) Mechanical Engineering', duration: '4 Years', feePerYear: '₹5.40 L', seats: 100 },
      { name: 'M.Sc (Hons.) Economics (Dual Program)', duration: '5 Years', feePerYear: '₹5.40 L', seats: 60 }
    ]
  },
  {
    id: 'nsut-delhi',
    name: 'Netaji Subhas Univ of Tech',
    shortName: 'NSUT Delhi',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80',
    location: 'Dwarka, Delhi',
    state: 'Delhi',
    nirfRank: 60,
    rating: 4.4,
    feesPA: '₹2.19 Lakhs',
    feesNum: 219000,
    pkgAvg: '₹16.0 LPA',
    pkgAvgNum: 16.0,
    pkgHighest: '₹1.25 Cr',
    pkgHighestLabel: '₹1.25 Cr (Intl.)',
    entranceExams: ['JEE Main (JAC)'],
    tagBgColor: '#EEECF8',
    tagTextColor: '#583FBC',
    courseTagBg: '#D1FAE5',
    courseTagText: '#065F46',
    overview: 'Netaji Subhas University of Technology (formerly NSIT) is a premier state government university in New Delhi. It has a stellar placement reputation for Tech giants due to its strategic location in Delhi capital and super-motivated student clusters.',
    established: 1983,
    campusSize: '145 Acres',
    ownership: 'Public',
    amenities: [
      { icon: 'Wifi', name: 'WiFi Campus' },
      { icon: 'Dumbbell', name: 'Modern Gym' },
      { icon: 'Utensils', name: 'Cafeteria' },
      { icon: 'BookOpen', name: 'Library' }
    ],
    cutoffRanks: {
      'JEE Main': 3500,
    },
    recruiters: ['Microsoft', 'Amazon', 'Adobe', 'Tower Research', 'Texas Instruments'],
    reviews: [
      {
        id: 'r5',
        author: 'Vikant Yadav',
        rating: 4.5,
        date: 'March 18, 2026',
        comment: 'Placement figures rival the top IITs for CSE/ECE. Main campus is lush and very peaceful.',
        batch: 'B.Tech IT, Batch of 2025'
      }
    ],
    admissionOngoing: true,
    admissionDates: {
      examName: 'JEE Main (JAC)',
      examDate: 'April 04, 2024',
      counselingDate: 'June 20, 2024',
      progressPercent: 80
    },
    courses: [
      { name: 'B.Tech in Computer Engineering', duration: '4 Years', feePerYear: '₹2.19 L', seats: 180 },
      { name: 'B.Tech in Information Technology', duration: '4 Years', feePerYear: '₹2.19 L', seats: 120 },
      { name: 'B.Tech in Electronics and Comm Engineering', duration: '4 Years', feePerYear: '₹2.19 L', seats: 180 },
      { name: 'B.Tech in Instrumentation & Control', duration: '4 Years', feePerYear: '₹2.19 L', seats: 80 }
    ]
  },
  {
    id: 'vit-vellore',
    name: 'VIT University',
    shortName: 'VIT Vellore',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80',
    location: 'Vellore, Tamil Nadu',
    state: 'Tamil Nadu',
    nirfRank: 11,
    rating: 4.5,
    feesPA: '₹1.98 Lakhs',
    feesNum: 198000,
    pkgAvg: '₹9.0 LPA',
    pkgAvgNum: 9.0,
    pkgHighest: '₹1.02 Cr',
    pkgHighestLabel: '₹1.02 Cr (Intl.)',
    entranceExams: ['VITEEE'],
    tagBgColor: '#ECEFFB',
    tagTextColor: '#3E59C7',
    courseTagBg: '#D1FAE5',
    courseTagText: '#065F46',
    overview: 'Vellore Institute of Technology (VIT) is a renowned private university in India. Known for its extensive infrastructure, smart classrooms, structured academic framework (FFCS - Fully Flexible Credit System), and massive placement drives with thousands of offers.',
    established: 1984,
    campusSize: '372 Acres',
    ownership: 'Private',
    amenities: [
      { icon: 'Wifi', name: 'WiFi Campus' },
      { icon: 'Dumbbell', name: 'Modern Gym' },
      { icon: 'Utensils', name: 'Cafeteria' },
      { icon: 'BookOpen', name: 'Library' }
    ],
    cutoffRanks: {
      'VITEEE': 8500, // CSE Category 1 approx peak Cutoff
    },
    recruiters: ['Intel', 'Qualcomm', 'Siemens', 'Wipro', 'Cognizant', 'Deloitte'],
    reviews: [
      {
        id: 'r6',
        author: 'Karthik S',
        rating: 4.4,
        date: 'May 08, 2026',
        comment: 'Uncompromising rules on campus, but outstanding infrastructure, multiple international research projects, and rich networking circles.',
        batch: 'B.Tech IT, Batch of 2025'
      }
    ],
    admissionOngoing: true,
    admissionDates: {
      examName: 'VITEEE',
      examDate: 'April 19, 2024',
      counselingDate: 'May 10, 2024',
      progressPercent: 90
    },
    courses: [
      { name: 'B.Tech in Computer Science & Engineering', duration: '4 Years', feePerYear: '₹1.98 L', seats: 1200 },
      { name: 'B.Tech in Electronics & Communication', duration: '4 Years', feePerYear: '₹1.98 L', seats: 900 },
      { name: 'B.Tech in Biotechnology', duration: '4 Years', feePerYear: '₹1.90 L', seats: 120 },
      { name: 'Integrated M.Tech Software Eng.', duration: '5 Years', feePerYear: '₹1.50 L', seats: 240 }
    ]
  },
  {
    id: 'anna-univ',
    name: 'Anna University (CEG)',
    shortName: 'Anna University',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    image: 'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=800&auto=format&fit=crop&q=80',
    location: 'Guindy, Chennai',
    state: 'Tamil Nadu',
    nirfRank: 13,
    rating: 4.6,
    feesPA: '₹0.65 Lakhs',
    feesNum: 65000,
    pkgAvg: '₹12.5 LPA',
    pkgAvgNum: 12.5,
    pkgHighest: '₹56.0 LPA',
    pkgHighestLabel: '₹56.0 LPA (Domestic)',
    entranceExams: ['TNEA', 'JEE'],
    tagBgColor: '#ECEBFA',
    tagTextColor: '#4C4AC6',
    courseTagBg: '#D1FAE5',
    courseTagText: '#065F46',
    overview: 'The College of Engineering, Guindy (CEG) is one of India\'s oldest technical institutions, founded in 1794. Affiliated with Anna University, it provides highly subsidised premium education, heavily active student forums, and direct access to heavy industries.',
    established: 1794,
    campusSize: '223 Acres',
    ownership: 'Public',
    amenities: [
      { icon: 'Wifi', name: 'WiFi Campus' },
      { icon: 'Dumbbell', name: 'Modern Gym' },
      { icon: 'Utensils', name: 'Cafeteria' },
      { icon: 'BookOpen', name: 'Library' }
    ],
    cutoffRanks: {
      'TNEA': 50, // Top 100 ranks
    },
    recruiters: ['Caterpillar', 'Ford', 'Renault-Nissan', 'Infosys', 'Samsung', 'L&T'],
    reviews: [
      {
        id: 'r7',
        author: 'Dinesh Kumar',
        rating: 4.6,
        date: 'Jan 12, 2026',
        comment: 'Extremely high return on investment (ROI). Practically peanuts in tuition fees with massive mechanical/industry exposure!',
        batch: 'B.E. Mechanical, Batch of 2024'
      }
    ],
    admissionOngoing: true,
    admissionDates: {
      examName: 'TNEA Counseling',
      examDate: 'June 18, 2024',
      counselingDate: 'July 25, 2024',
      progressPercent: 50
    },
    courses: [
      { name: 'B.E. in Computer Science', duration: '4 Years', feePerYear: '₹65,000', seats: 60 },
      { name: 'B.E. in Electronics and Communication', duration: '4 Years', feePerYear: '₹65,000', seats: 120 },
      { name: 'B.E. in Mechanical Engineering', duration: '4 Years', feePerYear: '₹65,000', seats: 120 },
      { name: 'B.E. in Civil Engineering', duration: '4 Years', feePerYear: '₹65,000', seats: 60 }
    ]
  },
  {
    id: 'iiit-hyd',
    name: 'IIIT Hyderabad',
    shortName: 'IIIT Hyderabad',
    logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&auto=format&fit=crop&q=80',
    location: 'Gachibowli, Hyderabad',
    state: 'Telangana',
    nirfRank: 55,
    rating: 4.9,
    feesPA: '₹3.60 Lakhs',
    feesNum: 360000,
    pkgAvg: '₹30.0 LPA',
    pkgAvgNum: 30.0,
    pkgHighest: '₹1.02 Cr',
    pkgHighestLabel: '₹1.02 Cr (Intl.)',
    entranceExams: ['JEE Main', 'UGEE'],
    tagBgColor: '#ECEFF9',
    tagTextColor: '#3F4DC0',
    courseTagBg: '#E6F4EA',
    courseTagText: '#137333',
    overview: 'International Institute of Information Technology, Hyderabad is a premier clean-focus research university. It is widely considered on par with or superior to top IITs for Computer Science, characterized by its coding contests leadership, and custom research centers.',
    established: 1998,
    campusSize: '66 Acres',
    ownership: 'Private',
    amenities: [
      { icon: 'Wifi', name: 'WiFi Campus' },
      { icon: 'Dumbbell', name: 'Modern Gym' },
      { icon: 'Utensils', name: 'Cafeteria' },
      { icon: 'BookOpen', name: 'Library' }
    ],
    cutoffRanks: {
      'JEE Main': 950, // Computer Science cutoff
    },
    recruiters: ['Google', 'Meta', 'Microsoft', 'CodeNation', 'Rubrik', 'Salesforce'],
    reviews: [
      {
        id: 'r8',
        author: 'Siddharth Rao',
        rating: 5,
        date: 'June 10, 2026',
        comment: 'Research from second year itself! Coding standard is so high that GSoC and competitive programming represent a common lifestyle.',
        batch: 'B.Tech CSE, Batch of 2025'
      }
    ],
    admissionOngoing: true,
    admissionDates: {
      examName: 'JEE Main / UGEE',
      examDate: 'May 04, 2024',
      counselingDate: 'June 15, 2024',
      progressPercent: 70
    },
    courses: [
      { name: 'B.Tech in Computer Science & Engineering', duration: '4 Years', feePerYear: '₹3.60 L', seats: 150 },
      { name: 'B.Tech in Electronics & Comm Engineering', duration: '4 Years', feePerYear: '₹3.60 L', seats: 90 },
      { name: 'B.Tech + MS Dual Degree in CSE', duration: '5 Years', feePerYear: '₹3.60 L', seats: 40 },
      { name: 'B.Tech + MS Dual Degree in ECE', duration: '5 Years', feePerYear: '₹3.60 L', seats: 30 }
    ]
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-01',
    collegeId: 'iit-bombay',
    collegeName: 'IIT Bombay',
    collegeLogo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    course: 'Computer Science & Engineering',
    term: 'Fall 2024',
    status: 'Under Review',
    progress: 85,
    statusNote: 'Documents verified. Interview queued.'
  },
  {
    id: 'app-02',
    collegeId: 'iiit-hyd',
    collegeName: 'IIIT Hyderabad',
    collegeLogo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=60',
    course: 'Quantum Engineering',
    term: 'Fall 2024',
    status: 'Awaiting Documents',
    progress: 40,
    statusNote: 'Requires verified JEE scorecard upload.'
  }
];

export const USER_DEADLINES: UserDeadlines[] = [
  {
    id: 'dl-1',
    exam: 'JEE Advanced Registration',
    date: 'Oct 15, 2026',
    action: 'Due in 2 days',
    daysRemaining: 2
  },
  {
    id: 'dl-2',
    exam: 'Financial Aid Profile Submit',
    date: 'Nov 01, 2026',
    action: 'Due in 18 days',
    daysRemaining: 18
  },
  {
    id: 'dl-3',
    exam: 'Regular Admissions Window',
    date: 'Dec 12, 2026',
    action: 'Due in 58 days',
    daysRemaining: 58
  }
];
