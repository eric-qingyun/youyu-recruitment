import React, { useState } from 'react';
import { Send, Smile, Paperclip, Sparkles, CheckCircle2, Clock, FileText } from 'lucide-react';
import { applications } from '../constants';
import { ApplicationStatus, Message } from '../types';

export default function ApplicationProgress() {
  const [selectedApp, setSelectedApp] = useState(applications[0]);
  const [filterStatus, setFilterStatus] = useState<ApplicationStatus | 'all'>('all');

  const statusColors = {
    '初筛中': 'bg-amber-100 text-amber-700',
    '面试中': 'bg-blue-100 text-blue-700',
    '合同中': 'bg-green-100 text-green-700',
    '已结束': 'bg-slate-100 text-slate-700'
  };

  const statusIcons = {
    '初筛中': Clock,
    '面试中': Sparkles,
    '合同中': FileText,
    '已结束': CheckCircle2
  };

  const statusProgress = {
    '初筛中': '项目已推进至：初筛阶段',
    '面试中': '项目已推进至：面试邀约中',
    '合同中': '项目已推进至：合同协商中',
    '已结束': '项目已结束'
  };

  const filteredApps = filterStatus === 'all'
    ? applications
    : applications.filter(app => app.status === (filterStatus as ApplicationStatus));

  return (
    <div className="h-full flex">
      <aside className="w-80 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">求职进度</h2>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setFilterStatus('all')}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filterStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              全部
            </button>
            {['初筛中', '面试中', '合同中'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status as ApplicationStatus)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-3">
          {filteredApps.map(app => (
            <div
              key={app.id}
              onClick={() => setSelectedApp(app)}
              className={`p-4 rounded-xl cursor-pointer transition-all ${
                selectedApp.id === app.id
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'bg-slate-50 border-2 border-transparent hover:bg-slate-100'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-600">
                  {app.job.company.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-slate-900 text-sm truncate">{app.job.title}</h3>
                  <p className="text-xs text-slate-500 truncate">{app.job.company.name}</p>
                  <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                    {app.status}
                  </span>
                </div>
              </div>
              <div className="mt-3 text-xs text-slate-400 line-clamp-1">
                {app.lastMessage}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <div className="flex-1 flex flex-col bg-slate-50">
        {selectedApp && (
          <>
            <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                    {selectedApp.hrName.charAt(0)}
                  </div>
                  {selectedApp.hrOnline && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{selectedApp.hrName}</h3>
                  <p className="text-sm text-slate-500">{selectedApp.hrOnline ? '在线' : '离线'}</p>
                </div>
              </div>
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${statusColors[selectedApp.status as ApplicationStatus]} flex items-center gap-2`}>
                {React.createElement(statusIcons[selectedApp.status as ApplicationStatus], { className: 'w-4 h-4' })}
                {selectedApp.job.title}
              </div>
            </div>

            <div className={`bg-blue-50 border-b border-blue-100 px-6 py-3 text-sm text-blue-700 font-medium flex items-center gap-2`}>
              <Clock className="w-4 h-4" />
              {statusProgress[selectedApp.status as ApplicationStatus]}
            </div>

              <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-4">
              {selectedApp.messages.map((message: Message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-md px-4 py-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-md'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-md'
                  }`}
                  >
                    {message.isAI && (
                      <div className="flex items-center gap-1 mb-2 text-xs opacity-70">
                        <Sparkles className="w-3 h-3" />
                        AI 建议
                      </div>
                    )}
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border-t border-slate-200 p-4">
              <div className="flex items-end gap-3 max-w-4xl mx-auto">
                <div className="flex gap-2">
                  <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                    <Smile className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                    <Paperclip className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus-within:border-blue-500 transition-colors">
                  <textarea
                    placeholder="输入消息..."
                    className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 resize-none focus:outline-none h-12"
                    rows={1}
                  />
                </div>
                <button className="px-4 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  发送
                </button>
              </div>
              <div className="flex items-center gap-3 max-w-4xl mx-auto mt-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-600 text-sm font-medium rounded-lg hover:bg-purple-100 transition-colors">
                  <Sparkles className="w-4 h-4" />
                  AI 润色
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-600 text-sm font-medium rounded-lg hover:bg-amber-100 transition-colors">
                  <Sparkles className="w-4 h-4" />
                  AI 回复建议
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
