import { useState, useRef } from 'react';
import { Download, Sparkles, Languages, Plus, Trash2, GripVertical } from 'lucide-react';
import { mockProfile } from '../constants';
import { Education, InternshipExperience, CampusExperience, ResumeSection } from '../types';

export default function Profile() {
  const [profile, setProfile] = useState(mockProfile);
  const [fontSize, setFontSize] = useState(12);
  const [showAIOptimize, setShowAIOptimize] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);

  const toggleSection = (sectionId: string) => {
    setProfile({
      ...profile,
      sections: profile.sections.map((section: ResumeSection) =>
        section.id === sectionId ? { ...section, enabled: !section.enabled } : section
      )
    });
  };

  const updateProfile = (updates: Partial<typeof profile>) => {
    setProfile({ ...profile, ...updates });
  };

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      school: '',
      major: '',
      degree: '',
      startDate: '',
      endDate: '',
      gpa: ''
    };
    setProfile({ ...profile, education: [...profile.education, newEducation] });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setProfile({
      ...profile,
      education: profile.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    });
  };

  const removeEducation = (id: string) => {
    setProfile({ ...profile, education: profile.education.filter(edu => edu.id !== id) });
  };



  const addInternshipExperience = () => {
    const newInternship: InternshipExperience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: []
    };
    setProfile({ ...profile, internshipExperience: [...profile.internshipExperience, newInternship] });
  };

  const updateInternshipExperience = (id: string, field: keyof InternshipExperience, value: string | string[]) => {
    setProfile({
      ...profile,
      internshipExperience: profile.internshipExperience.map(intern => intern.id === id ? { ...intern, [field]: value } : intern)
    });
  };

  const removeInternshipExperience = (id: string) => {
    setProfile({ ...profile, internshipExperience: profile.internshipExperience.filter(intern => intern.id !== id) });
  };

  const addCampusExperience = () => {
    const newCampus: CampusExperience = {
      id: Date.now().toString(),
      organization: '',
      position: '',
      startDate: '',
      endDate: '',
      description: []
    };
    setProfile({ ...profile, campusExperience: [...profile.campusExperience, newCampus] });
  };

  const updateCampusExperience = (id: string, field: keyof CampusExperience, value: string | string[]) => {
    setProfile({
      ...profile,
      campusExperience: profile.campusExperience.map(campus => campus.id === id ? { ...campus, [field]: value } : campus)
    });
  };

  const removeCampusExperience = (id: string) => {
    setProfile({ ...profile, campusExperience: profile.campusExperience.filter(campus => campus.id !== id) });
  };

  const handleDownload = () => {
    if (resumeRef.current) {
      window.print();
    }
  };

  const handleAIOptimize = () => {
    setShowAIOptimize(true);
  };

  const getEnabledSections = () => profile.sections.filter(section => section.enabled).sort((a, b) => a.order - b.order);

  return (
    <div className="h-full flex bg-slate-50">
      <div className="w-[480px] bg-white border-r border-slate-200 overflow-y-auto scrollbar-thin p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">简历编辑器</h2>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors" title="中英翻译">
              <Languages className="w-5 h-5" />
            </button>
            <button
              onClick={handleAIOptimize}
              className="px-4 py-2 bg-purple-50 text-purple-600 font-medium rounded-lg hover:bg-purple-100 transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              智能一页纸
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              下载简历
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-600">字号</label>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            >
              <option value={10}>10pt</option>
              <option value={11}>11pt</option>
              <option value={12}>12pt</option>
              <option value={14}>14pt</option>
            </select>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 rounded-xl p-4">
            <h3 className="font-semibold text-slate-900 mb-4">板块管理</h3>
            <div className="space-y-2">
              {profile.sections.map(section => (
                <div
                  key={section.id}
                  className="flex items-center gap-3 p-3 bg-white rounded-lg"
                >
                  <GripVertical className="w-4 h-4 text-slate-400 cursor-move" />
                  <button
                    onClick={() => toggleSection(section.id)}
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                      section.enabled ? 'bg-blue-500 border-blue-500' : 'border-slate-300'
                    }`}
                  >
                    {section.enabled && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span className="flex-1 text-sm font-medium text-slate-700">{section.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">基本信息</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600 block mb-1">姓名</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 block mb-1">邮箱</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => updateProfile({ email: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 block mb-1">电话</label>
                <input
                  type="text"
                  value={profile.phone}
                  onChange={(e) => updateProfile({ phone: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 block mb-1">城市</label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => updateProfile({ location: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 block mb-1">个人简介</label>
                <textarea
                  value={profile.bio}
                  onChange={(e) => updateProfile({ bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>
            </div>
          </div>

          {profile.sections.find(s => s.title === '教育经历')?.enabled && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">教育经历</h3>
                <button
                  onClick={addEducation}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                {profile.education.map(edu => (
                  <div key={edu.id} className="p-4 bg-slate-50 rounded-xl relative">
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-medium text-slate-500 block mb-1">学校</label>
                        <input
                          type="text"
                          value={edu.school}
                          onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-500 block mb-1">专业</label>
                        <input
                          type="text"
                          value={edu.major}
                          onChange={(e) => updateEducation(edu.id, 'major', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium text-slate-500 block mb-1">开始时间</label>
                          <input
                            type="text"
                            value={edu.startDate}
                            onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                            placeholder="2019-09"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-slate-500 block mb-1">结束时间</label>
                          <input
                            type="text"
                            value={edu.endDate}
                            onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                            placeholder="2023-06"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {profile.sections.find(s => s.title === '实习经历')?.enabled && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">实习经历</h3>
                <button
                  onClick={addInternshipExperience}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                {profile.internshipExperience.map(intern => (
                  <div key={intern.id} className="p-4 bg-slate-50 rounded-xl relative">
                    <button
                      onClick={() => removeInternshipExperience(intern.id)}
                      className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-medium text-slate-500 block mb-1">公司</label>
                        <input
                          type="text"
                          value={intern.company}
                          onChange={(e) => updateInternshipExperience(intern.id, 'company', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-500 block mb-1">职位</label>
                        <input
                          type="text"
                          value={intern.position}
                          onChange={(e) => updateInternshipExperience(intern.id, 'position', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium text-slate-500 block mb-1">开始时间</label>
                          <input
                            type="text"
                            value={intern.startDate}
                            onChange={(e) => updateInternshipExperience(intern.id, 'startDate', e.target.value)}
                            placeholder="2022-07"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-slate-500 block mb-1">结束时间</label>
                          <input
                            type="text"
                            value={intern.endDate}
                            onChange={(e) => updateInternshipExperience(intern.id, 'endDate', e.target.value)}
                            placeholder="2022-12"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {profile.sections.find(s => s.title === '校园经历')?.enabled && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">校园经历</h3>
                <button
                  onClick={addCampusExperience}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                {profile.campusExperience.map(campus => (
                  <div key={campus.id} className="p-4 bg-slate-50 rounded-xl relative">
                    <button
                      onClick={() => removeCampusExperience(campus.id)}
                      className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-medium text-slate-500 block mb-1">组织名称</label>
                        <input
                          type="text"
                          value={campus.organization}
                          onChange={(e) => updateCampusExperience(campus.id, 'organization', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-500 block mb-1">职位</label>
                        <input
                          type="text"
                          value={campus.position}
                          onChange={(e) => updateCampusExperience(campus.id, 'position', e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-medium text-slate-500 block mb-1">开始时间</label>
                          <input
                            type="text"
                            value={campus.startDate}
                            onChange={(e) => updateCampusExperience(campus.id, 'startDate', e.target.value)}
                            placeholder="2021-09"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-slate-500 block mb-1">结束时间</label>
                          <input
                            type="text"
                            value={campus.endDate}
                            onChange={(e) => updateCampusExperience(campus.id, 'endDate', e.target.value)}
                            placeholder="2022-06"
                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {profile.sections.find(s => s.title === '技能')?.enabled && (
            <div>
              <h3 className="font-semibold text-slate-900 mb-4">技能</h3>
              <div className="p-4 bg-slate-50 rounded-xl">
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill, index) => (
                    <span key={index} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 p-8 overflow-y-auto scrollbar-thin bg-slate-100">
        <div
          ref={resumeRef}
          className="max-w-2xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden"
          style={{ fontSize: `${fontSize}pt` }}
        >
          <div className="bg-slate-900 text-white px-8 py-6">
            <h1 className="text-2xl font-bold mb-2">{profile.name}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span>{profile.email}</span>
              <span>|</span>
              <span>{profile.phone}</span>
              <span>|</span>
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="px-8 py-6 space-y-6">
            {getEnabledSections().map(section => {
              if (section.title === '个人简介') {
                return (
                  <div key={section.id}>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      个人简介
                    </h2>
                    <p className="text-slate-700 leading-relaxed">{profile.bio}</p>
                  </div>
                );
              }

              if (section.title === '教育经历' && profile.education.length > 0) {
                return (
                  <div key={section.id}>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      教育经历
                    </h2>
                    <div className="space-y-4">
                      {profile.education.map(edu => (
                        <div key={edu.id}>
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-slate-900">{edu.school}</h3>
                            <span className="text-sm text-slate-500">{edu.startDate} - {edu.endDate}</span>
                          </div>
                          <p className="text-slate-600">{edu.major} · {edu.degree}</p>
                          {edu.gpa && <p className="text-sm text-slate-500">GPA: {edu.gpa}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (section.title === '实习经历' && profile.internshipExperience.length > 0) {
                return (
                  <div key={section.id}>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      实习经历
                    </h2>
                    <div className="space-y-4">
                      {profile.internshipExperience.map(intern => (
                        <div key={intern.id}>
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-slate-900">{intern.position} @ {intern.company}</h3>
                            <span className="text-sm text-slate-500">{intern.startDate} - {intern.endDate}</span>
                          </div>
                          <ul className="list-disc list-inside text-slate-600 space-y-1">
                            {intern.description.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (section.title === '校园经历' && profile.campusExperience.length > 0) {
                return (
                  <div key={section.id}>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      校园经历
                    </h2>
                    <div className="space-y-4">
                      {profile.campusExperience.map(campus => (
                        <div key={campus.id}>
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-slate-900">{campus.position} · {campus.organization}</h3>
                            <span className="text-sm text-slate-500">{campus.startDate} - {campus.endDate}</span>
                          </div>
                          <ul className="list-disc list-inside text-slate-600 space-y-1">
                            {campus.description.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (section.title === '工作经历' && profile.workExperience.length > 0) {
                return (
                  <div key={section.id}>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      工作经历
                    </h2>
                    <div className="space-y-4">
                      {profile.workExperience.map(work => (
                        <div key={work.id}>
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-slate-900">{work.position} @ {work.company}</h3>
                            <span className="text-sm text-slate-500">{work.startDate} - {work.endDate}</span>
                          </div>
                          <ul className="list-disc list-inside text-slate-600 space-y-1">
                            {work.description.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (section.title === '技能' && profile.skills.length > 0) {
                return (
                  <div key={section.id}>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      技能
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>
      </div>

      {showAIOptimize && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 m-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">AI 智能优化</h3>
            </div>
            <p className="text-slate-600 mb-4">
              AI 将帮您优化简历措辞，突出亮点，使简历更专业、更吸引人。
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowAIOptimize(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setShowAIOptimize(false)}
                className="flex-1 px-4 py-2.5 bg-purple-600 text-white font-medium rounded-xl hover:bg-purple-700 active:scale-95 transition-all"
              >
                开始优化
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
