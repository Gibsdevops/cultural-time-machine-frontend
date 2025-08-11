// CulturalTimeMachine.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  Search, 
  Calendar, 
  Map, 
  Users, 
  FileText, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Menu, 
  ChevronDown, 
  BarChart3,
  Settings 
} from 'lucide-react';

// Import components
import TimelineView from './components/TimelineView';
import AnalysisView from './components/AnalysisView';
import RegionalMapView from './components/RegionalMapView';
import AdvancedSearchView from './components/AdvancedSearchView';
import SettingsView from './components/SettingsView';
// ADD THIS IMPORT - This is the key change!
import EnhancedUploadView from './components/EnhancedUploadView';

const MobileOptimizedCulturalTimeMachine = () => {
  // State management
  const [activeTab, setActiveTab] = useState('upload');
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCulture, setSelectedCulture] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCultureSelector, setShowCultureSelector] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const fileInputRef = useRef(null);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Sample data
  const cultures = [
    { id: 'bakiga', name: 'Bakiga', region: 'Southwest Uganda', emoji: '🏔️', color: 'from-green-500 to-emerald-600' },
    { id: 'baganda', name: 'Baganda', region: 'Central Uganda', emoji: '👑', color: 'from-purple-500 to-indigo-600' },
    { id: 'basoga', name: 'Basoga', region: 'Eastern Uganda', emoji: '🏞️', color: 'from-blue-500 to-cyan-600' },
    { id: 'acholi', name: 'Acholi', region: 'Northern Uganda', emoji: '🕊️', color: 'from-orange-500 to-red-600' },
    { id: 'lango', name: 'Lango', region: 'North-Central Uganda', emoji: '🌾', color: 'from-yellow-500 to-orange-600' }
  ];

  const tabs = [
    { id: 'upload', icon: Upload, label: 'Upload', shortLabel: 'Upload' },
    { id: 'search', icon: Search, label: 'Search & Explore', shortLabel: 'Search' },
    { id: 'timeline', icon: Calendar, label: 'Timeline View', shortLabel: 'Timeline' },
    { id: 'analysis', icon: BarChart3, label: 'Analysis', shortLabel: 'Analysis' },
    { id: 'map', icon: Map, label: 'Regional View', shortLabel: 'Map' },
    { id: 'settings', icon: Settings, label: 'Settings', shortLabel: 'Settings' }
  ];

  // File handling functions (keeping these for backward compatibility)
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    processFiles(files);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer.files);
    processFiles(files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const processFiles = (files) => {
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      type: getFileType(file.type),
      size: file.size,
      file: file,
      status: 'pending',
      uploadDate: new Date().toLocaleDateString()
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    // Simulate processing
    newFiles.forEach(fileData => {
      setTimeout(() => {
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === fileData.id 
              ? { ...f, status: 'processing' }
              : f
          )
        );
        
        setTimeout(() => {
          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === fileData.id 
                ? { ...f, status: 'completed' }
                : f
            )
          );
        }, 2000);
      }, 1000);
    });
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
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'processing': return <div className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      default: return <FileText className="w-4 h-4 text-blue-400" />;
    }
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  // Mobile-optimized header
  const MobileHeader = () => (
    <div className={`${isMobile ? 'block' : 'hidden'} bg-black/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-40`}>
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
            <Calendar className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Cultural Time Machine
          </h1>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors touch-manipulation"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  // Mobile menu overlay
  const MobileMenu = () => (
    isMobileMenuOpen && (
      <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
        <div className="bg-gradient-to-b from-purple-900 to-indigo-900 w-80 h-full shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Navigation</h2>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="p-4 space-y-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all touch-manipulation ${
                    activeTab === tab.id
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    )
  );

  // Mobile-optimized culture selector
  const MobileCultureSelector = () => (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className={`${isMobile ? 'text-xl' : 'text-3xl'} font-bold`}>Select Culture</h2>
        {isMobile && (
          <button
            onClick={() => setShowCultureSelector(!showCultureSelector)}
            className="flex items-center space-x-2 px-3 py-2 bg-white/10 rounded-lg"
          >
            <span className="text-sm">{selectedCulture || 'Choose'}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showCultureSelector ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
      
      {/* Mobile dropdown */}
      {isMobile && showCultureSelector && (
        <div className="space-y-2 mb-4">
          {cultures.map((culture) => (
            <button
              key={culture.id}
              onClick={() => {
                setSelectedCulture(culture.name);
                setShowCultureSelector(false);
              }}
              className={`w-full flex items-center space-x-3 p-3 rounded-xl border transition-all touch-manipulation ${
                selectedCulture === culture.name
                  ? 'border-yellow-400 bg-yellow-400/10'
                  : 'border-white/20 hover:border-white/40'
              }`}
            >
              <span className="text-2xl">{culture.emoji}</span>
              <div className="text-left">
                <div className="font-medium">{culture.name}</div>
                <div className="text-sm text-white/70">{culture.region}</div>
              </div>
            </button>
          ))}
        </div>
      )}
      
      {/* Desktop grid */}
      {!isMobile && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {cultures.map((culture) => (
            <button
              key={culture.id}
              onClick={() => setSelectedCulture(culture.name)}
              className={`p-4 rounded-xl border transition-all group ${
                selectedCulture === culture.name
                  ? 'border-yellow-400 bg-yellow-400/10'
                  : 'border-white/20 hover:border-white/40'
              }`}
            >
              <div className="text-2xl mb-2">{culture.emoji}</div>
              <div className="text-sm font-medium">{culture.name}</div>
              <div className="text-xs text-white/60">{culture.region}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  // Mobile-optimized tab navigation
  const MobileTabNavigation = () => (
    <div className={`${isMobile ? 'block' : 'hidden'} mb-6`}>
      <div className="flex space-x-1 bg-black/20 p-1 rounded-xl overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all whitespace-nowrap touch-manipulation ${
              activeTab === tab.id
                ? 'bg-white text-gray-900'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-sm">{tab.shortLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );

  // Desktop tab navigation
  const DesktopTabNavigation = () => (
    <div className={`${isMobile ? 'hidden' : 'block'} mb-8`}>
      <div className="flex space-x-1 bg-black/20 p-1 rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              activeTab === tab.id
                ? 'bg-white text-gray-900'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Mobile Header */}
      <MobileHeader />
      
      {/* Mobile Menu */}
      <MobileMenu />

      {/* Desktop Header */}
      <header className={`${isMobile ? 'hidden' : 'block'} bg-black/20 backdrop-blur-sm border-b border-white/10 p-4`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Cultural Time Machine
            </h1>
          </div>
          <nav className="flex space-x-6">
            <button className="hover:text-yellow-400 transition-colors">Dashboard</button>
            <button className="hover:text-yellow-400 transition-colors">Explore</button>
            <button className="hover:text-yellow-400 transition-colors">Research</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className={`max-w-7xl mx-auto ${isMobile ? 'p-4' : 'p-6'}`}>
        {/* Culture Selection - only show for non-settings tabs */}
        {activeTab !== 'settings' && <MobileCultureSelector />}

        {/* Tab Navigation */}
        <MobileTabNavigation />
        <DesktopTabNavigation />

        {/* Tab Content */}
        <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-white/10 p-4 md:p-8">
          {/* REPLACE THE OLD UPLOAD VIEW WITH THE ENHANCED ONE */}
          {activeTab === 'upload' && (
            <EnhancedUploadView 
              selectedCulture={selectedCulture} 
              isMobile={isMobile} 
            />
          )}
          {activeTab === 'search' && <AdvancedSearchView selectedCulture={selectedCulture} />}
          {activeTab === 'timeline' && (
            <TimelineView 
              selectedCulture={selectedCulture} 
              isPlaying={isPlaying} 
              setIsPlaying={setIsPlaying} 
            />
          )}
          {activeTab === 'analysis' && <AnalysisView selectedCulture={selectedCulture} />}
          {activeTab === 'map' && <RegionalMapView selectedCulture={selectedCulture} />}
          {activeTab === 'settings' && <SettingsView isMobile={isMobile} />}
        </div>

        {/* Mobile-optimized Quick Stats - only show for non-settings tabs */}
        {activeTab !== 'settings' && (
          <div className={`mt-6 grid ${isMobile ? 'grid-cols-2 gap-3' : 'grid-cols-2 md:grid-cols-5 gap-4'}`}>
            {[
              { label: 'Cultures', value: '5', icon: Users, color: 'text-blue-400' },
              { label: 'Practices', value: '850+', icon: FileText, color: 'text-green-400' },
              { label: 'Sites', value: '180', icon: Map, color: 'text-purple-400' },
              { label: 'Years', value: '75', icon: Calendar, color: 'text-yellow-400' },
              { label: 'Items', value: '1,247', icon: Search, color: 'text-pink-400' }
            ].map((stat, index) => (
              <div key={index} className={`bg-black/20 backdrop-blur-sm rounded-xl border border-white/10 text-center hover:border-white/20 transition-all ${isMobile ? 'p-3' : 'p-4'}`}>
                <stat.icon className={`mx-auto mb-2 ${stat.color} ${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`} />
                <p className={`font-bold ${isMobile ? 'text-lg' : 'text-2xl'}`}>{stat.value}</p>
                <p className={`text-white/70 ${isMobile ? 'text-xs' : 'text-sm'}`}>{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Feature Highlight - only show for search tab */}
        {activeTab === 'search' && (
          <div className="mt-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20 p-4 md:p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Search className="w-3 h-3 md:w-4 md:h-4 text-white" />
              </div>
              <h3 className={`font-bold text-white ${isMobile ? 'text-base' : 'text-lg'}`}>
                🎉 Advanced Cultural Search
              </h3>
            </div>
            <p className={`text-white/80 mb-4 ${isMobile ? 'text-sm' : ''}`}>
              Discover cultural practices with our powerful search engine. Filter by culture, time period, and category.
            </p>
            <div className={`grid gap-3 ${isMobile ? 'grid-cols-1 text-sm' : 'md:grid-cols-3'}`}>
              <div className="flex items-center space-x-2 text-blue-300">
                <span className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"></span>
                <span>10+ Cultural Categories</span>
              </div>
              <div className="flex items-center space-x-2 text-green-300">
                <span className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></span>
                <span>Real-time Results</span>
              </div>
              <div className="flex items-center space-x-2 text-purple-300">
                <span className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></span>
                <span>Smart Filtering</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default MobileOptimizedCulturalTimeMachine;