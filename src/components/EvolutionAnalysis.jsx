// src/components/EvolutionAnalysis.jsx

import React from 'react';

const EvolutionAnalysis = ({ evolution, isMobile }) => {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'rituals': return '🎭';
      case 'music': return '🎵';
      case 'language': return '💬';
      case 'dress': return '👗';
      default: return '📋';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'from-red-400 to-orange-500';
      case 'medium': return 'from-yellow-400 to-orange-500';
      case 'low': return 'from-green-400 to-blue-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <h4 className={`font-semibold text-center mb-6 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
        Cultural Evolution Patterns
      </h4>
      
      <div className={`grid gap-6 ${isMobile ? 'grid-cols-1 md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-4'}`}>
        {Object.entries(evolution).map(([category, data]) => (
          <div key={category} className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">{getCategoryIcon(category)}</div>
              <h5 className="text-lg font-semibold capitalize">{category}</h5>
            </div>
            
            <div className="relative mb-4">
              <div className="w-full bg-white/20 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-cyan-400 to-purple-500 h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${data.score}%` }}
                />
              </div>
              <div className="text-center mt-2">
                <span className="text-xl font-bold text-cyan-400">{data.score}%</span>
              </div>
            </div>

            <div className="text-center space-y-2">
              <div className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getSeverityColor('medium')} text-black`}>
                {data.trend}
              </div>
              <div className="text-sm text-white/80">
                Change: <span className="text-green-400 font-medium">{data.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvolutionAnalysis;