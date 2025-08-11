// components/SettingsView.jsx
import React, { useState } from 'react';
import { 
  Settings, 
  Bell, 
  Globe, 
  Palette, 
  Monitor, 
  FileText, 
  Save, 
  Trash2, 
  Download, 
  ChevronDown 
} from 'lucide-react';

const SettingsView = ({ isMobile = false }) => {
  // Settings state - in a real app, this would come from props or context
  const [settings, setSettings] = useState({
    theme: 'dark', // dark, light, auto
    language: 'en', // en, lg (Luganda), sw (Swahili)
    notifications: {
      newContent: true,
      culturalEvents: true,
      systemUpdates: false,
      weeklyDigest: true
    },
    display: {
      animationsEnabled: true,
      autoPlay: false,
      compactView: false,
      highContrast: false
    },
    privacy: {
      shareData: false,
      publicProfile: false,
      locationTracking: false
    },
    preferences: {
      defaultView: 'upload',
      favoriteRegions: ['Central Uganda', 'Northern Uganda'],
      contentFilters: ['All'],
      sortBy: 'recent'
    }
  });
  
  const [settingsChanged, setSettingsChanged] = useState(false);

  // Settings functions
  const updateSettings = (path, value) => {
    setSettings(prev => {
      const newSettings = { ...prev };
      const keys = path.split('.');
      let current = newSettings;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      
      setSettingsChanged(true);
      return newSettings;
    });
  };

  const saveSettings = () => {
    // Simulate saving to backend/localStorage
    console.log('Settings saved:', settings);
    setSettingsChanged(false);
    
    // Show success message
    const successElement = document.createElement('div');
    successElement.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
    successElement.textContent = 'Settings saved successfully!';
    document.body.appendChild(successElement);
    
    setTimeout(() => {
      if (document.body.contains(successElement)) {
        document.body.removeChild(successElement);
      }
    }, 3000);
  };

  const resetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      setSettings({
        theme: 'dark',
        language: 'en',
        notifications: {
          newContent: true,
          culturalEvents: true,
          systemUpdates: false,
          weeklyDigest: true
        },
        display: {
          animationsEnabled: true,
          autoPlay: false,
          compactView: false,
          highContrast: false
        },
        privacy: {
          shareData: false,
          publicProfile: false,
          locationTracking: false
        },
        preferences: {
          defaultView: 'upload',
          favoriteRegions: ['Central Uganda', 'Northern Uganda'],
          contentFilters: ['All'],
          sortBy: 'recent'
        }
      });
      setSettingsChanged(true);
    }
  };

  const exportData = () => {
    // Simulate data export
    const data = {
      settings,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cultural-time-machine-settings.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearCache = () => {
    if (window.confirm('This will clear all cached data and may require re-downloading content. Continue?')) {
      // Simulate cache clearing
      console.log('Cache cleared');
      alert('Cache cleared successfully!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Settings Header */}
      <div className="flex items-center justify-between">
        <h2 className={`${isMobile ? 'text-xl' : 'text-3xl'} font-bold`}>Settings & Preferences</h2>
        {settingsChanged && (
          <div className="flex space-x-2">
            <button
              onClick={saveSettings}
              className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-all touch-manipulation"
            >
              <Save className="w-4 h-4" />
              <span className="text-sm">Save Changes</span>
            </button>
          </div>
        )}
      </div>

      <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
        
        {/* Appearance Settings */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <div className="flex items-center space-x-3 mb-4">
            <Palette className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold">Appearance</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => updateSettings('theme', e.target.value)}
                className="w-full bg-black/20 border border-white/20 rounded-lg px-3 py-2 focus:border-purple-400 focus:outline-none text-white"
              >
                <option value="dark">🌙 Dark</option>
                <option value="light">☀️ Light</option>
                <option value="auto">🔄 Auto</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="flex items-center justify-between">
                <span className="text-sm">Animations</span>
                <input
                  type="checkbox"
                  checked={settings.display.animationsEnabled}
                  onChange={(e) => updateSettings('display.animationsEnabled', e.target.checked)}
                  className="rounded"
                />
              </label>
              
              <label className="flex items-center justify-between">
                <span className="text-sm">Auto-play content</span>
                <input
                  type="checkbox"
                  checked={settings.display.autoPlay}
                  onChange={(e) => updateSettings('display.autoPlay', e.target.checked)}
                  className="rounded"
                />
              </label>
              
              <label className="flex items-center justify-between">
                <span className="text-sm">Compact view</span>
                <input
                  type="checkbox"
                  checked={settings.display.compactView}
                  onChange={(e) => updateSettings('display.compactView', e.target.checked)}
                  className="rounded"
                />
              </label>
              
              <label className="flex items-center justify-between">
                <span className="text-sm">High contrast</span>
                <input
                  type="checkbox"
                  checked={settings.display.highContrast}
                  onChange={(e) => updateSettings('display.highContrast', e.target.checked)}
                  className="rounded"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Language & Region */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <div className="flex items-center space-x-3 mb-4">
            <Globe className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold">Language & Region</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Language</label>
              <select
                value={settings.language}
                onChange={(e) => updateSettings('language', e.target.value)}
                className="w-full bg-black/20 border border-white/20 rounded-lg px-3 py-2 focus:border-blue-400 focus:outline-none text-white"
              >
                <option value="en">🇺🇸 English</option>
                <option value="lg">🇺🇬 Luganda</option>
                <option value="sw">🇰🇪 Swahili</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Favorite Regions</label>
              <div className="space-y-2">
                {['Central Uganda', 'Northern Uganda', 'Eastern Uganda', 'Western Uganda', 'Southwest Uganda'].map(region => (
                  <label key={region} className="flex items-center justify-between text-sm">
                    <span>{region}</span>
                    <input
                      type="checkbox"
                      checked={settings.preferences.favoriteRegions.includes(region)}
                      onChange={(e) => {
                        const current = settings.preferences.favoriteRegions;
                        const updated = e.target.checked
                          ? [...current, region]
                          : current.filter(r => r !== region);
                        updateSettings('preferences.favoriteRegions', updated);
                      }}
                      className="rounded"
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <div className="flex items-center space-x-3 mb-4">
            <Bell className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-semibold">Notifications</h3>
          </div>
          
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">New Content</div>
                <div className="text-xs text-white/60">Cultural uploads & updates</div>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.newContent}
                onChange={(e) => updateSettings('notifications.newContent', e.target.checked)}
                className="rounded"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Cultural Events</div>
                <div className="text-xs text-white/60">Festivals & ceremonies</div>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.culturalEvents}
                onChange={(e) => updateSettings('notifications.culturalEvents', e.target.checked)}
                className="rounded"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">System Updates</div>
                <div className="text-xs text-white/60">App improvements</div>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.systemUpdates}
                onChange={(e) => updateSettings('notifications.systemUpdates', e.target.checked)}
                className="rounded"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Weekly Digest</div>
                <div className="text-xs text-white/60">Summary emails</div>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.weeklyDigest}
                onChange={(e) => updateSettings('notifications.weeklyDigest', e.target.checked)}
                className="rounded"
              />
            </label>
          </div>
        </div>

        {/* Content Preferences */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <div className="flex items-center space-x-3 mb-4">
            <FileText className="w-5 h-5 text-green-400" />
            <h3 className="text-lg font-semibold">Content</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Default View</label>
              <select
                value={settings.preferences.defaultView}
                onChange={(e) => updateSettings('preferences.defaultView', e.target.value)}
                className="w-full bg-black/20 border border-white/20 rounded-lg px-3 py-2 focus:border-green-400 focus:outline-none text-white"
              >
                <option value="upload">📤 Upload</option>
                <option value="search">🔍 Search</option>
                <option value="timeline">📅 Timeline</option>
                <option value="map">🗺️ Map</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Sort Content By</label>
              <select
                value={settings.preferences.sortBy}
                onChange={(e) => updateSettings('preferences.sortBy', e.target.value)}
                className="w-full bg-black/20 border border-white/20 rounded-lg px-3 py-2 focus:border-green-400 focus:outline-none text-white"
              >
                <option value="recent">🕒 Most Recent</option>
                <option value="popular">⭐ Most Popular</option>
                <option value="alphabetical">🔤 A-Z</option>
                <option value="cultural">🎭 By Culture</option>
              </select>
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <div className="flex items-center space-x-3 mb-4">
            <Settings className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-semibold">Privacy</h3>
          </div>
          
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Share Usage Data</div>
                <div className="text-xs text-white/60">Help improve the app</div>
              </div>
              <input
                type="checkbox"
                checked={settings.privacy.shareData}
                onChange={(e) => updateSettings('privacy.shareData', e.target.checked)}
                className="rounded"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Public Profile</div>
                <div className="text-xs text-white/60">Others can see your contributions</div>
              </div>
              <input
                type="checkbox"
                checked={settings.privacy.publicProfile}
                onChange={(e) => updateSettings('privacy.publicProfile', e.target.checked)}
                className="rounded"
              />
            </label>
            
            <label className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">Location Tracking</div>
                <div className="text-xs text-white/60">For regional content</div>
              </div>
              <input
                type="checkbox"
                checked={settings.privacy.locationTracking}
                onChange={(e) => updateSettings('privacy.locationTracking', e.target.checked)}
                className="rounded"
              />
            </label>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white/5 rounded-xl border border-white/10 p-4">
          <div className="flex items-center space-x-3 mb-4">
            <Monitor className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-semibold">Data Management</h3>
          </div>
          
          <div className="space-y-3">
            <button 
              onClick={exportData}
              className="w-full flex items-center justify-between bg-blue-500/20 hover:bg-blue-500/30 p-3 rounded-lg border border-blue-400/30 transition-all touch-manipulation"
            >
              <div className="flex items-center space-x-3">
                <Download className="w-4 h-4" />
                <div className="text-left">
                  <div className="text-sm font-medium">Export Data</div>
                  <div className="text-xs text-white/60">Download your content</div>
                </div>
              </div>
              <ChevronDown className="w-4 h-4" />
            </button>
            
            <button 
              onClick={clearCache}
              className="w-full flex items-center justify-between bg-red-500/20 hover:bg-red-500/30 p-3 rounded-lg border border-red-400/30 transition-all touch-manipulation"
            >
              <div className="flex items-center space-x-3">
                <Trash2 className="w-4 h-4" />
                <div className="text-left">
                  <div className="text-sm font-medium">Clear Cache</div>
                  <div className="text-xs text-white/60">Free up storage space</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Settings Actions */}
      <div className="flex justify-between items-center pt-6 border-t border-white/10">
        <button
          onClick={resetSettings}
          className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors touch-manipulation"
        >
          <Trash2 className="w-4 h-4" />
          <span>Reset to Defaults</span>
        </button>
        
        {settingsChanged && (
          <div className="flex space-x-3">
            <button
              onClick={() => {
                setSettingsChanged(false);
                // In a real app, you'd reload from saved state
                window.location.reload();
              }}
              className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-all touch-manipulation"
            >
              Cancel
            </button>
            <button
              onClick={saveSettings}
              className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all touch-manipulation"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsView;