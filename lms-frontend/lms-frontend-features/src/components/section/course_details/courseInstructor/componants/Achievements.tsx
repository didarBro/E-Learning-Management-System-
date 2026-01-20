import React from 'react';
import { Briefcase, Calendar, BookOpen, Mic, Users, Code } from 'lucide-react';

interface Achievement {
  id: number;
  text: string;
  icon: React.ReactNode;
}

const AchievementsCard: React.FC = () => {
  const achievements: Achievement[] = [
    { 
      id: 1, 
      text: 'Senior Full Stack Developer at Google',
      icon: <Briefcase className="w-5 h-5" />
    },
    { 
      id: 2, 
      text: '10+ years of industry experience',
      icon: <Calendar className="w-5 h-5" />
    },
    { 
      id: 3, 
      text: 'Published author of "Modern React Patterns"',
      icon: <BookOpen className="w-5 h-5" />
    },
    { 
      id: 4, 
      text: 'Speaker at React Conference 2023',
      icon: <Mic className="w-5 h-5" />
    },
    { 
      id: 5, 
      text: 'Mentor to 500+ developers worldwide',
      icon: <Users className="w-5 h-5" />
    },
    { 
      id: 6, 
      text: 'Contributor to open-source React projects',
      icon: <Code className="w-5 h-5" />
    }
  ];

  return (
    <div className=" ">
      <div className="bg-white rounded-lg    border border-gray-200 p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Achievements & Experience
        </h2>
        
        <div className="space-y-4">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 mt-1 text-blue-600">
                {achievement.icon}
              </div>
              <p className="text-gray-700 text-lg">
                {achievement.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AchievementsCard;