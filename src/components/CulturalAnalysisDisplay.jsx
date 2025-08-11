// src/components/CulturalAnalysisDisplay.jsx
import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Calendar, 
  MapPin, 
  Tag, 
  TrendingUp, 
  FileText, 
  Clock, 
  Star,
  ChevronDown,
  ChevronUp,
  Loader,
  AlertCircle
} from 'lucide-react';
import culturalAPI from '../services/culturalAPI';

// Reusable collapsible section component (moved outside for better readability)
const AnalysisSection = ({ title, icon, children, isExpanded, onToggle, isMobile }) => {
  return (
    <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-xl border border-white/10">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <div className="text-blue-400">{icon}</div>
          <h3 className={`font-semibold text-white ${isMobile ? 'text-base' : 'text-lg'}`}>
            {title}
          </h3>
        </div>
        {isExpanded ? <ChevronUp className="w-5 h-5 text-white/60" /> : <ChevronDown className="w-5 h-5 text-white/60" />}
      </button>
      
      {isExpanded && (
        <div className="px-4 pb-4">
          <div className="border-t border-white/10 pt-4">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

const CulturalAnalysisDisplay = ({ itemId, item, isMobile = false }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [expandedSections, setExpandedSections] = useState({
    significance: true,
    historical: false,
    themes: false,
    metadata: false
  });

  useEffect(() => {
    if (itemId && item?.processing_status === 'completed') {
      fetchAnalysis();
    }
  }, [itemId, item?.processing_status]);

  const fetchAnalysis = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const analysisData = await culturalAPI.getAnalysis(itemId);
      if (analysisData) {
        setAnalysis(analysisData);
        console.log('✅ Analysis loaded for display:', analysisData);
      } else {
        setError('Analysis not ready yet');
      }
    } catch (err) {
      setError(err.message);
      console.error('❌ Failed to load analysis:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getConfidenceColor = (score) => {
    if (score >= 0.8) return 'from-green-400 to-emerald-500';
    if (score >= 0.6) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-pink-500';
  };

  const parseAnalysisContent = (content) => {
    // Check if the content is null or empty before proceeding
    if (!content) return null;
    
    // Check if the content is a string that looks like a JSON object
    if (typeof content === 'string' && content.trim().startsWith('{')) {
      try {
        const parsed = JSON.parse(content);
        // Ensure the parsed object has the expected keys
        if (parsed.cultural_significance || parsed.historical_context) {
          return parsed;
        }
      } catch (e) {
        // Fall through to plain text handling if parsing fails
        console.warn('Could not parse analysis content as JSON:', e);
      }
    }
    
    // Fallback for plain text content
    return {
      cultural_significance: content,
      historical_context: 'No structured historical context provided in the analysis.',
      key_themes: ['General cultural analysis'],
      cultural_tags: ['heritage', 'tradition']
    };
  };

  if (!itemId || !item) {
    return (
      <div className="text-center py-8 text-white/70">
        <Brain className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <p>Select a cultural item to view AI analysis</p>
      </div>
    );
  }

  if (item.processing_status !== 'completed') {
    return (
      <div className="text-center py-8">
        <Loader className="w-12 h-12 mx-auto mb-3 animate-spin text-blue-400" />
        <h3 className="text-lg font-semibold mb-2">AI Analysis in Progress</h3>
        <p className="text-white/70">Processing cultural significance...</p>
        <div className="mt-4 text-sm text-white/60">
          Status: {item.processing_status || 'pending'}
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <Brain className="w-12 h-12 mx-auto mb-3 animate-pulse text-purple-400" />
        <p className="text-white/70">Loading AI analysis results...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="w-12 h-12 mx-auto mb-3 text-red-400" />
        <h3 className="text-lg font-semibold mb-2 text-red-300">Analysis Error</h3>
        <p className="text-white/70 mb-4">{error}</p>
        <button 
          onClick={fetchAnalysis}
          className="bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-600"
        >
          Retry Analysis
        </button>
      </div>
    );
  }

  const parsedContent = parseAnalysisContent(analysis?.analysis_content || item.cultural_analysis);

  if (!parsedContent) {
    return (
      <div className="text-center py-8">
        <Brain className="w-12 h-12 mx-auto mb-3 text-white/50" />
        <h3 className="text-lg font-semibold mb-2">No Analysis Available</h3>
        <p className="text-white/70">AI analysis hasn't been completed or has no content.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Analysis Header */}
      <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl p-6 border border-purple-500/20">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">AI Cultural Analysis</h3>
              <p className="text-white/70">{item.culture} • {item.filename || 'Cultural Artifact'}</p>
            </div>
          </div>
          
          {/* Confidence Score */}
          {analysis?.confidence_score && (
            <div className="text-right">
              <div className={`text-2xl font-bold bg-gradient-to-r ${getConfidenceColor(analysis.confidence_score)} bg-clip-text text-transparent`}>
                {Math.round(analysis.confidence_score * 100)}%
              </div>
              <p className="text-xs text-white/60">Confidence</p>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <Clock className="w-5 h-5 mx-auto mb-1 text-blue-400" />
            <div className="text-sm font-semibold">{analysis?.processing_time || 'N/A'}s</div>
            <div className="text-xs text-white/60">Processing Time</div>
          </div>
          <div className="text-center">
            <FileText className="w-5 h-5 mx-auto mb-1 text-green-400" />
            <div className="text-sm font-semibold">{analysis?.word_count || 'N/A'}</div>
            <div className="text-xs text-white/60">Words Analyzed</div>
          </div>
          <div className="text-center">
            <Star className="w-5 h-5 mx-auto mb-1 text-yellow-400" />
            <div className="text-sm font-semibold">{analysis?.model_used || 'Gemini AI'}</div>
            <div className="text-xs text-white/60">AI Model</div>
          </div>
          <div className="text-center">
            <Calendar className="w-5 h-5 mx-auto mb-1 text-purple-400" />
            <div className="text-sm font-semibold">
              {analysis?.created_at ? new Date(analysis.created_at).toLocaleDateString() : 'N/A'}
            </div>
            <div className="text-xs text-white/60">Analyzed</div>
          </div>
        </div>
      </div>

      {/* Cultural Significance */}
      <AnalysisSection
        title="Cultural Significance"
        icon={<TrendingUp className="w-5 h-5" />}
        isExpanded={expandedSections.significance}
        onToggle={() => toggleSection('significance')}
        isMobile={isMobile}
      >
        <div className="prose prose-invert max-w-none">
          <p className="text-white/90 leading-relaxed">
            {parsedContent.cultural_significance}
          </p>
        </div>
      </AnalysisSection>

      {/* Historical Context */}
      {parsedContent?.historical_context && (
        <AnalysisSection
          title="Historical Context"
          icon={<Calendar className="w-5 h-5" />}
          isExpanded={expandedSections.historical}
          onToggle={() => toggleSection('historical')}
          isMobile={isMobile}
        >
          <div className="prose prose-invert max-w-none">
            <p className="text-white/90 leading-relaxed">
              {parsedContent.historical_context}
            </p>
          </div>
        </AnalysisSection>
      )}

      {/* Key Themes */}
      {parsedContent?.key_themes && parsedContent.key_themes.length > 0 && (
        <AnalysisSection
          title="Key Cultural Themes"
          icon={<Tag className="w-5 h-5" />}
          isExpanded={expandedSections.themes}
          onToggle={() => toggleSection('themes')}
          isMobile={isMobile}
        >
          <div className="flex flex-wrap gap-2">
            {parsedContent.key_themes.map((theme, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-3 py-2 rounded-full border border-cyan-500/30"
              >
                <span className="text-cyan-300 text-sm font-medium">{theme}</span>
              </div>
            ))}
          </div>
        </AnalysisSection>
      )}

      {/* Cultural Tags & Metadata */}
      {(parsedContent?.cultural_tags || analysis) && (
        <AnalysisSection
          title="Cultural Tags & Metadata"
          icon={<MapPin className="w-5 h-5" />}
          isExpanded={expandedSections.metadata}
          onToggle={() => toggleSection('metadata')}
          isMobile={isMobile}
        >
          <div className="space-y-4">
            {parsedContent?.cultural_tags && parsedContent.cultural_tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {parsedContent.cultural_tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 px-2 py-1 rounded-lg border border-purple-500/30 text-purple-300 text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            
            {/* Analysis Metadata */}
            {analysis && (
              <div className="bg-black/20 rounded-lg p-4 mt-4">
                <h4 className="font-semibold mb-2 text-white/80">Analysis Metadata</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Item ID:</span>
                    <span className="text-white/90 font-mono">{analysis.cultural_item}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Analysis ID:</span>
                    <span className="text-white/90 font-mono">{analysis.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Created:</span>
                    <span className="text-white/90">{new Date(analysis.created_at).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Model:</span>
                    <span className="text-white/90">{analysis.model_used || 'Gemini 1.5 Flash'}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </AnalysisSection>
      )}
    </div>
  );
};

export default CulturalAnalysisDisplay;