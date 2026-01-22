import { useState } from 'react';
import Header from './components/Header';
import RecruitmentSquareWithSupabase from './components/RecruitmentSquareWithSupabase';
import ApplicationProgress from './components/ApplicationProgress';
import SkillLearning from './components/SkillLearning';
import Profile from './components/Profile';

export type TabType = 'recruitment' | 'progress' | 'skills' | 'profile';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('recruitment');
  const [selectedSkill, setSelectedSkill] = useState<string>('');

  const handleSkillSelect = (skill: string) => {
    setActiveTab('skills');
    setSelectedSkill(skill);
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-hidden">
        {activeTab === 'recruitment' && (
          <RecruitmentSquareWithSupabase onSkillSelect={handleSkillSelect} />
        )}
        {activeTab === 'progress' && <ApplicationProgress />}
        {activeTab === 'skills' && <SkillLearning selectedSkill={selectedSkill} />}
        {activeTab === 'profile' && <Profile />}
      </main>
    </div>
  );
}

export default App;
