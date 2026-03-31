import React from 'react';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Briefcase, Trophy } from 'lucide-react';

const About = ({ data }) => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <section id="about" className="relative py-32 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`transition-all duration-1000 transform ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-transparent bg-clip-text">
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
          </div>

          {/* Bio */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/10">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                {data.bio}
              </p>
            </div>

            {/* Highlight Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-cyan-500/20">
                <GraduationCap className="w-8 h-8 text-cyan-400 mb-3" />
                <h3 className="text-xl font-semibold text-white mb-2">Education</h3>
                <p className="text-gray-400">B.E. in Information Science Engineering with 8.42 CGPA</p>
              </div>

              <div className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-cyan-500/20">
                <Briefcase className="w-8 h-8 text-cyan-400 mb-3" />
                <h3 className="text-xl font-semibold text-white mb-2">Experience</h3>
                <p className="text-gray-400">Web Developer Intern at Innovative Staffing Solutions</p>
              </div>

              <div className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-cyan-500/20">
                <Trophy className="w-8 h-8 text-cyan-400 mb-3" />
                <h3 className="text-xl font-semibold text-white mb-2">Achievements</h3>
                <p className="text-gray-400">Finalist in HackTechFusion 3.0 & Multiple Certifications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;