// src/components/DebugTest.jsx
import React, { useState, useEffect } from 'react';
import culturalAPI from '../services/culturalAPI';

const DebugTest = () => {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const addResult = (test, status, details) => {
    setResults(prev => [...prev, { 
      test, 
      status, 
      details, 
      timestamp: new Date().toLocaleTimeString() 
    }]);
  };

  const runHealthCheck = async () => {
    setIsLoading(true);
    console.log('🩺 Running health check...');
    const isHealthy = await culturalAPI.healthCheck();
    addResult('Health Check', isHealthy ? 'PASS' : 'FAIL', 
      isHealthy ? 'Backend is responding' : 'Backend not responding');
    setIsLoading(false);
  };

  const testAllEndpoints = async () => {
    setIsLoading(true);
    addResult('Endpoint Test', 'RUNNING', 'Testing all endpoints...');
    await culturalAPI.testAllEndpoints();
    addResult('Endpoint Test', 'INFO', 'Check console for detailed results');
    setIsLoading(false);
  };

  const testConnection = async () => {
    setIsLoading(true);
    const result = await culturalAPI.testConnection();
    addResult('Connection Test', result.success ? 'PASS' : 'FAIL', 
      result.success ? 'Connection successful' : result.error);
    setIsLoading(false);
  };

  const testFileUpload = async () => {
    // Create a test file
    const testContent = 'This is a test cultural artifact file for debugging upload functionality.';
    const testFile = new File([testContent], 'test-cultural-item.txt', {
      type: 'text/plain'
    });

    setIsLoading(true);
    addResult('File Upload Test', 'RUNNING', `Uploading test file: ${testFile.name}`);
    
    const uploadResult = await culturalAPI.uploadFile(testFile, 'bakiga', 'Uganda', '2020s');
    
    addResult('File Upload Test', uploadResult.success ? 'PASS' : 'FAIL', 
      uploadResult.success ? 
        `Upload successful! Item ID: ${uploadResult.item_id}` : 
        `Upload failed: ${uploadResult.message}`);
    
    setIsLoading(false);
  };

  const clearResults = () => {
    setResults([]);
  };

  return (
    <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Django Backend Debug Test</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <button
          onClick={runHealthCheck}
          disabled={isLoading}
          className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 px-4 py-2 rounded-lg transition-colors"
        >
          Health Check
        </button>
        
        <button
          onClick={testConnection}
          disabled={isLoading}
          className="bg-green-500 hover:bg-green-600 disabled:opacity-50 px-4 py-2 rounded-lg transition-colors"
        >
          Test Connection
        </button>
        
        <button
          onClick={testAllEndpoints}
          disabled={isLoading}
          className="bg-purple-500 hover:bg-purple-600 disabled:opacity-50 px-4 py-2 rounded-lg transition-colors"
        >
          Test Endpoints
        </button>
        
        <button
          onClick={testFileUpload}
          disabled={isLoading}
          className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 px-4 py-2 rounded-lg transition-colors"
        >
          Test Upload
        </button>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Test Results</h3>
        <button
          onClick={clearResults}
          className="text-red-400 hover:text-red-300 text-sm px-3 py-1 border border-red-400 rounded"
        >
          Clear Results
        </button>
      </div>
      
      <div className="max-h-96 overflow-y-auto space-y-2">
        {results.length === 0 ? (
          <div className="text-center text-white/50 py-8">
            No tests run yet. Click a button above to start testing.
          </div>
        ) : (
          results.map((result, index) => (
            <div key={index} className="bg-white/5 rounded-lg p-3 border border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className={`w-2 h-2 rounded-full ${
                    result.status === 'PASS' ? 'bg-green-400' :
                    result.status === 'FAIL' ? 'bg-red-400' :
                    result.status === 'RUNNING' ? 'bg-yellow-400' :
                    'bg-blue-400'
                  }`}></span>
                  <span className="font-medium">{result.test}</span>
                  <span className={`text-sm px-2 py-1 rounded ${
                    result.status === 'PASS' ? 'bg-green-500/20 text-green-400' :
                    result.status === 'FAIL' ? 'bg-red-500/20 text-red-400' :
                    result.status === 'RUNNING' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {result.status}
                  </span>
                </div>
                <span className="text-xs text-white/60">{result.timestamp}</span>
              </div>
              <p className="text-sm text-white/80 mt-1">{result.details}</p>
            </div>
          ))
        )}
      </div>
      
      {isLoading && (
        <div className="mt-4 text-center">
          <div className="inline-flex items-center space-x-2 text-blue-400">
            <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <span>Running test...</span>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
        <h4 className="font-bold text-yellow-400 mb-2">Instructions:</h4>
        <ol className="text-sm text-white/80 space-y-1">
          <li>1. Make sure your Django server is running on <code className="bg-white/10 px-1 rounded">localhost:8000</code></li>
          <li>2. Run "Health Check" first to verify basic connection</li>
          <li>3. Run "Test Upload" to see detailed upload debugging info</li>
          <li>4. Check your browser's Developer Console (F12) for detailed logs</li>
          <li>5. Check your Django server console for incoming requests</li>
        </ol>
      </div>
    </div>
  );
};

export default DebugTest;