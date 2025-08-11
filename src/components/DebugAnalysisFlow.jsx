// Add this debug component to test your analysis flow
// Save as: src/components/DebugAnalysisFlow.jsx

import React, { useState } from 'react';
import { Brain, Bug, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import culturalAPI from '../services/culturalAPI';

const DebugAnalysisFlow = ({ selectedCulture }) => {
  const [debugResults, setDebugResults] = useState(null);
  const [isDebugging, setIsDebugging] = useState(false);

  const runDiagnostics = async () => {
    setIsDebugging(true);
    setDebugResults(null);
    
    const results = {
      step1: { name: 'Backend Connection', status: 'pending', data: null },
      step2: { name: 'Get All Items', status: 'pending', data: null },
      step3: { name: 'Get Items by Culture', status: 'pending', data: null },
      step4: { name: 'Check Analysis Endpoints', status: 'pending', data: null },
      step5: { name: 'Test Analysis Fetching', status: 'pending', data: null }
    };

    try {
      // Step 1: Test backend connection
      console.log('🔍 Step 1: Testing backend connection...');
      const health = await culturalAPI.healthCheck();
      results.step1 = { 
        ...results.step1, 
        status: health ? 'success' : 'failed',
        data: { connected: health }
      };
      setDebugResults({...results});

      if (!health) {
        setIsDebugging(false);
        return;
      }

      // Step 2: Get all items
      console.log('📚 Step 2: Getting all items...');
      try {
        const allItems = await culturalAPI.getAllItems();
        results.step2 = {
          ...results.step2,
          status: 'success',
          data: { 
            count: allItems.length, 
            items: allItems,
            completedItems: allItems.filter(item => item.processing_status === 'completed').length
          }
        };
      } catch (error) {
        results.step2 = { ...results.step2, status: 'failed', data: { error: error.message } };
      }
      setDebugResults({...results});

      // Step 3: Get items by culture (if culture selected)
      if (selectedCulture) {
        console.log('🎭 Step 3: Getting items for culture:', selectedCulture);
        try {
          const cultureItems = await culturalAPI.getItemsByCulture(selectedCulture);
          results.step3 = {
            ...results.step3,
            status: 'success',
            data: { 
              count: cultureItems.length, 
              items: cultureItems,
              completedItems: cultureItems.filter(item => item.processing_status === 'completed')
            }
          };
        } catch (error) {
          results.step3 = { ...results.step3, status: 'failed', data: { error: error.message } };
        }
      } else {
        results.step3 = { ...results.step3, status: 'skipped', data: { reason: 'No culture selected' } };
      }
      setDebugResults({...results});

      // Step 4: Check if items contain analysis data directly
      console.log('🔍 Step 4: Checking analysis data structure...');
      const allItems = results.step2.data?.items || [];
      const completedItems = allItems.filter(item => item.processing_status === 'completed');
      
      if (completedItems.length > 0) {
        const sampleItem = completedItems[0];
        const hasDirectAnalysis = !!(sampleItem.cultural_analysis || sampleItem.analysis_content);
        
        results.step4 = {
          ...results.step4,
          status: 'success',
          data: {
            sampleItemId: sampleItem.id,
            hasDirectAnalysis,
            analysisFields: {
              cultural_analysis: !!sampleItem.cultural_analysis,
              analysis_content: !!sampleItem.analysis_content,
              transcription: !!sampleItem.transcription,
              confidence_score: !!sampleItem.confidence_score
            },
            sampleKeys: Object.keys(sampleItem)
          }
        };
      } else {
        results.step4 = { 
          ...results.step4, 
          status: 'skipped', 
          data: { reason: 'No completed items to analyze' } 
        };
      }
      setDebugResults({...results});

      // Step 5: Test analysis endpoint for completed items
      if (completedItems.length > 0) {
        console.log('🧠 Step 5: Testing analysis endpoint...');
        const testItemId = completedItems[0].id;
        
        try {
          const analysis = await culturalAPI.getAnalysis(testItemId);
          results.step5 = {
            ...results.step5,
            status: analysis ? 'success' : 'failed',
            data: { 
              itemId: testItemId,
              analysisFound: !!analysis,
              analysis: analysis
            }
          };
        } catch (error) {
          results.step5 = { 
            ...results.step5, 
            status: 'failed', 
            data: { 
              itemId: testItemId,
              error: error.message,
              suggestion: 'Analysis might be stored directly in item object'
            } 
          };
        }
      } else {
        results.step5 = { 
          ...results.step5, 
          status: 'skipped', 
          data: { reason: 'No completed items to test analysis endpoint' } 
        };
      }

    } catch (error) {
      console.error('❌ Diagnostic error:', error);
    }

    setDebugResults(results);
    setIsDebugging(false);
  };

  const StatusIcon = ({ status }) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'pending': return <Loader className="w-5 h-5 text-blue-400 animate-spin" />;
      case 'skipped': return <div className="w-5 h-5 rounded-full bg-gray-400" />;
      default: return <div className="w-5 h-5 rounded-full bg-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl p-6 border border-purple-500/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Bug className="w-6 h-6 text-purple-400" />
            <h3 className="text-xl font-bold">Analysis Flow Diagnostics</h3>
          </div>
          <button
            onClick={runDiagnostics}
            disabled={isDebugging}
            className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-lg hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 flex items-center space-x-2"
          >
            {isDebugging ? <Loader className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
            <span>{isDebugging ? 'Running...' : 'Run Diagnostics'}</span>
          </button>
        </div>
        
        <p className="text-white/70 text-sm">
          This will test your complete analysis pipeline: Backend → AI Analysis → Frontend Display
        </p>
      </div>

      {debugResults && (
        <div className="space-y-4">
          {Object.entries(debugResults).map(([key, result]) => (
            <div key={key} className="bg-gray-800/30 rounded-lg border border-white/10 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <StatusIcon status={result.status} />
                  <h4 className="font-semibold">{result.name}</h4>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  result.status === 'success' ? 'bg-green-500/20 text-green-400' :
                  result.status === 'failed' ? 'bg-red-500/20 text-red-400' :
                  result.status === 'skipped' ? 'bg-gray-500/20 text-gray-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {result.status}
                </span>
              </div>
              
              {result.data && (
                <div className="bg-black/20 rounded-lg p-3 overflow-x-auto">
                  <pre className="text-xs text-white/80">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          ))}
          
          {/* Recommendations */}
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl p-6 border border-yellow-500/20">
            <h4 className="font-semibold text-yellow-400 mb-3 flex items-center">
              <Brain className="w-5 h-5 mr-2" />
              Diagnosis & Next Steps
            </h4>
            
            <div className="space-y-2 text-sm">
              {debugResults.step1?.status !== 'success' && (
                <p className="text-red-300">❌ Backend not connected - Start your Django server first</p>
              )}
              
              {debugResults.step2?.status === 'success' && debugResults.step2.data?.completedItems === 0 && (
                <p className="text-yellow-300">⚠️ No completed items found - Upload and process some files first</p>
              )}
              
              {debugResults.step4?.status === 'success' && debugResults.step4.data?.hasDirectAnalysis && (
                <p className="text-green-300">✅ Analysis data found directly in items - No separate endpoint needed</p>
              )}
              
              {debugResults.step5?.status === 'failed' && debugResults.step4.data?.hasDirectAnalysis && (
                <p className="text-blue-300">💡 Use analysis data directly from item object instead of separate endpoint</p>
              )}
              
              {debugResults.step2?.status === 'success' && debugResults.step2.data?.completedItems > 0 && (
                <p className="text-green-300">🎉 You have {debugResults.step2.data.completedItems} items ready for analysis display!</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebugAnalysisFlow;

// QUICK SETUP INSTRUCTIONS:
// 1. Save this as: src/components/DebugAnalysisFlow.jsx
// 2. Add to your AnalysisView.jsx temporarily:
//    import DebugAnalysisFlow from './DebugAnalysisFlow';
// 3. Add this line in your AnalysisView return statement:
//    <DebugAnalysisFlow selectedCulture={selectedCulture} />
// 4. Run the diagnostics to see where analysis data is flowing