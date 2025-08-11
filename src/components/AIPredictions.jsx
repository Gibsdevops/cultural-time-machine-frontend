// src/components/AIPredictions.jsx

import React from 'react';

const AIPredictions = ({ predictions }) => {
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
      <h4 className="text-2xl font-semibold">AI Cultural Predictions</h4>
      <div className="grid md:grid-cols-2 gap-6">
        {predictions.map((pred, index) => (
          <div key={index} className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl p-6 border border-blue-500/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h5 className="text-lg font-semibold text-blue-300">{pred.category}</h5>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs text-white/60">Timeline: {pred.timeline}</span>
                  <div className={`px-2 py-1 rounded-full text-xs bg-gradient-to-r ${getSeverityColor(pred.impact)} text-black`}>
                    {pred.impact} impact
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-400">
                  {pred.confidence}%
                </div>
                <div className="text-xs text-white/60">confidence</div>
              </div>
            </div>
            <p className="text-white/90">{pred.prediction}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIPredictions;