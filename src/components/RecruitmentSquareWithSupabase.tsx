import { useState, useEffect } from 'react';
import { Search, Check } from 'lucide-react';
import { getJobs, Job } from '../api/jobs';
import { JobType, EmploymentType, SkillType } from '../types';
import JobDetail from './JobDetail';
import { Job as JobFromTypes } from '../types';

// 将数据库 Job 转换为 UI 组件所需的 Job 类型
const convertJobToUI = (dbJob: Job): JobFromTypes => ({
  id: dbJob.id,
  title: dbJob.title,
  company: {
    id: dbJob.id,
    name: dbJob.company_name,
    logo: dbJob.company_logo,
    scale: dbJob.company_scale,
    financingRound: dbJob.company_financing_round,
    vision: dbJob.company_vision,
    rating: dbJob.company_rating,
    reviewCount: dbJob.company_review_count
  },
  jobType: dbJob.job_type as JobType,
  employmentType: dbJob.employment_type as EmploymentType,
  salary: dbJob.salary,
  salaryStructure: dbJob.base_salary ? {
    baseSalary: dbJob.base_salary,
    subsidy: dbJob.subsidy || []
  } : undefined,
  postedTime: dbJob.posted_time,
  description: dbJob.description,
  requirements: (dbJob.requirements || []).map((req: any) => ({
    id: req.id,
    content: req.content,
    priority: req.priority as '必选' | '优选' | '加分'
  })),
  skills: dbJob.skills as SkillType[]
});

export default function RecruitmentSquareWithSupabase({ onSkillSelect }: { onSkillSelect: (skill: string) => void }) {
  const [selectedJob, setSelectedJob] = useState<JobFromTypes | null>(null);
  const [dbJobs, setDbJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJobTypes, setSelectedJobTypes] = useState<JobType[]>([]);
  const [selectedEmpTypes, setSelectedEmpTypes] = useState<EmploymentType[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const jobTypes: JobType[] = ['前端开发', '设计', '后端开发', '产品', '运营', '测试', '数据'];
  const empTypes: EmploymentType[] = ['全职远程', '实习', '兼职', '项目制'];
  const allSkills: SkillType[] = ['React', 'Figma', 'Python', '英语', 'TypeScript', 'Node.js', 'UI/UX', '数据分析', 'Tailwind CSS'];

  // 从数据库加载职位数据
  useEffect(() => {
    loadJobs();
  }, []);

  // 根据筛选条件加载职位
  useEffect(() => {
    loadJobs();
  }, [selectedJobTypes, selectedEmpTypes, selectedSkills, searchTerm]);

  const loadJobs = async () => {
    setLoading(true);
    const filters = {
      searchTerm: searchTerm || undefined,
      jobType: selectedJobTypes.length > 0 ? selectedJobTypes[0] : undefined,
      employmentType: selectedEmpTypes.length > 0 ? selectedEmpTypes[0] : undefined,
      skills: selectedSkills.length > 0 ? selectedSkills : undefined,
    };
    const data = await getJobs(filters);
    setDbJobs(data);
    setLoading(false);

    // 如果没有选中的职位且数据不为空，默认选中第一个
    if (!selectedJob && data.length > 0) {
      setSelectedJob(convertJobToUI(data[0]));
    }
  };

  const toggleFilter = <T,>(value: T, selected: T[], setSelected: (val: T[]) => void) => {
    if (selected.includes(value)) {
      setSelected(selected.filter(v => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  return (
    <div className="h-full flex">
      <aside className="w-64 bg-white border-r border-slate-200 p-6 overflow-y-auto scrollbar-thin">
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">搜索</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="搜索职位或公司"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">岗位类型</h3>
          <div className="space-y-2">
            {jobTypes.map(type => (
              <label key={type} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedJobTypes.includes(type)}
                  onChange={() => toggleFilter(type, selectedJobTypes, setSelectedJobTypes)}
                  className="hidden"
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                  selectedJobTypes.includes(type)
                    ? 'bg-blue-500 border-blue-500'
                    : 'border-slate-300 group-hover:border-slate-400'
                }`}>
                  {selectedJobTypes.includes(type) && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm text-slate-700">{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">就业类型</h3>
          <div className="space-y-2">
            {empTypes.map(type => (
              <label key={type} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedEmpTypes.includes(type)}
                  onChange={() => toggleFilter(type, selectedEmpTypes, setSelectedEmpTypes)}
                  className="hidden"
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                  selectedEmpTypes.includes(type)
                    ? 'bg-blue-500 border-blue-500'
                    : 'border-slate-300 group-hover:border-slate-400'
                }`}>
                  {selectedEmpTypes.includes(type) && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm text-slate-700">{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">技能类型</h3>
          <div className="space-y-2">
            {allSkills.map(skill => (
              <label key={skill} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedSkills.includes(skill)}
                  onChange={() => toggleFilter(skill, selectedSkills, setSelectedSkills)}
                  className="hidden"
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                  selectedSkills.includes(skill)
                    ? 'bg-blue-500 border-blue-500'
                    : 'border-slate-300 group-hover:border-slate-400'
                }`}>
                  {selectedSkills.includes(skill) && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm text-slate-700">{skill}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>

      <div className="w-96 bg-slate-50 border-r border-slate-200 p-6 overflow-y-auto scrollbar-thin">
        {loading ? (
          <div className="flex items-center justify-center h-full text-slate-500">
            加载中...
          </div>
        ) : dbJobs.length === 0 ? (
          <div className="flex items-center justify-center h-full text-slate-500">
            没有找到符合条件的职位
          </div>
        ) : (
          <div className="space-y-4">
            {dbJobs.map((job: any) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(convertJobToUI(job))}
                className={`p-4 bg-white rounded-2xl cursor-pointer transition-all duration-300 ${
                  selectedJob?.id === job.id
                    ? 'border-2 border-blue-500 shadow-lg'
                    : 'border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-600">
                    {job.company_name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 truncate">{job.title}</h3>
                    <p className="text-sm text-slate-600 truncate">{job.company_name}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm font-medium text-blue-600">{job.salary}</span>
                      <span className="text-xs text-slate-400">{job.posted_time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedJob && <JobDetail job={selectedJob} onSkillSelect={onSkillSelect} />}
    </div>
  );
}
