import { useState, useEffect } from 'react';
import { Clock, Users, ChevronRight } from 'lucide-react';
import { courses } from '../constants';
import { SkillType } from '../types';

interface SkillLearningProps {
  selectedSkill?: string;
}

const skillTypes: SkillType[] = ['React', 'Figma', 'Python', '英语', 'TypeScript', 'Node.js', 'UI/UX', '数据分析'];
const difficultyColors = {
  '入门': 'bg-green-100 text-green-700',
  '初级': 'bg-blue-100 text-blue-700',
  '中级': 'bg-amber-100 text-amber-700',
  '高级': 'bg-red-100 text-red-700'
};

export default function SkillLearning({ selectedSkill }: SkillLearningProps) {
  const [activeCategory, setActiveCategory] = useState<SkillType | 'all'>('all');

  useEffect(() => {
    if (selectedSkill && skillTypes.includes(selectedSkill as SkillType)) {
      setActiveCategory(selectedSkill as SkillType);
    }
  }, [selectedSkill]);

  const filteredCourses = activeCategory === 'all'
    ? courses
    : courses.filter(course => course.category === activeCategory);

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto scrollbar-hide pb-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            全部
          </button>
          {skillTypes.map(skill => (
            <button
              key={skill}
              onClick={() => setActiveCategory(skill)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === skill
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video bg-slate-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">{course.category.charAt(0)}</span>
                </div>
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[course.difficulty as '入门' | '初级' | '中级' | '高级']}`}>
                      {course.difficulty}
                    </span>
                  </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-slate-600">
                  {course.category}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                    {course.instructor.charAt(0)}
                  </div>
                  <span className="text-sm text-slate-600">{course.instructor}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.enrollmentCount.toLocaleString()}人报名</span>
                  </div>
                </div>

                <button className="w-full mt-4 py-2.5 bg-blue-50 text-blue-600 font-medium rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white">
                  开始学习
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
