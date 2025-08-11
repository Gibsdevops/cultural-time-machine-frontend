import React, { useState, useEffect } from 'react';
import { Map, MapPin, Users, Calendar, TrendingUp, Eye, Navigation, Loader2 } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import '../RegionalMapView.css';
import culturalAPI from '../services/culturalAPI';

const culturalMarkerIcon = new L.Icon({
  iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const selectedCulturalMarkerIcon = new L.Icon({
  iconUrl: 'https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// A new component to handle map centering
const MapCenterer = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 9, { animate: true, duration: 1.5 });
    }
  }, [map, center]);
  return null;
};

const RegionalMapView = ({ selectedCulture }) => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [mapMode, setMapMode] = useState('cultural');
  const [timeSlider, setTimeSlider] = useState(4);
  const [showLegend, setShowLegend] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(2);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [allRegionalData, setAllRegionalData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllRegionalData = async () => {
      try {
        setLoading(true);
        const data = await culturalAPI.getRegionalData();
        setAllRegionalData(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch all regional data:", err);
        setError("Failed to load regional data. Please try again.");
        setLoading(false);
      }
    };
    fetchAllRegionalData();
  }, []);

  useEffect(() => {
    if (selectedCulture && allRegionalData) {
      const normalizedSelectedCulture = selectedCulture.trim().toLowerCase();
      const cultureKey = Object.keys(allRegionalData).find(key => 
        key.trim().toLowerCase() === normalizedSelectedCulture
      );
      if (cultureKey) {
        setSelectedRegion(cultureKey);
      } else {
        setSelectedRegion(null);
      }
    } else {
      setSelectedRegion(null);
    }
  }, [selectedCulture, allRegionalData]);

  const timeperiods = ['1950s', '1970s', '1990s', '2000s', '2020s'];

  const getHotspotIcon = (type) => {
    const icons = {
      'royal': '👑', 'heritage': '🏛️', 'music': '🎵', 'ritual': '🎭', 'peace': '🕊️',
      'healing': '🌿', 'livelihood': '🎣', 'agriculture': '🌾', 'oral_tradition': '📖',
      'governance': '🏛️'
    };
    return icons[type] || '📍';
  };

  const startAnimation = () => {
    setIsAnimating(true);
    let currentTime = 0;
    const interval = setInterval(() => {
      setTimeSlider(currentTime);
      currentTime = (currentTime + 1) % 5;
      if (currentTime === 0) {
        setIsAnimating(false);
        clearInterval(interval);
      }
    }, animationSpeed * 1000);
  };

  const MapLegend = () => (
    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm rounded-xl p-4 border border-white/20 max-w-xs z-[1000]">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-white">Map Legend</h4>
        <button 
          onClick={() => setShowLegend(!showLegend)} 
          className="text-white/60 hover:text-white transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>
      {showLegend && (
        <div className="space-y-2 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-white/80">Other Cultures</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-white/80">Selected Culture</span>
          </div>
        </div>
      )}
    </div>
  );

  const RegionDetails = ({ region }) => (
    <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-6 border border-purple-500/20">
      <h3 className="text-xl font-bold text-purple-300 mb-4">{region.name}</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-white/60">Cultural Items</p>
          <p className="text-lg font-semibold text-white">{region.itemCount}</p>
        </div>
        <div>
          <p className="text-sm text-white/60">Cultural Sites</p>
          <p className="text-lg font-semibold text-white">{region.culturalSites}</p>
        </div>
        <div>
          <p className="text-sm text-white/60">Evolution Level</p>
          <p className="text-lg font-semibold text-green-400">{region.evolutionLevel}%</p>
        </div>
        <div>
          <p className="text-sm text-white/60">Last Updated</p>
          <p className="text-lg font-semibold text-white">
            {region.lastUpdated ? new Date(region.lastUpdated).toLocaleDateString() : 'N/A'}
          </p>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-white/60 mb-2">Primary Activities</p>
        <div className="flex flex-wrap gap-2">
          {region.primaryActivities.map((activity, idx) => (
            <span key={idx} className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs">
              {activity}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm text-white/60 mb-2">Cultural Hotspots</p>
        <div className="space-y-2">
          {region.culturalHotspots.map((hotspot, idx) => (
            <div key={idx} className="flex items-center space-x-2 text-sm">
              <span className="text-base">{getHotspotIcon(hotspot.type)}</span>
              <span className="text-white/80">{hotspot.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
  
  const selectedCultureCoordinates = selectedRegion && allRegionalData[selectedRegion] 
    ? [allRegionalData[selectedRegion].coordinates.lat, allRegionalData[selectedRegion].coordinates.lng] 
    : null;

  if (loading) {
    return (
      <div className="text-center py-12 flex flex-col items-center justify-center">
        <Loader2 className="w-16 h-16 text-blue-500 animate-spin mb-4" />
        <h3 className="text-xl font-semibold mb-2 text-white">Loading Cultural Map Data...</h3>
        <p className="text-white/70">Fetching regional information from the AI backend</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <Map className="w-16 h-16 mx-auto mb-4 text-red-500/50" />
        <h3 className="text-xl font-semibold mb-2 text-white">Error Loading Map</h3>
        <p className="text-white/70">An error occurred: {error}</p>
        <p className="text-white/70 mt-2">Please ensure the backend server is running and the API is accessible.</p>
      </div>
    );
  }
  
  const currentRegionDetails = selectedRegion ? allRegionalData[selectedRegion] : null;

  if (!selectedCulture || !currentRegionDetails) {
    return (
      <div className="text-center py-12">
        <Map className="w-16 h-16 mx-auto mb-4 text-white/50" />
        <h3 className="text-xl font-semibold mb-2 text-white">Regional Cultural Map</h3>
        <p className="text-white/70">Select a culture above to explore its regional distribution and evolution</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Regional Cultural Map
          </h3>
          <p className="text-white/70 mt-1">Explore {selectedCulture} cultural distribution across Uganda</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={mapMode}
            onChange={(e) => setMapMode(e.target.value)}
            className="bg-black/30 text-white rounded-lg px-4 py-2 border border-white/20 focus:border-blue-400 focus:outline-none"
          >
            <option value="cultural">Cultural Distribution</option>
            <option value="evolution">Evolution Intensity</option>
            <option value="migration">Migration Patterns</option>
          </select>
          
          <button
            onClick={startAnimation}
            disabled={isAnimating}
            className="bg-gradient-to-r from-green-500 to-blue-500 px-4 py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnimating ? 'Animating...' : 'Animate Timeline'}
          </button>
        </div>
      </div>

      <div className="bg-black/20 rounded-xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-white">Time Period: {timeperiods[timeSlider]}</h4>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-white/70">Cultural Evolution Over Time</span>
          </div>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min="0"
            max="4"
            value={timeSlider}
            onChange={(e) => setTimeSlider(parseInt(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-white/60 mt-2">
            {timeperiods.map((period, idx) => (
              <span key={idx} className={timeSlider === idx ? 'text-blue-400 font-semibold' : ''}>{period}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="relative bg-gradient-to-br from-green-900/20 to-blue-900/20 rounded-2xl p-8 border border-green-500/20 overflow-hidden min-h-[500px]">
            <MapLegend />
            
            <div className="w-full h-full" style={{ height: '500px' }}>
              <MapContainer 
                center={[1.3733, 32.2903]}
                zoom={7}
                className="w-full h-full rounded-xl"
              >
                <MapCenterer center={selectedCultureCoordinates} /> 
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                />
                
                {Object.entries(allRegionalData).map(([culture, region]) => {
                  // Correctly define isSelected here, inside the map callback
                  const isSelected = selectedCulture && culture.toLowerCase() === selectedCulture.toLowerCase();

                  return (
                    <Marker
                      key={culture}
                      position={[region.coordinates.lat, region.coordinates.lng]}
                      icon={isSelected ? selectedCulturalMarkerIcon : culturalMarkerIcon}
                      eventHandlers={{
                        click: () => setSelectedRegion(culture),
                      }}
                    >
                      <Popup>
                        <h3 className="font-bold text-lg">{culture}</h3>
                        <p>Cultural Items: {region.itemCount}</p>
                        <p>Evolution Level: {region.evolutionLevel}%</p>
                      </Popup>
                    </Marker>
                  );
                })}

              </MapContainer>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {selectedRegion && allRegionalData[selectedRegion] ? (
            <RegionDetails region={allRegionalData[selectedRegion]} />
          ) : (
            <div className="bg-gradient-to-br from-gray-500/10 to-gray-600/10 rounded-xl p-6 border border-gray-500/20 text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold mb-2 text-white">Select a Region</h3>
              <p className="text-white/70 text-sm">Click on any region marker to explore detailed cultural information</p>
            </div>
          )}

          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl p-4 border border-indigo-500/20">
            <h4 className="font-semibold mb-3 text-white">Uganda Cultural Overview</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/70">Total Cultures</span>
                <span className="font-medium text-white">{Object.keys(allRegionalData).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Cultural Items</span>
                <span className="font-medium text-white">
                  {Object.values(allRegionalData).reduce((sum, region) => sum + region.itemCount, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Average Evolution</span>
                <span className="font-medium text-green-400">
                  {Math.round(Object.values(allRegionalData).reduce((sum, region) => sum + region.evolutionLevel, 0) / Object.keys(allRegionalData).length)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Digital Integration</span>
                <span className="font-medium text-blue-400">High</span>
              </div>
            </div>
        </div>
        </div>
      </div>

      <div className="bg-black/20 rounded-xl p-4 border border-white/10">
        <div className="flex items-center space-x-2 mb-2">
          <Navigation className="w-4 h-4 text-blue-400" />
          <h4 className="font-semibold text-white">Map Navigation</h4>
        </div>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-white/70">
          <div>📍 <strong>Click regions</strong> to explore cultural details</div>
          <div>⏯️ <strong>Use time slider</strong> to see evolution over decades</div>
          <div>🎛️ <strong>Switch map modes</strong> for different perspectives</div>
        </div>
      </div>
    </div>
  );
};

export default RegionalMapView;