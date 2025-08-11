// src/components/EnhancedUploadView.jsx
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  Upload, 
  X, 
  CheckCircle, 
  AlertCircle, 
  FileText,
  Mic,
  Camera,
  RefreshCw,
  Eye,
  Download
} from 'lucide-react';
import culturalAPI from '../services/culturalAPI';

const EnhancedUploadView = ({ selectedCulture, isMobile = false }) => {
  // State management
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(null);
  const [uploadStats, setUploadStats] = useState({
    total: 0,
    processing: 0,
    completed: 0,
    failed: 0
  });
  
  const fileInputRef = useRef(null);

  // Check backend connection on mount
  useEffect(() => {
    checkBackendConnection();
  }, []);

  // Update stats when files change
  useEffect(() => {
    updateUploadStats();
  }, [uploadedFiles]);

  const checkBackendConnection = async () => {
    try {
      const isConnected = await culturalAPI.healthCheck();
      setBackendConnected(isConnected);
    } catch (error) {
      setBackendConnected(false);
    }
  };

  const updateUploadStats = () => {
    const stats = {
      total: uploadedFiles.length,
      processing: uploadedFiles.filter(f => f.status === 'processing').length,
      completed: uploadedFiles.filter(f => f.status === 'completed').length,
      failed: uploadedFiles.filter(f => f.status === 'failed').length
    };
    setUploadStats(stats);
  };

  // Test function for debugging
  const runBackendTests = async () => {
    console.clear();
    console.log('🚀 Starting backend tests...');
    
    // Test 1: Backend connection
    console.log('\n1️⃣ Testing backend connection...');
    try {
      const health = await culturalAPI.healthCheck();
      console.log('Health check result:', health);
    } catch (error) {
      console.error('Health check error:', error);
    }
    
    // Test 2: Direct API call
    console.log('\n2️⃣ Testing direct API call...');
    try {
      const response = await fetch('http://localhost:8000/api/cultural-items/');
      console.log('Response status:', response.status);
      console.log('Response OK:', response.ok);
      const data = await response.json();
      console.log('Response data:', data);
    } catch (error) {
      console.error('Direct API failed:', error);
    }
    
    // Test 3: Upload test
    console.log('\n3️⃣ Testing file upload...');
    const testFile = new File(['Test cultural content from Bakiga culture'], 'test-artifact.txt', { 
      type: 'text/plain' 
    });
    
    try {
      const uploadResult = await culturalAPI.uploadFile(testFile, 'bakiga', 'Uganda');
      console.log('Upload result:', uploadResult);
      
      if (uploadResult.success) {
        console.log('🎉 UPLOAD SUCCESS! Item ID:', uploadResult.item_id);
      } else {
        console.log('❌ Upload failed:', uploadResult.message);
      }
    } catch (error) {
      console.error('Upload error:', error);
    }
    
    console.log('\n✅ Tests completed! Check the logs above.');
  };

  // File handling with real backend integration
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    processFiles(files);
  };

  const handleDrop = useCallback((event) => {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer.files);
    processFiles(files);
  }, []);

  const handleDragOver = useCallback((event) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((event) => {
    event.preventDefault();
    setIsDragging(false);
  }, []);

  const processFiles = async (files) => {
    if (!selectedCulture) {
      alert('Please select a culture first!');
      return;
    }

    if (!backendConnected) {
      alert('Backend is not connected. Please check your Django server.');
      return;
    }

    setIsUploading(true);

    // Create file objects immediately
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      type: getFileType(file.type),
      size: file.size,
      file: file,
      status: 'pending',
      uploadDate: new Date().toLocaleDateString(),
      backendId: null,
      progress: 0,
      transcription: '',
      analysis: null,
      error: null
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Process each file
    for (const fileData of newFiles) {
      try {
        // Update status to uploading
        updateFileStatus(fileData.id, 'uploading', 25);
        
        // Upload to backend
        const uploadResult = await culturalAPI.uploadFile(
          fileData.file, 
          selectedCulture.toLowerCase(), 
          'Uganda', // Default region
          '2020s' // Default time period
        );

        // FIXED: Single if block with debug logs
        if (uploadResult.success) {
          console.log('🔍 DEBUG: uploadResult =', uploadResult);
          console.log('🔍 DEBUG: uploadResult.item_id =', uploadResult.item_id);
          
          // Update with backend ID and processing status
          updateFileStatus(fileData.id, 'processing', 50, {
            backendId: uploadResult.item_id,
            uploadComplete: true
          });

          // FIXED: Start polling for processing status with correct item ID
          console.log('🔄 Starting polling for item ID:', uploadResult.item_id);
          culturalAPI.pollProcessingStatus(
            uploadResult.item_id, // This was the bug - now passing the correct ID
            (statusUpdate) => {
              console.log('📊 Status update received:', statusUpdate);
              updateFileFromBackend(fileData.id, statusUpdate);
            }
          );
        } else {
          updateFileStatus(fileData.id, 'failed', 0, {
            error: uploadResult.message || 'Upload failed'
          });
        }
      } catch (error) {
        console.error('Upload error:', error);
        updateFileStatus(fileData.id, 'failed', 0, {
          error: error.message
        });
      }
    }

    setIsUploading(false);
  };

  const updateFileStatus = (fileId, status, progress = 0, additionalData = {}) => {
    setUploadedFiles(prev => 
      prev.map(f => 
        f.id === fileId 
          ? { ...f, status, progress, ...additionalData }
          : f
      )
    );
  };

  const updateFileFromBackend = (fileId, backendData) => {
    console.log('🔄 Updating file', fileId, 'with backend data:', backendData);
    setUploadedFiles(prev => 
      prev.map(f => 
        f.id === fileId 
          ? { 
              ...f, 
              status: backendData.processing_status || 'completed',
              transcription: backendData.transcription || '',
              analysis: backendData.cultural_analysis || null,
              confidence: backendData.confidence_score || 0,
              progress: backendData.processing_status === 'completed' ? 100 : 75,
              error: backendData.error || null
            }
          : f
      )
    );
  };

  const getFileType = (mimeType) => {
    if (mimeType.startsWith('video/')) return 'Video';
    if (mimeType.startsWith('audio/')) return 'Audio';
    if (mimeType.startsWith('image/')) return 'Image';
    return 'Document';
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'Video': return '🎥';
      case 'Audio': return '🎵';
      case 'Image': return '🖼️';
      default: return '📄';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': 
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'processing':
      case 'uploading':
        return <div className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default: 
        return <FileText className="w-4 h-4 text-blue-400" />;
    }
  };

  const removeFile = async (fileId) => {
    const file = uploadedFiles.find(f => f.id === fileId);
    
    // Delete from backend if it has a backend ID
    if (file?.backendId) {
      try {
        await culturalAPI.deleteItem(file.backendId);
      } catch (error) {
        console.error('Error deleting from backend:', error);
      }
    }
    
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const viewFileDetails = (file) => {
    // Open modal or navigate to detailed view
    console.log('View details for:', file);
    // You can implement a modal here
  };

  const retryProcessing = (fileId) => {
    updateFileStatus(fileId, 'pending', 0);
    const file = uploadedFiles.find(f => f.id === fileId);
    if (file) {
      processFiles([file.file]);
    }
  };

  // Connection status indicator
  const ConnectionStatus = () => (
    <div className="flex items-center space-x-2 mb-4">
      <div className={`w-2 h-2 rounded-full ${backendConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
      <span className={`text-sm ${backendConnected ? 'text-green-400' : 'text-red-400'}`}>
        {backendConnected === null ? 'Checking connection...' : 
         backendConnected ? 'Connected to AI backend' : 'Backend disconnected'}
      </span>
      {!backendConnected && (
        <button 
          onClick={checkBackendConnection}
          className="text-blue-400 hover:text-blue-300 text-sm underline"
        >
          Retry
        </button>
      )}
    </div>
  );

  return (
    <div>
      <ConnectionStatus />
      
      {/* TEST BUTTON */}
      <button 
        onClick={runBackendTests}
        className="mb-4 bg-yellow-500 text-black px-4 py-2 rounded hover:bg-yellow-400 transition-all font-semibold"
      >
        🧪 Run Backend Tests (Check Console)
      </button>
      
      {/* Upload Area */}
      <div className="text-center mb-6">
        <div 
          className={`border-2 border-dashed rounded-xl transition-all cursor-pointer touch-manipulation ${
            isMobile ? 'p-8' : 'p-12'
          } ${
            isDragging 
              ? 'border-yellow-400 bg-yellow-400/10' 
              : backendConnected 
                ? 'border-white/30 hover:border-white/50'
                : 'border-red-400/50 bg-red-400/5'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => backendConnected && fileInputRef.current?.click()}
        >
          <Upload className={`${isMobile ? 'w-12 h-12' : 'w-16 h-16'} mx-auto mb-4 ${
            isDragging ? 'text-yellow-400' : 
            backendConnected ? 'text-white/50' : 'text-red-400/50'
          }`} />
          
          <h3 className={`${isMobile ? 'text-lg' : 'text-xl'} font-semibold mb-2`}>
            {isUploading ? 'Uploading Files...' : 'Upload Cultural Content'}
          </h3>
          
          <p className={`text-white/70 mb-4 ${isMobile ? 'text-sm' : ''}`}>
            {!backendConnected ? 'Please start your Django backend server' :
             isDragging ? 'Drop your files here!' : 
             `Upload videos, images, audio recordings, or documents about ${selectedCulture || 'a culture'}`
            }
          </p>
          
          {backendConnected && (
            <div className={`flex ${isMobile ? 'flex-col space-y-2' : 'justify-center space-x-4'}`}>
              <button 
                className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all touch-manipulation disabled:opacity-50"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                disabled={isUploading || !selectedCulture}
              >
                Choose Files
              </button>
              <button 
                className="border border-white/30 px-6 py-2 rounded-lg hover:bg-white/10 transition-all touch-manipulation flex items-center space-x-2"
                disabled={!selectedCulture}
              >
                <Mic className="w-4 h-4" />
                <span>Record Audio</span>
              </button>
              <button 
                className="border border-white/30 px-6 py-2 rounded-lg hover:bg-white/10 transition-all touch-manipulation flex items-center space-x-2"
                disabled={!selectedCulture}
              >
                <Camera className="w-4 h-4" />
                <span>Take Photo</span>
              </button>
            </div>
          )}
          
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="video/*,audio/*,image/*,.pdf,.doc,.docx,.txt"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
        
        <p className={`text-white/60 ${isMobile ? 'text-xs' : 'text-sm'} mt-4`}>
          Supported formats: Videos (MP4, AVI, MOV), Audio (MP3, WAV), Images (JPG, PNG), Documents (PDF, DOC)
        </p>
      </div>
      
      {/* Processing Stats */}
      {uploadedFiles.length > 0 && (
        <div className="mb-6 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg border border-purple-500/20">
          <h5 className={`font-semibold mb-3 ${isMobile ? 'text-sm' : ''}`}>AI Processing Status</h5>
          <div className={`grid grid-cols-4 gap-3 ${isMobile ? 'text-sm' : ''}`}>
            <div className="text-center">
              <p className={`font-bold text-blue-400 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
                {uploadStats.total}
              </p>
              <p className={`text-white/70 ${isMobile ? 'text-xs' : 'text-sm'}`}>Total</p>
            </div>
            <div className="text-center">
              <p className={`font-bold text-yellow-400 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
                {uploadStats.processing}
              </p>
              <p className={`text-white/70 ${isMobile ? 'text-xs' : 'text-sm'}`}>Processing</p>
            </div>
            <div className="text-center">
              <p className={`font-bold text-green-400 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
                {uploadStats.completed}
              </p>
              <p className={`text-white/70 ${isMobile ? 'text-xs' : 'text-sm'}`}>Completed</p>
            </div>
            <div className="text-center">
              <p className={`font-bold text-red-400 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
                {uploadStats.failed}
              </p>
              <p className={`text-white/70 ${isMobile ? 'text-xs' : 'text-sm'}`}>Failed</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className={`${isMobile ? 'text-base' : 'text-lg'} font-semibold`}>
              Files ({uploadedFiles.length})
            </h4>
            <button 
              onClick={() => setUploadedFiles([])}
              className="text-red-400 hover:text-red-300 text-sm touch-manipulation"
            >
              Clear All
            </button>
          </div>
          
          <div className={`space-y-3 ${isMobile ? 'max-h-80' : 'max-h-96'} overflow-y-auto`}>
            {uploadedFiles.map((file) => (
              <div key={file.id} className={`bg-white/5 rounded-lg border border-white/10 ${isMobile ? 'p-3' : 'p-4'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 min-w-0 flex-1">
                    {getStatusIcon(file.status)}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-lg">{getFileIcon(file.type)}</span>
                        <p className={`font-medium truncate ${isMobile ? 'text-sm' : ''}`}>
                          {file.name}
                        </p>
                      </div>
                      
                      <p className={`text-white/60 ${isMobile ? 'text-xs' : 'text-sm'} mb-1`}>
                        {file.type} • {(file.size / 1024 / 1024).toFixed(2)} MB
                        {file.backendId && (
                          <span className="ml-2 text-green-400">• ID: {file.backendId.substring(0, 8)}...</span>
                        )}
                      </p>
                      
                      {/* Status and progress */}
                      {file.status === 'uploading' && (
                        <div className="w-full bg-white/10 rounded-full h-2 mb-1">
                          <div 
                            className="bg-blue-400 h-2 rounded-full transition-all"
                            style={{ width: `${file.progress || 0}%` }}
                          ></div>
                        </div>
                      )}
                      
                      {file.status === 'processing' && (
                        <p className={`text-yellow-400 ${isMobile ? 'text-xs' : 'text-sm'} mb-1`}>
                          🤖 AI Analysis in progress...
                        </p>
                      )}
                      
                      {file.status === 'completed' && (
                        <div>
                          <p className={`text-green-400 ${isMobile ? 'text-xs' : 'text-sm'} mb-1`}>
                            ✅ Analysis Complete
                          </p>
                          {file.transcription && (
                            <p className={`text-white/80 ${isMobile ? 'text-xs' : 'text-sm'} bg-white/5 p-2 rounded truncate`}>
                              "{file.transcription.substring(0, 100)}..."
                            </p>
                          )}
                        </div>
                      )}
                      
                      {file.status === 'failed' && (
                        <p className={`text-red-400 ${isMobile ? 'text-xs' : 'text-sm'}`}>
                          ❌ {file.error || 'Processing failed'}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {/* Action buttons */}
                  <div className="flex items-center space-x-2 ml-2">
                    {file.status === 'completed' && (
                      <button 
                        onClick={() => viewFileDetails(file)}
                        className={`text-blue-400 hover:text-blue-300 border border-blue-400 rounded touch-manipulation flex items-center space-x-1 ${isMobile ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1'}`}
                      >
                        <Eye className="w-3 h-3" />
                        <span>View</span>
                      </button>
                    )}
                    
                    {file.status === 'failed' && (
                      <button 
                        onClick={() => retryProcessing(file.id)}
                        className={`text-yellow-400 hover:text-yellow-300 border border-yellow-400 rounded touch-manipulation flex items-center space-x-1 ${isMobile ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1'}`}
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry</span>
                      </button>
                    )}
                    
                    <button
                      onClick={() => removeFile(file.id)}
                      className="text-gray-400 hover:text-red-400 p-1 touch-manipulation"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedUploadView;