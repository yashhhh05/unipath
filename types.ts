export interface College {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  image: string;
  location: string;
  state: string;
  nirfRank: number;
  rating: number; // e.g., 4.7
  feesPA: string; // text representation, e.g. "₹2.10 Lakhs"
  feesNum: number; // numeric for sorting
  pkgAvg: string; // e.g. "₹23.5 LPA"
  pkgAvgNum: number; // numeric for sorting/comparing
  pkgHighest: string; // e.g., "₹4.0 Cr (Intl.)" or "₹46.0 LPA"
  pkgHighestLabel: string;
  entranceExams: string[]; // e.g. ["JEE Advanced"]
  courses: CourseInfo[];
  tagBgColor: string; // lilac/light blue bg
  tagTextColor: string;
  courseTagBg: string; // emerald/green bg
  courseTagText: string;
  overview: string;
  established: number;
  campusSize: string; // e.g. "320 Acres"
  ownership: 'Public' | 'Private';
  amenities: { icon: string; name: string }[];
  cutoffRanks: { [exam: string]: number }; // Cutoff rank for prediction
  recruiters: string[];
  reviews: Review[];
  admissionOngoing: boolean;
  admissionDates: {
    examName: string;
    examDate: string;
    counselingDate: string;
    progressPercent: number;
  };
}

export interface CourseInfo {
  name: string;
  duration: string;
  feePerYear: string;
  seats: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  batch: string;
}

export interface Application {
  id: string;
  collegeId: string;
  collegeName: string;
  collegeLogo: string;
  course: string;
  term: string;
  status: 'Under Review' | 'Awaiting Documents' | 'Accepted' | 'Deferred' | 'Draft';
  progress: number; // 0-100
  statusNote: string;
}

export interface UserDeadlines {
  id: string;
  exam: string;
  date: string;
  action: string;
  daysRemaining: number;
}
