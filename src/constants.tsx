import { Job, Course, Application, Company, JobRequirement, SalaryStructure, InterviewRecord, Review, UserProfile } from './types';

export const companies: Company[] = [
  {
    id: '1',
    name: '字节跳动',
    logo: 'https://via.placeholder.com/80x80/2563eb/ffffff?text=字节',
    scale: '10000+人',
    financingRound: '已上市',
    vision: '激发创造，丰富生活',
    rating: 4.5,
    reviewCount: 328
  },
  {
    id: '2',
    name: '阿里巴巴',
    logo: 'https://via.placeholder.com/80x80/f59e0b/ffffff?text=阿里',
    scale: '100000+人',
    financingRound: '已上市',
    vision: '让天下没有难做的生意',
    rating: 4.3,
    reviewCount: 456
  },
  {
    id: '3',
    name: '腾讯',
    logo: 'https://via.placeholder.com/80x80/10b981/ffffff?text=腾讯',
    scale: '50000+人',
    financingRound: '已上市',
    vision: '用户为本，科技向善',
    rating: 4.4,
    reviewCount: 289
  },
  {
    id: '4',
    name: '美团',
    logo: 'https://via.placeholder.com/80x80/8b5cf6/ffffff?text=美团',
    scale: '50000+人',
    financingRound: '已上市',
    vision: '帮大家吃得更好，生活更好',
    rating: 4.2,
    reviewCount: 198
  }
];

const jobRequirements: Record<string, JobRequirement[]> = {
  '1': [
    { id: '1', content: '熟悉 React 及其生态系统', priority: '必选' },
    { id: '2', content: '掌握 TypeScript', priority: '必选' },
    { id: '3', content: '熟悉 Tailwind CSS', priority: '优选' },
    { id: '4', content: '有 Node.js 经验优先', priority: '加分' },
  ],
  '2': [
    { id: '5', content: '熟练使用 Figma', priority: '必选' },
    { id: '6', content: '具备良好的审美能力', priority: '必选' },
    { id: '7', content: '了解前端基础', priority: '优选' },
  ],
  '3': [
    { id: '8', content: '熟悉 Python', priority: '必选' },
    { id: '9', content: '掌握 Django 或 Flask', priority: '优选' },
    { id: '10', content: '了解 Docker', priority: '加分' },
  ],
  '4': [
    { id: '11', content: '熟悉产品思维', priority: '必选' },
    { id: '12', content: '具备数据分析能力', priority: '优选' },
  ]
};

const salaryStructures: Record<string, SalaryStructure> = {
  '1': {
    baseSalary: '15000-20000元/月',
    subsidy: [
      { type: '远程办公补贴', amount: '1000元/月' },
      { type: '餐补', amount: '600元/月' },
      { type: '年终奖', amount: '2-3个月' }
    ]
  },
  '2': {
    baseSalary: '12000-18000元/月',
    subsidy: [
      { type: '远程办公补贴', amount: '800元/月' },
      { type: '年终奖', amount: '2个月' }
    ]
  }
};

const interviewRecords: Record<string, InterviewRecord[]> = {
  '1': [
    { id: '1', candidateName: '张三', videoUrl: '#', position: '前端工程师', date: '2024-01-15' },
    { id: '2', candidateName: '李四', videoUrl: '#', position: '前端工程师', date: '2024-01-18' }
  ]
};

const reviews: Record<string, Review[]> = {
  '1': [
    { id: '1', author: '张三', position: '前端工程师', rating: 5, comment: '公司氛围很好，远程办公体验非常棒！', date: '2024-01-20' },
    { id: '2', author: '李四', position: '前端工程师', rating: 4, comment: '技术团队很强，学习机会多', date: '2024-01-22' }
  ]
};

export const jobs: Job[] = [
  {
    id: '1',
    title: '远程前端开发工程师',
    company: companies[0],
    jobType: '前端开发',
    employmentType: '全职远程',
    salary: '15-20K',
    salaryStructure: salaryStructures['1'],
    postedTime: '2天前',
    description: '我们正在寻找一位热爱前端开发的工程师加入我们的远程团队。你将参与核心产品的前端开发工作，与产品、设计、后端团队紧密协作。',
    requirements: jobRequirements['1'],
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
    interviewRecords: interviewRecords['1'],
    reviews: reviews['1']
  },
  {
    id: '2',
    title: 'UI/UX 设计师',
    company: companies[1],
    jobType: '设计',
    employmentType: '全职远程',
    salary: '12-18K',
    salaryStructure: salaryStructures['2'],
    postedTime: '3天前',
    description: '负责产品界面设计，参与用户体验优化，与开发团队紧密配合，确保设计的高质量实现。',
    requirements: jobRequirements['2'],
    skills: ['Figma', 'UI/UX']
  },
  {
    id: '3',
    title: 'Python 后端开发',
    company: companies[2],
    jobType: '后端开发',
    employmentType: '实习',
    salary: '200-300/天',
    postedTime: '5天前',
    description: '参与后端服务开发，维护现有系统，优化性能和稳定性。',
    requirements: jobRequirements['3'],
    skills: ['Python']
  },
  {
    id: '4',
    title: '产品经理',
    company: companies[3],
    jobType: '产品',
    employmentType: '全职远程',
    salary: '18-25K',
    postedTime: '1周前',
    description: '负责产品规划和设计，推动产品迭代，与各部门协调合作。',
    requirements: jobRequirements['4'],
    skills: ['Figma', '数据分析']
  }
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'React 实战课程：从入门到精通',
    category: 'React',
    difficulty: '中级',
    thumbnail: 'https://via.placeholder.com/400x250/2563eb/ffffff?text=React',
    instructor: '王老师',
    instructorAvatar: 'https://via.placeholder.com/40x40/2563eb/ffffff?text=王',
    duration: '12小时',
    enrollmentCount: 12450,
    description: '全面学习 React 核心概念，包括 Hooks、状态管理、路由等'
  },
  {
    id: '2',
    title: 'Figma 设计基础与实践',
    category: 'Figma',
    difficulty: '入门',
    thumbnail: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Figma',
    instructor: '李老师',
    instructorAvatar: 'https://via.placeholder.com/40x40/f59e0b/ffffff?text=李',
    duration: '8小时',
    enrollmentCount: 8320,
    description: '从零开始学习 Figma，掌握界面设计的基本技能'
  },
  {
    id: '3',
    title: 'Python 数据分析入门',
    category: 'Python',
    difficulty: '初级',
    thumbnail: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Python',
    instructor: '张老师',
    instructorAvatar: 'https://via.placeholder.com/40x40/10b981/ffffff?text=张',
    duration: '15小时',
    enrollmentCount: 15670,
    description: '使用 Python 进行数据处理、分析和可视化'
  },
  {
    id: '4',
    title: '商务英语口语进阶',
    category: '英语',
    difficulty: '中级',
    thumbnail: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=English',
    instructor: 'Sarah',
    instructorAvatar: 'https://via.placeholder.com/40x40/8b5cf6/ffffff?text=S',
    duration: '20小时',
    enrollmentCount: 9240,
    description: '提升职场英语沟通能力，从容应对远程工作场景'
  },
  {
    id: '5',
    title: 'TypeScript 高级编程',
    category: 'TypeScript',
    difficulty: '高级',
    thumbnail: 'https://via.placeholder.com/400x250/ef4444/ffffff?text=TS',
    instructor: '刘老师',
    instructorAvatar: 'https://via.placeholder.com/40x40/ef4444/ffffff?text=刘',
    duration: '10小时',
    enrollmentCount: 5680,
    description: '深入学习 TypeScript 高级特性和最佳实践'
  },
  {
    id: '6',
    title: 'Node.js 后端开发实战',
    category: 'Node.js',
    difficulty: '中级',
    thumbnail: 'https://via.placeholder.com/400x250/06b6d4/ffffff?text=Node.js',
    instructor: '陈老师',
    instructorAvatar: 'https://via.placeholder.com/40x40/06b6d4/ffffff?text=陈',
    duration: '14小时',
    enrollmentCount: 7120,
    description: '使用 Node.js 和 Express 构建高性能后端服务'
  }
];

export const applications: Application[] = [
  {
    id: '1',
    job: jobs[0],
    status: '面试中',
    hrName: '王经理',
    hrAvatar: 'https://via.placeholder.com/40x40/2563eb/ffffff?text=王',
    hrOnline: true,
    messages: [
      { id: '1', sender: 'user', content: '您好，我对贵公司的前端开发岗位很感兴趣', timestamp: '10:30', isAI: false },
      { id: '2', sender: 'hr', content: '您好！感谢您的关注，请问方便进行面试吗？', timestamp: '10:35', isAI: false },
      { id: '3', sender: 'user', content: '可以的，我随时都可以', timestamp: '10:38', isAI: false }
    ],
    lastMessage: '可以的，我随时都可以',
    lastMessageTime: '10:38'
  },
  {
    id: '2',
    job: jobs[1],
    status: '初筛中',
    hrName: '李总监',
    hrAvatar: 'https://via.placeholder.com/40x40/f59e0b/ffffff?text=李',
    hrOnline: false,
    messages: [
      { id: '4', sender: 'user', content: '您好，我想申请UI/UX设计师岗位', timestamp: '09:20', isAI: false },
      { id: '5', sender: 'hr', content: '收到，我们会尽快进行初筛', timestamp: '09:25', isAI: false }
    ],
    lastMessage: '收到，我们会尽快进行初筛',
    lastMessageTime: '09:25'
  },
  {
    id: '3',
    job: jobs[3],
    status: '合同中',
    hrName: '张HR',
    hrAvatar: 'https://via.placeholder.com/40x40/8b5cf6/ffffff?text=张',
    hrOnline: true,
    messages: [
      { id: '6', sender: 'hr', content: '恭喜您通过面试！合同已发送到邮箱', timestamp: '14:00', isAI: false },
      { id: '7', sender: 'user', content: '太好了，我马上查看', timestamp: '14:05', isAI: false }
    ],
    lastMessage: '太好了，我马上查看',
    lastMessageTime: '14:05'
  }
];

export const mockProfile: UserProfile = {
  id: '1',
  name: '林小明',
  email: 'xiaoming@example.com',
  phone: '13800138000',
  avatar: 'https://via.placeholder.com/80x80/2563eb/ffffff?text=林',
  location: '北京',
  bio: '热爱前端开发，追求代码质量和用户体验',
  education: [
    {
      id: '1',
      school: '清华大学',
      major: '计算机科学与技术',
      degree: '本科',
      startDate: '2019-09',
      endDate: '2023-06',
      gpa: '3.8/4.0'
    }
  ],
  workExperience: [],
  internshipExperience: [
    {
      id: '1',
      company: '某科技公司',
      position: '前端实习',
      startDate: '2022-07',
      endDate: '2022-12',
      description: [
        '参与公司官网的前端开发',
        '使用 React 和 TypeScript 构建响应式页面',
        '优化页面加载速度，提升用户体验'
      ]
    }
  ],
  campusExperience: [
    {
      id: '1',
      organization: '清华大学计算机协会',
      position: '技术部部长',
      startDate: '2021-09',
      endDate: '2022-06',
      description: [
        '组织技术分享会',
        '带领团队开发校园活动平台',
        '指导新生学习编程技术'
      ]
    }
  ],
  skills: ['React', 'TypeScript', 'JavaScript', 'CSS', 'HTML', 'Git'],
  sections: [
    { id: '1', title: '个人简介', enabled: true, order: 1 },
    { id: '2', title: '教育经历', enabled: true, order: 2 },
    { id: '3', title: '工作经历', enabled: true, order: 3 },
    { id: '4', title: '实习经历', enabled: true, order: 4 },
    { id: '5', title: '校园经历', enabled: true, order: 5 },
    { id: '6', title: '技能', enabled: true, order: 6 }
  ]
};
