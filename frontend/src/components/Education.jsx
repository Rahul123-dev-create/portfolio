import React from 'react';
import { useInView } from 'react-intersection-observer';
import { Card } from './ui/card';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education = ({ education, certifications }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <section id="education" className="relative py-32 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref}>
          {/* Education Section */}
          <div className={`mb-20 transition-all duration-1000 transform ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-transparent bg-clip-text">
                  Education
                </span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {education.map((edu, index) => (
                <Card
                  key={edu.id}
                  className={`group relative bg-gray-900/80 backdrop-blur-sm border-gray-800 hover:border-cyan-500 p-6 md:p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-1 ${
                    inView ? 'animate-fade-in' : 'opacity-0'
                  }`}
                  style={{
                    animationDelay: `${index * 150}ms`
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/30 group-hover:bg-cyan-500/20 transition-colors duration-300">
                      <GraduationCap className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                            {edu.degree}
                          </h3>
                          {edu.field && (
                            <p className="text-cyan-400 mt-1">{edu.field}</p>
                          )}
                        </div>
                        {edu.current && (
                          <span className="px-3 py-1 text-xs bg-green-500/20 text-green-400 border border-green-500/50 rounded-full font-semibold">
                            Pursuing
                          </span>
                        )}
                      </div>
                      <p className="text-lg text-gray-300 mb-2">{edu.institution}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {edu.year}
                        </span>
                        {edu.cgpa && (
                          <span className="text-cyan-400 font-semibold">
                            CGPA: {edu.cgpa}
                          </span>
                        )}
                        {edu.percentage && (
                          <span className="text-cyan-400 font-semibold">
                            {edu.percentage}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div className={`transition-all duration-1000 delay-300 transform ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}>
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-transparent bg-clip-text">
                  Certifications
                </span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <Card
                  key={cert.id}
                  className={`group relative bg-gray-900/80 backdrop-blur-sm border-gray-800 hover:border-cyan-500 p-6 transition-all duration-500 hover:shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 ${
                    inView ? 'animate-scale-in' : 'opacity-0'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <Award className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300 leading-snug">
                        {cert.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-cyan-400 mb-1">{cert.provider}</p>
                  <p className="text-xs text-gray-400">{cert.year}</p>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 rounded-lg transition-all duration-300 pointer-events-none" />
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .animate-scale-in {
          animation: scale-in 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Education;