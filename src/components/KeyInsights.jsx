// src/components/KeyInsights.jsx

import React from 'react';

const KeyInsights = ({ insights }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'trend': return '📈';
      case 'opportunity': return '💡';
      case 'risk': return '⚠️';
      case 'success': return '🎯';
      default: return '📊';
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
      <h4 className="text-2xl font-semibold">Key Cultural Insights</h4>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-500/20">
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{getInsightIcon(insight.type)}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="text-lg font-semibold">{insight.title}</h5>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getSeverityColor(insight.severity)} text-black`}>
                      {insight.type}
                    </span>
                  </div>
                </div>
                <p className="text-white/80">{insight.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyInsights;