export type EmploymentType = '全职远程' | '实习' | '兼职' | '项目制';
export type JobType = '前端开发' | '设计' | '后端开发' | '产品' | '运营' | '测试' | '数据';
export type SkillType = 'React' | 'Figma' | 'Python' | '英语' | 'TypeScript' | 'Node.js' | 'UI/UX' | '数据分析' | 'Tailwind CSS';
export type ApplicationStatus = '初筛中' | '面试中' | '合同中' | '已结束';
export type Priority = '必选' | '优选' | '加分';
export type Difficulty = '入门' | '初级' | '中级' | '高级';

export interface Company {
  id: string;
  name: string;
  logo: string;
  scale: string;
  financingRound: string;
  vision: string;
  rating: number;
  reviewCount: number;
}

export interface JobRequirement {
  id: string;
  content: string;
  priority: Priority;
}

export interface SalaryStructure {
  baseSalary: string;
  subsidy: {
    type: string;
    amount: string;
  }[];
}

export interface InterviewRecord {
  id: string;
  candidateName: string;
  videoUrl: string;
  position: string;
  date: string;
}

export interface Review {
  id: string;
  author: string;
  position: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  jobType: JobType;
  employmentType: EmploymentType;
  salary: string;
  salaryStructure?: SalaryStructure;
  postedTime: string;
  description: string;
  requirements: JobRequirement[];
  skills: SkillType[];
  contractExample?: string;
  interviewRecords?: InterviewRecord[];
  reviews?: Review[];
}

export interface Course {
  id: string;
  title: string;
  category: SkillType;
  difficulty: Difficulty;
  thumbnail: string;
  instructor: string;
  instructorAvatar: string;
  duration: string;
  enrollmentCount: number;
  description: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'hr';
  content: string;
  timestamp: string;
  isAI?: boolean;
}

export interface Application {
  id: string;
  job: Job;
  status: ApplicationStatus;
  hrName: string;
  hrAvatar: string;
  hrOnline: boolean;
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
}

export interface ResumeSection {
  id: string;
  title: string;
  enabled: boolean;
  order: number;
}

export interface Education {
  id: string;
  school: string;
  major: string;
  degree: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface InternshipExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface CampusExperience {
  id: string;
  organization: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  location: string;
  bio: string;
  education: Education[];
  workExperience: WorkExperience[];
  internshipExperience: InternshipExperience[];
  campusExperience: CampusExperience[];
  skills: string[];
  sections: ResumeSection[];
}
