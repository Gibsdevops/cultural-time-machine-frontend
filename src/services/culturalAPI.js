
// src/services/culturalAPI.js - Enhanced with Analysis Methods
const API_BASE_URL = 'http://localhost:8000/api';

class CulturalAPI {
  constructor() {
    console.log('🚀 CulturalAPI initialized with base URL:', API_BASE_URL);
  }

  // Existing methods (keep all your current methods)
  async healthCheck() {
    console.log('🔍 Testing backend connection...');
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        }
      });
      
      console.log('📡 Health check response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Backend is healthy! Data:', data);
        return true;
      } else {
        console.error('❌ Backend health check failed:', response.status);
        return false;
      }
    } catch (error) {
      console.error('💥 Health check network error:', error);
      return false;
    }
  }

  async uploadFile(file, culture, region = 'Uganda', timePeriod = '2020s') {
    console.log('🎯 Starting file upload...');
    
    if (!file) {
      console.error('❌ No file provided!');
      return { success: false, message: 'No file provided' };
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('culture', culture);
    formData.append('region', region);
    formData.append('description', `Cultural artifact from ${culture}, ${region} (${timePeriod})`);
    formData.append('auto_process', 'true'); // This triggers AI analysis
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        }
      });
      
      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(`Upload failed (${response.status}): ${errorMessage}`);
      }
      
      const result = await response.json();
      console.log('✅ Upload successful! Result:', result);
      
      const itemId = result.id || result.item_id || result.pk || result.uuid;
      
      if (!itemId) {
        console.error('❌ No ID found in response!');
        return {
          success: false,
          message: 'Upload succeeded but no ID returned from server',
          data: result
        };
      }
      
      return {
        success: true,
        item_id: itemId,
        message: 'File uploaded successfully!',
        item: result
      };
      
    } catch (error) {
      console.error('💥 Upload error:', error);
      return {
        success: false,
        message: error.message,
        error: error
      };
    }
  }

  // ✨ NEW: Get AI Analysis Results for a specific item
  async getAnalysis(itemId) {
    console.log('🧠 Fetching AI analysis for item:', itemId);
    
    if (!itemId || itemId === 'undefined') {
      throw new Error('Invalid item ID provided for analysis');
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/${itemId}/analysis/`);
      
      if (response.status === 404) {
        console.log('📋 No analysis found yet for item:', itemId);
        return null; // Analysis not ready yet
      }
      
      if (!response.ok) {
        throw new Error(`Analysis fetch failed: ${response.status} ${response.statusText}`);
      }
      
      const analysis = await response.json();
      console.log('🧠 Analysis received:', analysis);
      return analysis;
    } catch (error) {
      console.error('❌ Analysis fetch error:', error);
      throw error;
    }
  }

  // ✨ NEW: Get all cultural items (for timeline reconstruction)
  async getAllItems() {
    console.log('📚 Fetching all cultural items...');
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch items: ${response.status} ${response.statusText}`);
      }
      
      const items = await response.json();
      console.log('📚 All items received:', items);
      return items;
    } catch (error) {
      console.error('❌ Get all items error:', error);
      throw error;
    }
  }

  // ✨ NEW: Get items by culture (for targeted analysis)
  async getItemsByCulture(culture) {
    console.log('🎭 Fetching items for culture:', culture);
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/?culture=${encodeURIComponent(culture)}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch items for culture: ${response.status} ${response.statusText}`);
      }
      
      const items = await response.json();
      console.log('🎭 Culture items received:', items);
      return items;
    } catch (error) {
      console.error('❌ Get items by culture error:', error);
      throw error;
    }
  }

  // ✨ NEW: Method to fetch regional data
  async getRegionalData() {
    console.log('🌍 Fetching regional data for map...');
    try {
      const response = await fetch(`${API_BASE_URL}/regional-data/`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch regional data: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('🌍 Regional data received:', data);
      return data;
    } catch (error) {
      console.error('❌ Get regional data error:', error);
      throw error;
    }
  }

  // ✨ NEW: Get processing status (for real-time updates)
  async getProcessingStatus(itemId) {
    console.log('⚡ Getting processing status for:', itemId);
    
    if (!itemId || itemId === 'undefined') {
      throw new Error('Invalid item ID for status check');
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/${itemId}/quick-status/`);
      
      if (!response.ok) {
        throw new Error(`Status check failed: ${response.status} ${response.statusText}`);
      }
      
      const status = await response.json();
      console.log('⚡ Status received:', status);
      return status;
    } catch (error) {
      console.error('❌ Status check error:', error);
      throw error;
    }
  }

  // Enhanced polling with analysis fetching
  async pollProcessingStatus(itemId, callback, maxAttempts = 20) {
    console.log('🔄 Starting enhanced polling for item:', itemId);
    
    if (!itemId || itemId === 'undefined') {
      console.error('❌ Cannot start polling: invalid item ID:', itemId);
      callback({
        processing_status: 'failed',
        error: 'Invalid item ID for polling'
      });
      return;
    }
    
    let attempts = 0;
    
    const poll = async () => {
      try {
        attempts++;
        console.log(`🔄 Poll attempt ${attempts}/${maxAttempts} for item ${itemId}`);
        
        // Get item details
        const item = await this.getItem(itemId);
        const status = item.processing_status || item.status || 'pending';
        
        // If completed, also fetch the analysis
        let analysis = null;
        if (status === 'completed') {
          try {
            analysis = await this.getAnalysis(itemId);
            console.log('🧠 Analysis also fetched:', analysis ? 'Found' : 'Not found');
          } catch (analysisError) {
            console.log('⚠️ Analysis not ready yet:', analysisError.message);
          }
        }
        
        const updatedItem = {
          ...item,
          processing_status: status,
          analysis: analysis // Include analysis if available
        };
        
        console.log('📊 Enhanced polling status:', status, analysis ? 'with analysis' : 'no analysis');
        callback(updatedItem);
        
        // Continue polling if still processing
        if ((status === 'pending' || status === 'processing') && attempts < maxAttempts) {
          console.log('⏳ Status still processing, continuing to poll...');
          setTimeout(poll, 3000);
        } else if (status === 'completed') {
          console.log('🎉 Processing completed successfully!');
        } else if (attempts >= maxAttempts) {
          console.log('⏰ Max attempts reached. Processing may still be happening in background...');
        }
      } catch (error) {
        console.error('❌ Enhanced polling error:', error);
        callback({
          processing_status: 'failed',
          error: error.message
        });
      }
    };
    
    setTimeout(poll, 1000);
  }

  // Keep all your existing methods...
  async getItem(itemId) {
    console.log('📋 Fetching item details for ID:', itemId);
    
    if (!itemId || itemId === 'undefined') {
      throw new Error('Invalid item ID provided for getItem');
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/${itemId}/`);
      if (!response.ok) {
        throw new Error(`Failed to get item: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      console.log('📋 Item data received:', data);
      return data;
    } catch (error) {
      console.error('❌ Get item error:', error);
      throw error;
    }
  }

  async deleteItem(itemId) {
    console.log('🗑️ Deleting item:', itemId);
    
    if (!itemId || itemId === 'undefined') {
      throw new Error('Invalid item ID provided for deletion');
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/${itemId}/`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
        }
      });
      
      if (!response.ok) {
        throw new Error(`Delete failed: ${response.status} ${response.statusText}`);
      }
      
      console.log('✅ Item deleted successfully');
      return { success: true };
    } catch (error) {
      console.error('❌ Delete error:', error);
      throw error;
    }
  }

  async searchItems(query, filters = {}) {
    const params = new URLSearchParams({
      q: query || '',
      ...filters
    });
    
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/search/?${params}`);
      if (!response.ok) {
        throw new Error(`Search failed: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Search error:', error);
      throw error;
    }
  }
  
  async getAnalytics() {
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/analytics/`);
      if (!response.ok) {
        throw new Error(`Analytics failed: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Analytics error:', error);
      throw error;
    }
  }
  
  async getItems(page = 1) {
    try {
      const response = await fetch(`${API_BASE_URL}/cultural-items/?page=${page}`);
      if (!response.ok) {
        throw new Error(`Get items failed: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Get items error:', error);
      throw error;
    }
  }
}

// Enhanced debugging tools
if (typeof window !== 'undefined') {
  window.culturalAPI = new CulturalAPI();
  
  // ✨ NEW: Test analysis fetching
  window.testAnalysis = async (itemId) => {
    console.clear();
    console.log('🧠 === TESTING ANALYSIS FETCHING ===');
    
    if (!itemId) {
      console.log('ℹ️ No item ID provided. Upload a file first, then use the returned ID.');
      return;
    }
    
    try {
      const analysis = await window.culturalAPI.getAnalysis(itemId);
      console.log('Analysis result:', analysis);
      return analysis;
    } catch (error) {
      console.error('Analysis test failed:', error);
    }
  };

  // ✨ NEW: Test getting all items with analysis
  window.testAllItemsWithAnalysis = async () => {
    console.clear();
    console.log('📚 === TESTING ALL ITEMS WITH ANALYSIS ===');
    
    try {
      const items = await window.culturalAPI.getAllItems();
      console.log('All items:', items);
      
      // Try to get analysis for each completed item
      for (const item of items) {
        if (item.processing_status === 'completed') {
          console.log(`\n🧠 Fetching analysis for item ${item.id}...`);
          try {
            const analysis = await window.culturalAPI.getAnalysis(item.id);
            console.log(`Analysis for ${item.id}:`, analysis);
          } catch (error) {
            console.log(`No analysis yet for ${item.id}:`, error.message);
          }
        }
      }
    } catch (error) {
      console.error('Test failed:', error);
    }
  };

  // Keep existing test functions
  window.testBackend = async () => {
    console.clear();
    console.log('🧪 === COMPREHENSIVE BACKEND TEST ===');
    const health = await window.culturalAPI.healthCheck();
    return { health };
  };
  
  window.testUploadFlow = async () => {
    console.clear();
    console.log('🧪 === TESTING UPLOAD FLOW ===');
    
    const testFile = new File(['Test cultural content from Lango culture'], 'test-lango-artifact.txt', { 
      type: 'text/plain' 
    });
    
    const result = await window.culturalAPI.uploadFile(testFile, 'lango', 'Uganda');
    console.log('Upload result:', result);
    
    if (result.success && result.item_id) {
      console.log('\n🔄 Testing enhanced polling with analysis...');
      window.culturalAPI.pollProcessingStatus(result.item_id, (status) => {
        console.log('Polling status update:', status);
        if (status.analysis) {
          console.log('🧠 Analysis received in polling:', status.analysis);
        }
      });
    }
    
    return result;
  };
}

export default new CulturalAPI();