import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Code, Server, Database, Cloud, Brain } from 'lucide-react';

const Skills = ({ data }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [activeTab, setActiveTab] = useState('languages');

  const categories = [
    { id: 'languages', label: 'Languages', icon: Code, data: data.languages },
    { id: 'frameworks', label: 'Frameworks', icon: Server, data: data.frameworks },
    { id: 'databases', label: 'Databases', icon: Database, data: data.databases },
    { id: 'tools', label: 'Tools & Cloud', icon: Cloud, data: data.tools },
    { id: 'ai', label: 'AI/ML', icon: Brain, data: data.ai }
  ];

  const activeCategory = categories.find(cat => cat.id === activeTab);

  return (
    <section id="skills" className="relative py-32 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`transition-all duration-1000 transform ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-transparent bg-clip-text">
                Skills & Expertise
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                    activeTab === category.id
                      ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/50'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeCategory?.data.map((skill, index) => (
              <Card
                key={skill.name}
                className={`group relative bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:border-cyan-500 p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20 ${
                  inView ? 'animate-slide-up' : 'opacity-0'
                }`}
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {skill.name}
                  </h3>
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50">
                    {skill.level}%
                  </Badge>
                </div>

                {/* Progress Bar */}
                <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: inView ? `${skill.level}%` : '0%'
                    }}
                  />
                </div>

                {/* 3D Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 rounded-lg transition-all duration-300 pointer-events-none" />
              </Card>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Skills;