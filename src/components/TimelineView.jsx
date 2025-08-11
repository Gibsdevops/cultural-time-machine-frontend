// src/components/TimelineView.jsx - Final Refactored Version

import React, { useState, useEffect } from 'react';
import { Play, Pause, Eye, ChevronLeft, ChevronRight, Users, Calendar, Zap, TrendingUp, Camera, ChevronRight as ChevronRightIcon } from 'lucide-react';
// Import your API service
import culturalAPI from '../services/culturalAPI';

const TimelineView = ({ selectedCulture, isPlaying, setIsPlaying }) => {
  const [currentPeriod, setCurrentPeriod] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [comparisonMode, setComparisonMode] = useState(false);
  const [comparisonPeriods, setComparisonPeriods] = useState([0, 4]);
  const [timelineData, setTimelineData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Safely access periods, defaulting to an empty array
  const periods = timelineData?.periods || [];
  const categories = ['all', 'rituals', 'music', 'language', 'dress'];
  
  // Fetches data from the API and processes it
  const fetchTimelineData = async (cultureId) => {
    if (!cultureId) return;

    setLoading(true);
    try {
      // ⚠️ FIX 1: culturalAPI.getItemsByCulture() now returns the array directly.
      const items = await culturalAPI.getItemsByCulture(cultureId);
      
      // Pass the fetched items directly to the processing function.
      const processedData = processItemsForTimeline(items);
      setTimelineData(processedData);
    } catch (error) {
      console.error('Failed to fetch timeline data:', error);
      setTimelineData(null); // Clear data on error
    } finally {
      setLoading(false);
    }
  };

  // Function to transform a list of items into a timeline structure
  const processItemsForTimeline = (items) => {
    // ⚠️ CRITICAL FIX 2: Add a check to ensure `items` is a valid array before proceeding.
    // This prevents the `TypeError: Cannot read properties of undefined (reading 'sort')`.
    if (!Array.isArray(items)) {
      console.warn("⚠️ Invalid data received for timeline, returning empty data structure.");
      return { periods: [] };
    }

    // ⚠️ CRITICAL FIX 3: Sort items chronologically using the correct property: `created_at`
    // The previous code was using a non-existent `date` property.
    items.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    
    const periodsMap = new Map();
    
    items.forEach(item => {
      const year = new Date(item.created_at).getFullYear();
      const periodKey = `${Math.floor(year / 25) * 25}s`; // Group by 25-year periods
      
      if (!periodsMap.has(periodKey)) {
        periodsMap.set(periodKey, {
          year: periodKey,
          title: `The Era of ${periodKey}`, // AI can generate better titles
          description: `A summary of cultural practices from the ${periodKey} period.`, // AI can generate this too
          categories: {}
        });
      }
      
      const period = periodsMap.get(periodKey);
      
      // ⚠️ CRITICAL FIX 4: Use the correct data property for the category.
      // We infer a category from `cultural_analysis` or default to a generic one.
      const inferredCategory = item.cultural_analysis?.toLowerCase().split(',')[0] || 'general';
      
      if (!period.categories[inferredCategory]) {
        period.categories[inferredCategory] = {
          title: inferredCategory.charAt(0).toUpperCase() + inferredCategory.slice(1),
          content: item.cultural_analysis || item.description,
          evolution: 'baseline', // Placeholder evolution data
          media: item.media_url ? '1 item' : 'No media'
        };
      }
    });
    
    return { periods: Array.from(periodsMap.values()) };
  };

  // Effect to fetch data when the selectedCulture changes
  useEffect(() => {
    fetchTimelineData(selectedCulture);
  }, [selectedCulture]);

  // Auto-play effect
  useEffect(() => {
    let interval;
    if (isPlaying && periods.length > 0) {
      interval = setInterval(() => {
        setCurrentPeriod(prev => (prev + 1) % periods.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, periods.length]);

  const getEvolutionColor = (evolution) => {
    switch (evolution) {
      case 'baseline': return 'from-green-400 to-emerald-500';
      case 'moderate': return 'from-yellow-400 to-orange-500';
      case 'significant': return 'from-orange-400 to-red-500';
      case 'revolutionary': return 'from-red-400 to-purple-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'rituals': return '🎭';
      case 'music': return '🎵';
      case 'language': return '💬';
      case 'dress': return '👗';
      default: return '📋';
    }
  };

  if (!selectedCulture) {
    return (
      <div className="text-center py-12">
        <Users className="w-16 h-16 mx-auto mb-4 text-white/50" />
        <h3 className="text-xl font-semibold mb-2">Select a Culture First</h3>
        <p className="text-white/70">Choose a culture above to explore its timeline</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <svg className="animate-spin h-16 w-16 text-white mx-auto mb-4" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <h3 className="text-xl font-semibold mb-2">Fetching cultural data for {selectedCulture}...</h3>
        <p className="text-white/70">Processing thousands of records to build the timeline</p>
      </div>
    );
  }

  if (periods.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="w-16 h-16 mx-auto mb-4 text-white/50" />
        <h3 className="text-xl font-semibold mb-2">No timeline data available</h3>
        <p className="text-white/70">There is no historical data to display for {selectedCulture} yet.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Timeline Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            {selectedCulture} Cultural Timeline
          </h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-gradient-to-r from-green-500 to-blue-500 p-3 rounded-full hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            <span className="text-sm text-white/70">
              {isPlaying ? 'Auto-playing' : 'Paused'}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setComparisonMode(!comparisonMode)}
            className={`px-4 py-2 rounded-lg transition-all ${comparisonMode ? 'bg-purple-500 text-white' : 'border border-white/30 text-white/70 hover:bg-white/10'}`}
          >
            <Eye className="w-4 h-4 inline mr-2" />
            Compare Periods
          </button>
          
          <div className="flex space-x-1">
            <button
              onClick={() => setCurrentPeriod(Math.max(0, currentPeriod - 1))}
              disabled={currentPeriod === 0}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPeriod(Math.min(periods.length - 1, currentPeriod + 1))}
              disabled={currentPeriod === periods.length - 1}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            <span className="mr-2">{category === 'all' ? '📋' : getCategoryIcon(category)}</span>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Period Navigation */}
      <div className="flex justify-center">
        <div className="flex space-x-2 bg-black/30 p-2 rounded-xl">
          {periods.map((period, index) => (
            <button
              key={index}
              onClick={() => setCurrentPeriod(index)}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentPeriod === index
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold'
                  : 'text-white/70 hover:bg-white/10'
              }`}
            >
              {period.year}
            </button>
          ))}
        </div>
      </div>

      {comparisonMode ? (
        /* Comparison View */
        <div className="grid md:grid-cols-2 gap-6">
          {comparisonPeriods.map((periodIndex, compIndex) => (
            <div key={compIndex} className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-purple-300">{periods[periodIndex]?.year}</h4>
                <select
                  value={periodIndex}
                  onChange={(e) => {
                    const newPeriods = [...comparisonPeriods];
                    newPeriods[compIndex] = parseInt(e.target.value);
                    setComparisonPeriods(newPeriods);
                  }}
                  className="bg-black/30 text-white rounded-lg px-3 py-1 text-sm"
                >
                  {periods.map((period, idx) => (
                    <option key={idx} value={idx}>{period.year}</option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-4">
                {Object.entries(periods[periodIndex]?.categories || {}).map(([category, data]) => {
                  if (selectedCategory !== 'all' && selectedCategory !== category) return null;
                  return (
                    <div key={category} className="bg-black/20 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-semibold flex items-center">
                          <span className="mr-2">{getCategoryIcon(category)}</span>
                          {data.title}
                        </h5>
                        <div className={`px-2 py-1 rounded-full text-xs bg-gradient-to-r ${getEvolutionColor(data.evolution)}`}>
                          {data.evolution}
                        </div>
                      </div>
                      <p className="text-sm text-white/80 mb-2">{data.content}</p>
                      <p className="text-xs text-white/60">{data.media}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Single Period View */
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-8 border border-indigo-500/20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-4 mb-4">
              <div className={`w-20 h-20 bg-gradient-to-br ${getEvolutionColor('baseline')} rounded-full flex items-center justify-center text-2xl font-bold text-black`}>
                {periods[currentPeriod]?.year.slice(0, 4)}
              </div>
              <div className="text-left">
                <h4 className="text-3xl font-bold text-white">{periods[currentPeriod]?.title}</h4>
                <p className="text-white/70 text-lg">{periods[currentPeriod]?.description}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(periods[currentPeriod]?.categories || {}).map(([category, data]) => {
              if (selectedCategory !== 'all' && selectedCategory !== category) return null;
              
              return (
                <div key={category} className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/30 transition-all transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <h5 className="text-xl font-semibold flex items-center">
                      <span className="text-2xl mr-3">{getCategoryIcon(category)}</span>
                      {data.title}
                    </h5>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${getEvolutionColor(data.evolution)} text-black`}>
                      <Zap className="w-4 h-4 inline mr-1" />
                      {data.evolution}
                    </div>
                  </div>
                  
                  <p className="text-white/90 mb-4 leading-relaxed">{data.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-white/60 flex items-center">
                      <Camera className="w-4 h-4 mr-1" />
                      {data.media}
                    </p>
                    <button className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center">
                      Explore <ChevronRightIcon className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Evolution Indicator */}
          <div className="mt-8 p-4 bg-gradient-to-r from-yellow-500/10 to-purple-500/10 rounded-lg border border-yellow-500/20">
            <div className="flex items-center justify-center space-x-8 text-center">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-sm text-white/70">Cultural Evolution Level</span>
              </div>
              <div className="flex space-x-1">
                {['baseline', 'moderate', 'significant', 'revolutionary'].map((level, idx) => (
                  <div
                    key={level}
                    className={`w-3 h-3 rounded-full ${idx <= ['baseline', 'moderate', 'significant', 'revolutionary'].indexOf('significant') ? 'bg-gradient-to-r from-green-400 to-purple-500' : 'bg-white/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimelineView;