// src/components/TestIntegration.jsx
// Component to test your backend AI integration

import React, { useState } from 'react';
import { Upload, CheckCircle, XCircle, Loader, Eye, FileText } from 'lucide-react';
import { apiService, useFileUpload } from '../services/culturalAPI';

const TestIntegration = () => {
  const [testResults, setTestResults] = useState([]);
  const [activeTest, setActiveTest] = useState(null);
  const { uploadFile, uploading, progress, error } = useFileUpload();

  const runIntegrationTests = async () => {
    const tests = [
      {
        name: 'Backend API Connection',
        test: async () => {
          const response = await fetch('http://localhost:8000/api/health/');
          return response.ok;
        }
      },
      {
        name: 'Cultural Items Endpoint',
        test: async () => {
          const items = await apiService.getCulturalItems();
          return Array.isArray(items) || (items.results && Array.isArray(items.results));
        }
      },
      {
        name: 'Analytics Endpoint',
        test: async () => {
          const analytics = await apiService.getCultureAnalytics('Bakiga');
          return analytics && typeof analytics === 'object';
        }
      },
      {
        name: 'Timeline Endpoint',
        test: async () => {
          const timeline = await apiService.getTimelineData('Bakiga');
          return timeline && typeof timeline === 'object';
        }
      }
    ];

    const results = [];
    for (const test of tests) {
      setActiveTest(test.name);
      try {
        const success = await test.test();
        results.push({ name: test.name, success, error: null });
      } catch (error) {
        results.push({ name: test.name, success: false, error: error.message });
      }
    }
    
    setActiveTest(null);
    setTestResults(results);
  };

  const testFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const result = await uploadFile(file, {
        culture: 'Bakiga',
        description: 'Test cultural document upload'
      });
      
      // Check if AI analysis was triggered
      if (result.id) {
        // Poll for analysis results
        checkAnalysisStatus(result.id);
      }
    } catch (err) {
      console.error('Upload failed:', err);
    }
  };

  const checkAnalysisStatus = async (itemId) => {
    try {
      const status = await apiService.getProcessingStatus(itemId);
      console.log('Processing status:', status);
      
      if (status.status === 'completed') {
        const analysis = await apiService.getAnalysisResults(itemId);
        console.log('AI Analysis Results:', analysis);
      }
    } catch (err) {
      console.error('Status check failed:', err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Integration Test Section */}
      <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-6 border border-indigo-500/20">
        <h3 className="text-2xl font-bold mb-6 flex items-center">
          <CheckCircle className="w-6 h-6 mr-3 text-green-400" />
          Backend Integration Test
        </h3>
        
        <button
          onClick={runIntegrationTests}
          disabled={activeTest}
          className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-blue-600 transition-all disabled:opacity-50 flex items-center"
        >
          {activeTest ? (
            <>
              <Loader className="w-5 h-5 mr-2 animate-spin" />
              Testing {activeTest}...
            </>
          ) : (
            <>
              <Eye className="w-5 h-5 mr-2" />
              Test All API Endpoints
            </>
          )}
        </button>

        {testResults.length > 0 && (
          <div className="mt-6 space-y-3">
            {testResults.map((result, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-black/20 rounded-lg">
                <span className="font-medium">{result.name}</span>
                <div className="flex items-center space-x-2">
                  {result.success ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                  <span className={`text-sm ${result.success ? 'text-green-400' : 'text-red-400'}`}>
                    {result.success ? 'Connected' : 'Failed'}
                  </span>
                </div>
                {result.error && (
                  <p className="text-xs text-red-300 mt-1">{result.error}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* File Upload Test Section */}
      <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20">
        <h3 className="text-2xl font-bold mb-6 flex items-center">
          <Upload className="w-6 h-6 mr-3 text-purple-400" />
          AI Analysis Test
        </h3>
        
        <div className="space-y-4">
          <p className="text-white/80">
            Upload a cultural document to test your AI analysis pipeline end-to-end.
          </p>
          
          <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center hover:border-white/50 transition-all">
            <input
              type="file"
              onChange={testFileUpload}
              accept=".pdf,.docx,.txt"
              className="hidden"
              id="test-upload"
              disabled={uploading}
            />
            <label
              htmlFor="test-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              <FileText className="w-12 h-12 mb-4 text-white/50" />
              <p className="text-lg font-medium mb-2">
                {uploading ? 'Uploading & Analyzing...' : 'Upload Test Document'}
              </p>
              <p className="text-sm text-white/60">
                PDF, DOCX, or TXT files about cultural practices
              </p>
            </label>
          </div>

          {uploading && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/70">Processing...</span>
                <span className="text-sm text-cyan-400">{progress}%</span>
              </div>
              <div className="bg-white/20 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-cyan-400 to-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-white/60 mt-2">
                {progress < 30 && "Uploading file..."}
                {progress >= 30 && progress < 70 && "Running AI cultural analysis..."}
                {progress >= 70 && "Generating insights and predictions..."}
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
              <p className="text-red-300">Upload Error: {error}</p>
            </div>
          )}
        </div>
      </div>

      {/* API Status Dashboard */}
      <div className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 rounded-2xl p-6 border border-green-500/20">
        <h3 className="text-2xl font-bold mb-6 flex items-center">
          <CheckCircle className="w-6 h-6 mr-3 text-green-400" />
          Current System Status
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-black/20 rounded-lg">
            <div className="text-2xl font-bold text-green-400">✅</div>
            <div className="text-sm font-medium">Frontend UI</div>
            <div className="text-xs text-white/60">React components ready</div>
          </div>
          
          <div className="text-center p-4 bg-black/20 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400">🔄</div>
            <div className="text-sm font-medium">Backend API</div>
            <div className="text-xs text-white/60">Testing connection...</div>
          </div>
          
          <div className="text-center p-4 bg-black/20 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">🤖</div>
            <div className="text-sm font-medium">AI Analysis</div>
            <div className="text-xs text-white/60">Ready for testing</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestIntegration;