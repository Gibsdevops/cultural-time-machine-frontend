// src/components/QuickStats.jsx - Corrected Version

import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';

const QuickStats = ({ culturalItems = [], backendConnected, isMobile }) => {
  const analyzedItemsCount = culturalItems.filter(item => item.processing_status === 'completed').length;
  const processingItemsCount = culturalItems.filter(item => item.processing_status === 'processing').length;
  const aiInsightsGeneratedCount = culturalItems.filter(item => item.cultural_analysis).length;

  return (
    <div className={`grid gap-4 ${isMobile ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'}`}>
      <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl p-4 border border-indigo-500/20 text-center transform hover:scale-105 transition-all">
        <div className="text-2xl font-bold text-cyan-400">
          {culturalItems.length}
        </div>
        <div className="text-xs text-white/70">Cultural Items</div>
        <div className={`w-2 h-2 rounded-full mx-auto mt-2 ${
          backendConnected ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'
        }`}></div>
      </div>
      
      <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-4 border border-green-500/20 text-center transform hover:scale-105 transition-all">
        <div className="text-2xl font-bold text-green-400">
          {analyzedItemsCount}
        </div>
        <div className="text-xs text-white/70">Analyzed</div>
        <div className="w-2 h-2 rounded-full mx-auto mt-2 bg-green-400"></div>
      </div>
      
      <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl p-4 border border-yellow-500/20 text-center transform hover:scale-105 transition-all">
        <div className="text-2xl font-bold text-yellow-400">
          {processingItemsCount}
        </div>
        <div className="text-xs text-white/70">Processing</div>
        <div className="w-2 h-2 rounded-full mx-auto mt-2 bg-yellow-400 animate-pulse"></div>
      </div>
      
      <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-500/20 text-center transform hover:scale-105 transition-all">
        <div className="text-2xl font-bold text-purple-400">
          {aiInsightsGeneratedCount}
        </div>
        <div className="text-xs text-white/70">AI Insights</div>
        <div className="w-2 h-2 rounded-full mx-auto mt-2 bg-purple-400"></div>
      </div>
    </div>
  );
};

export default QuickStats;