// src/components/AnalysisView.jsx - Final Refactored Version
import React, { useState, useEffect } from 'react';
import { BarChart3, Loader, RefreshCw, Wifi, WifiOff, FileText, Brain } from 'lucide-react';
import culturalAPI from '../services/culturalAPI';
import { analyticsData } from '../data/analyticsData';

// Import the new modular components
import CulturalAnalysisDisplay from './CulturalAnalysisDisplay';
import QuickStats from './QuickStats';
import EvolutionAnalysis from './EvolutionAnalysis';
import AIPredictions from './AIPredictions';
import KeyInsights from './KeyInsights';

// We'll keep the data processing logic here as it's specific to this container component
const processBackendData = (backendData, culture) => {
    // Helper function to generate evolution data
    const generateEvolutionFromItems = (items) => {
      const categories = ['rituals', 'music', 'language', 'dress'];
      const evolution = {};
      categories.forEach(category => {
        const categoryItems = items.filter(item =>
          item.cultural_analysis?.toLowerCase().includes(category) ||
          item.description?.toLowerCase().includes(category)
        );
        const score = Math.min(90, 50 + (categoryItems.length * 10));
        const trend = score > 80 ? 'revolutionary' : score > 60 ? 'significant' : 'moderate';
        const change = `+${Math.floor(score/5)}%`;
        evolution[category] = { score, trend, change };
      });
      return evolution;
    };
  
    // Helper function to generate predictions
    const generatePredictionsFromItems = (items) => {
      const predictions = [];
      if (items.length > 0) {
        predictions.push({
          category: 'Digital Preservation',
          prediction: `${items.length} cultural artifacts suggest strong digital adoption trends`,
          confidence: Math.min(95, 60 + items.length * 5),
          impact: items.length > 5 ? 'high' : 'medium',
          timeline: '2026'
        });
      }
      return predictions;
    };
  
    // Helper function to generate insights
    const generateInsightsFromItems = (items) => {
      const insights = [];
      if (items.length > 0) {
        insights.push({
          title: 'Active Cultural Documentation',
          description: `${items.length} cultural artifacts have been digitally preserved and analyzed`,
          type: 'success',
          severity: 'high'
        });
      }
      return insights;
    };
  
    // Helper function to generate statistics
    const generateStatisticsFromItems = (items) => {
      return {
        totalMediaFiles: items.length,
        culturesCovered: new Set(items.map(item => item.culture)).size,
        timeSpanYears: 75,
        aiInsightsGenerated: items.filter(item => item.cultural_analysis).length
      };
    };
  
    if (!backendData || !Array.isArray(backendData)) {
      // This change prevents the crash and logs a warning.
      console.warn('⚠️ processBackendData received invalid data, returning empty object.');
      return {};
    }
  
    const cultureItems = backendData.filter(item =>
      item.culture?.toLowerCase().includes(culture.toLowerCase())
    );
  
    const evolution = generateEvolutionFromItems(cultureItems);
    const predictions = generatePredictionsFromItems(cultureItems);
    const insights = generateInsightsFromItems(cultureItems);
    const statistics = generateStatisticsFromItems(cultureItems);
  
    return { evolution, predictions, insights, statistics };
};

const AnalysisView = ({ selectedCulture, isMobile = false }) => {
    const [selectedMetric, setSelectedMetric] = useState('items');
    const [apiData, setApiData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [backendConnected, setBackendConnected] = useState(false);
    const [culturalItems, setCulturalItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [analysisLoading, setAnalysisLoading] = useState(false);

    useEffect(() => {
      testBackendConnection();
    }, []);

    // New useEffect hook to trigger data fetching only when culture changes and backend is connected
    useEffect(() => {
      if (selectedCulture && backendConnected) {
        fetchCulturalItems(selectedCulture);
      }
    }, [selectedCulture, backendConnected]);

    // New useEffect hook to process data AFTER culturalItems state is updated
    useEffect(() => {
      if (culturalItems.length > 0) {
        // Process the fetched items to generate analytics
        const processedData = processBackendData(culturalItems, selectedCulture);
        setApiData(processedData);
        console.log('✅ Analytics generated from cultural items.');
      }
    }, [culturalItems, selectedCulture]);

    const testBackendConnection = async () => {
      try {
        const isHealthy = await culturalAPI.healthCheck();
        setBackendConnected(isHealthy);
        console.log('Backend connection:', isHealthy ? 'Connected ✅' : 'Disconnected ❌');
      } catch (err) {
        setBackendConnected(false);
        console.log('Backend connection failed:', err.message);
      }
    };

    const fetchCulturalItems = async (culture) => {
      setAnalysisLoading(true);
      try {
        const items = await culturalAPI.getItemsByCulture(culture);
        setCulturalItems(items);
        console.log('✅ Cultural items loaded:', items.length);
        const completedItem = items.find(item => item.processing_status === 'completed');
        if (completedItem && !selectedItem) {
          setSelectedItem(completedItem);
        }
      } catch (err) {
        console.error('❌ Failed to fetch cultural items:', err);
        setCulturalItems([]);
      } finally {
        setAnalysisLoading(false);
      }
    };
    
    // The `fetchRealAnalyticsData` function has been removed.

    const data = apiData || analyticsData[selectedCulture] || {};
    const evolution = data.evolution || {};
    const predictions = data.predictions || [];
    const insights = data.insights || [];
    const statistics = data.statistics || {}; // GET THE NEW STATISTICS OBJECT FROM apiData

    if (!selectedCulture) {
      return (
        <div className="text-center py-12">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 text-white/50" />
          <h3 className="text-xl font-semibold mb-2">Select a Culture for Analysis</h3>
          <p className="text-white/70">Choose a culture above to see AI-powered cultural insights</p>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        {/* Enhanced Header with Backend Status */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className={`font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent ${isMobile ? 'text-2xl' : 'text-3xl'}`}>
              Cultural Analysis Dashboard
            </h3>
            <div className="flex items-center space-x-3 mt-1">
              <p className="text-white/70">AI-powered insights for {selectedCulture} culture</p>
              <div className="flex items-center space-x-2">
                {backendConnected ? (
                  <div className="flex items-center space-x-1 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                    <Wifi className="w-3 h-3" />
                    <span>Backend Connected</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full border border-yellow-500/30">
                    <WifiOff className="w-3 h-3" />
                    <span>Using Mock Data</span>
                  </div>
                )}
                {(loading || analysisLoading) && (
                  <div className="flex items-center space-x-1 px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                    <Loader className="w-3 h-3 animate-spin" />
                    <span>Loading</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {!backendConnected && (
              <button
                onClick={testBackendConnection}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-lg text-sm hover:from-yellow-600 hover:to-orange-600 transition-all flex items-center"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Retry Backend
              </button>
            )}
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="bg-black/30 text-white rounded-lg px-4 py-2 border border-white/20"
            >
              <option value="items">Cultural Items & Analysis</option>
              <option value="evolution">Evolution Analysis</option>
              <option value="predictions">AI Predictions</option>
              <option value="insights">Key Insights</option>
            </select>
          </div>
        </div>

        {/* Replaced with the QuickStats Component */}
        <QuickStats
          statistics={statistics}
          backendConnected={backendConnected}
          isMobile={isMobile}
        />

        {/* New conditional rendering for the different components */}
        {selectedMetric === 'items' && (
          <div className="space-y-6">
            <h4 className={`font-semibold text-center mb-6 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
              Cultural Items & AI Analysis
            </h4>
            
            <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'lg:grid-cols-2'}`}>
              {/* Left Panel: Items List */}
              <div className="space-y-4">
                <h5 className="text-lg font-semibold text-white/90 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-blue-400" />
                  Cultural Items ({culturalItems.length})
                </h5>
                
                {analysisLoading ? (
                  <div className="text-center py-8">
                    <Loader className="w-8 h-8 mx-auto mb-3 animate-spin text-blue-400" />
                    <p className="text-white/70">Loading cultural items...</p>
                  </div>
                ) : culturalItems.length === 0 ? (
                  <div className="text-center py-8 bg-gray-800/30 rounded-lg border border-white/10">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-white/50" />
                    <h3 className="text-lg font-semibold mb-2">No Cultural Items Yet</h3>
                    <p className="text-white/70">Upload some cultural documents to see AI analysis here</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {culturalItems.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className={`cursor-pointer p-4 rounded-lg border transition-all ${
                          selectedItem?.id === item.id
                            ? 'border-blue-400 bg-blue-400/10'
                            : 'border-white/20 hover:border-white/40 bg-gray-800/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h6 className="font-medium truncate">{item.filename || item.description || 'Cultural Item'}</h6>
                          <div className={`px-2 py-1 rounded-full text-xs border ${item.processing_status === 'completed' ? 'text-green-400 bg-green-400/10 border-green-400/30' : 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'}`}>
                            {item.processing_status || 'pending'}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm text-white/70">
                          <span>{item.culture}</span>
                          <span>{new Date(item.created_at).toLocaleDateString()}</span>
                        </div>
                        {item.processing_status === 'completed' && (
                          <div className="mt-2 flex items-center text-xs text-green-400">
                            <Brain className="w-3 h-3 mr-1" />
                            AI Analysis Available
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Panel: Replaced with CulturalAnalysisDisplay */}
              <div className="bg-gray-800/20 rounded-lg border border-white/10 p-4">
                <CulturalAnalysisDisplay
                  itemId={selectedItem?.id}
                  item={selectedItem}
                  isMobile={isMobile}
                />
              </div>
            </div>
          </div>
        )}

        {selectedMetric === 'evolution' && (
          <EvolutionAnalysis evolution={evolution} isMobile={isMobile} />
        )}
        {selectedMetric === 'predictions' && (
          <AIPredictions predictions={predictions} />
        )}
        {selectedMetric === 'insights' && (
          <KeyInsights insights={insights} />
        )}
      </div>
    );
};

export default AnalysisView;