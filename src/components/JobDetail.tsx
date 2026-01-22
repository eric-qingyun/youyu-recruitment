import { useState } from 'react';
import { Play, Star, Building, DollarSign, Video } from 'lucide-react';
import { Job } from '../types';

interface JobDetailProps {
  job: Job;
  onSkillSelect: (skill: string) => void;
}

export default function JobDetail({ job, onSkillSelect }: JobDetailProps) {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const priorityColors = {
    '必选': 'bg-red-100 text-red-700',
    '优选': 'bg-amber-100 text-amber-700',
    '加分': 'bg-green-100 text-green-700'
  };

  return (
    <div className="flex-1 bg-slate-50 overflow-y-auto scrollbar-thin">
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 animate-fade-in">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">{job.title}</h1>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold bg-gradient-to-br from-blue-500 to-blue-600">
                  {job.company.name.charAt(0)}
                </div>
                <span className="font-medium text-slate-700">{job.company.name}</span>
                <span className="text-slate-300">|</span>
                <span className="text-sm text-slate-500">{job.employmentType}</span>
              </div>
            </div>
            <button className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-md">
              立即投递
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {job.skills.map((skill, index) => (
              <button
                key={index}
                onClick={() => onSkillSelect(skill)}
                className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                {skill}
              </button>
            ))}
          </div>

          <p className="text-slate-700 leading-relaxed">{job.description}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 animate-fade-in-up">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">岗位要求</h2>
          <div className="space-y-3">
            {job.requirements.map(req => (
              <div key={req.id} className="flex items-start gap-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[req.priority]} flex-shrink-0`}>
                  {req.priority}
                </span>
                <span className="text-slate-700">{req.content}</span>
              </div>
            ))}
          </div>
        </div>

        {job.salaryStructure && (
          <div className="bg-blue-50 rounded-2xl shadow-sm p-6 mb-6 animate-fade-in-up">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
              薪资架构
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">基本薪资</span>
                <span className="font-semibold text-slate-900">{job.salaryStructure.baseSalary}</span>
              </div>
              {job.salaryStructure.subsidy.map((sub, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-slate-600">{sub.type}</span>
                  <span className="font-medium text-slate-900">{sub.amount}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {job.interviewRecords && job.interviewRecords.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 animate-fade-in-up">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Video className="w-5 h-5 text-blue-600" />
              过往面试
            </h2>
            <div className="flex gap-4 overflow-x-auto scrollbar-thin pb-2">
              {job.interviewRecords.map(record => (
                <div
                  key={record.id}
                  className="flex-shrink-0 w-64 bg-slate-50 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setPlayingVideo(record.id)}
                >
                  <div className="aspect-video bg-slate-200 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                    <Play className="w-12 h-12 text-white/80" />
                  </div>
                  <h3 className="font-medium text-slate-900">{record.candidateName}</h3>
                  <p className="text-sm text-slate-600">{record.position}</p>
                  <p className="text-xs text-slate-400 mt-1">{record.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-blue-50 rounded-2xl shadow-sm p-6 mb-6 animate-fade-in-up">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Building className="w-5 h-5 text-blue-600" />
            公司简介
          </h2>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-sm text-slate-500">公司规模</p>
              <p className="font-medium text-slate-900">{job.company.scale}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">融资轮次</p>
              <p className="font-medium text-slate-900">{job.company.financingRound}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">综合评分</p>
              <p className="font-medium text-slate-900 flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {job.company.rating}
              </p>
            </div>
          </div>
          <p className="text-slate-700 italic">"{job.company.vision}"</p>
        </div>

        {job.reviews && job.reviews.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6 animate-fade-in-up">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">综合评价</h2>
            <div className="space-y-4">
              {job.reviews.map(review => (
                <div key={review.id} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-medium text-slate-900">{review.author}</span>
                      <span className="text-sm text-slate-500 ml-2">{review.position}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-600">{review.comment}</p>
                  <p className="text-xs text-slate-400 mt-1">{review.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {playingVideo && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setPlayingVideo(null)}
        >
          <div className="w-3/4 max-w-4xl">
            <button className="absolute top-4 right-4 text-white hover:text-gray-300">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center">
              <Play className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
