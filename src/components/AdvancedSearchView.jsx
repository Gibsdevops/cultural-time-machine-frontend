// import React, { useState, useMemo, useEffect } from 'react';
// import { Search, Filter, Calendar, MapPin, Users, Music, Crown, Book, X, ChevronDown, Star, Clock, Zap } from 'lucide-react';

// const AdvancedSearchView = ({ selectedCulture }) => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [activeFilters, setActiveFilters] = useState({
//     cultures: [],
//     timePeriods: [],
//     categories: [],
//     regions: [],
//     contentTypes: []
//   });
//   const [showFilters, setShowFilters] = useState(false);
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [sortBy, setSortBy] = useState('relevance');
//   const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

//   // Comprehensive cultural database for search
//   const culturalDatabase = {
//     practices: [
//       {
//         id: 1,
//         title: 'Kiganda Marriage Ceremonies',
//         culture: 'Baganda',
//         category: 'Rituals',
//         region: 'Central Uganda',
//         timePeriod: '1950s-2020s',
//         description: 'Traditional wedding ceremonies involving clan negotiations, dowry payments, and ceremonial rites.',
//         contentType: 'Cultural Practice',
//         keywords: ['marriage', 'wedding', 'ceremony', 'dowry', 'clan'],
//         evolutionLevel: 'High',
//         modernAdaptation: 'Now incorporates modern wedding elements while maintaining traditional core',
//         relevanceScore: 95
//       },
//       {
//         id: 2,
//         title: 'Bakiga Terraced Agriculture',
//         culture: 'Bakiga',
//         category: 'Livelihood',
//         region: 'Kigezi Region',
//         timePeriod: '1900s-2020s',
//         description: 'Sophisticated hillside farming techniques using terraced fields for sustainable agriculture.',
//         contentType: 'Agricultural Practice',
//         keywords: ['farming', 'agriculture', 'terraces', 'hills', 'sustainable'],
//         evolutionLevel: 'Medium',
//         modernAdaptation: 'Enhanced with modern tools but traditional methods preserved',
//         relevanceScore: 88
//       },
//       {
//         id: 3,
//         title: 'Acholi Traditional Healing',
//         culture: 'Acholi',
//         category: 'Medicine',
//         region: 'Northern Uganda',
//         timePeriod: '1800s-2020s',
//         description: 'Herbal medicine practices and spiritual healing ceremonies for community wellness.',
//         contentType: 'Medical Practice',
//         keywords: ['healing', 'medicine', 'herbs', 'spiritual', 'wellness'],
//         evolutionLevel: 'Medium',
//         modernAdaptation: 'Integrated with modern healthcare while preserving traditional knowledge',
//         relevanceScore: 82
//       },
//       {
//         id: 4,
//         title: 'Basoga Kadodi Dance',
//         culture: 'Basoga',
//         category: 'Arts',
//         region: 'Eastern Uganda',
//         timePeriod: '1700s-2020s',
//         description: 'Traditional dance performed during harvest celebrations and royal ceremonies.',
//         contentType: 'Performance Art',
//         keywords: ['dance', 'music', 'harvest', 'celebration', 'performance'],
//         evolutionLevel: 'High',
//         modernAdaptation: 'Performed in schools and cultural festivals with modern music integration',
//         relevanceScore: 90
//       },
//       {
//         id: 5,
//         title: 'Lango Oral Storytelling',
//         culture: 'Lango',
//         category: 'Literature',
//         region: 'Northern Uganda',
//         timePeriod: '1600s-2020s',
//         description: 'Transmission of cultural values, history, and wisdom through oral narratives.',
//         contentType: 'Oral Tradition',
//         keywords: ['stories', 'oral', 'tradition', 'history', 'wisdom'],
//         evolutionLevel: 'Medium',
//         modernAdaptation: 'Now recorded digitally and taught in cultural centers',
//         relevanceScore: 85
//       },
//       {
//         id: 6,
//         title: 'Buganda Parliament (Lukiiko)',
//         culture: 'Baganda',
//         category: 'Governance',
//         region: 'Central Uganda',
//         timePeriod: '1400s-2020s',
//         description: 'Traditional governance system with clan representation and democratic decision-making.',
//         contentType: 'Governance System',
//         keywords: ['parliament', 'governance', 'democracy', 'clans', 'politics'],
//         evolutionLevel: 'High',
//         modernAdaptation: 'Operates alongside modern government structures',
//         relevanceScore: 92
//       },
//       {
//         id: 7,
//         title: 'Bakiga Basket Weaving',
//         culture: 'Bakiga',
//         category: 'Crafts',
//         region: 'Kigezi Region',
//         timePeriod: '1800s-2020s',
//         description: 'Intricate basket weaving using local materials for storage and artistic expression.',
//         contentType: 'Craft Tradition',
//         keywords: ['baskets', 'weaving', 'crafts', 'art', 'traditional'],
//         evolutionLevel: 'Medium',
//         modernAdaptation: 'Commercialized for tourism while maintaining traditional techniques',
//         relevanceScore: 78
//       },
//       {
//         id: 8,
//         title: 'Source of the Nile Rituals',
//         culture: 'Basoga',
//         category: 'Spiritual',
//         region: 'Eastern Uganda',
//         timePeriod: '1200s-2020s',
//         description: 'Sacred ceremonies performed at the source of River Nile for blessings and purification.',
//         contentType: 'Spiritual Practice',
//         keywords: ['nile', 'river', 'sacred', 'ritual', 'blessing'],
//         evolutionLevel: 'Medium',
//         modernAdaptation: 'Continues with tourism integration and cultural education',
//         relevanceScore: 87
//       }
//     ],
    
//     sites: [
//       {
//         id: 9,
//         title: 'Kasubi Tombs',
//         culture: 'Baganda',
//         category: 'Heritage',
//         region: 'Central Uganda',
//         timePeriod: '1400s-2020s',
//         description: 'Royal burial site of Buganda kings, UNESCO World Heritage Site.',
//         contentType: 'Heritage Site',
//         keywords: ['tombs', 'royal', 'kings', 'heritage', 'unesco'],
//         evolutionLevel: 'High',
//         modernAdaptation: 'Restored after fire, modern conservation techniques applied',
//         relevanceScore: 98
//       },
//       {
//         id: 10,
//         title: 'Echuya Forest Cultural Sites',
//         culture: 'Bakiga',
//         category: 'Sacred Places',
//         region: 'Kigezi Region',
//         timePeriod: '1000s-2020s',
//         description: 'Sacred forest areas used for traditional ceremonies and spiritual practices.',
//         contentType: 'Sacred Site',
//         keywords: ['forest', 'sacred', 'ceremonies', 'spiritual', 'nature'],
//         evolutionLevel: 'Low',
//         modernAdaptation: 'Protected as cultural and environmental conservation area',
//         relevanceScore: 75
//       }
//     ]
//   };

//   // Filter options
//   const filterOptions = {
//     cultures: ['Bakiga', 'Baganda', 'Basoga', 'Acholi', 'Lango'],
//     timePeriods: ['Pre-1900', '1900s-1950s', '1950s-1980s', '1980s-2000s', '2000s-2020s'],
//     categories: ['Rituals', 'Livelihood', 'Medicine', 'Arts', 'Literature', 'Governance', 'Crafts', 'Spiritual', 'Heritage', 'Sacred Places'],
//     regions: ['Central Uganda', 'Kigezi Region', 'Northern Uganda', 'Eastern Uganda'],
//     contentTypes: ['Cultural Practice', 'Agricultural Practice', 'Medical Practice', 'Performance Art', 'Oral Tradition', 'Governance System', 'Craft Tradition', 'Spiritual Practice', 'Heritage Site', 'Sacred Site']
//   };

//   // Combined search data
//   const allCulturalData = useMemo(() => {
//     return [...culturalDatabase.practices, ...culturalDatabase.sites];
//   }, []);

//   // Search function
//   const performSearch = useMemo(() => {
//     if (!searchQuery.trim() && Object.values(activeFilters).every(arr => arr.length === 0)) {
//       return allCulturalData.slice(0, 6); // Show sample results when no search
//     }

//     let filtered = allCulturalData;

//     // Text search
//     if (searchQuery.trim()) {
//       const query = searchQuery.toLowerCase();
//       filtered = filtered.filter(item => 
//         item.title.toLowerCase().includes(query) ||
//         item.description.toLowerCase().includes(query) ||
//         item.keywords.some(keyword => keyword.toLowerCase().includes(query)) ||
//         item.culture.toLowerCase().includes(query) ||
//         item.category.toLowerCase().includes(query)
//       );
//     }

//     // Apply filters
//     if (activeFilters.cultures.length > 0) {
//       filtered = filtered.filter(item => activeFilters.cultures.includes(item.culture));
//     }

//     if (activeFilters.categories.length > 0) {
//       filtered = filtered.filter(item => activeFilters.categories.includes(item.category));
//     }

//     if (activeFilters.regions.length > 0) {
//       filtered = filtered.filter(item => activeFilters.regions.includes(item.region));
//     }

//     if (activeFilters.contentTypes.length > 0) {
//       filtered = filtered.filter(item => activeFilters.contentTypes.includes(item.contentType));
//     }

//     // Sort results
//     switch (sortBy) {
//       case 'relevance':
//         filtered.sort((a, b) => b.relevanceScore - a.relevanceScore);
//         break;
//       case 'alphabetical':
//         filtered.sort((a, b) => a.title.localeCompare(b.title));
//         break;
//       case 'culture':
//         filtered.sort((a, b) => a.culture.localeCompare(b.culture));
//         break;
//       case 'category':
//         filtered.sort((a, b) => a.category.localeCompare(b.category));
//         break;
//     }

//     return filtered;
//   }, [searchQuery, activeFilters, sortBy, allCulturalData]);

//   // Update search results with animation
//   useEffect(() => {
//     setIsSearching(true);
//     const timer = setTimeout(() => {
//       setSearchResults(performSearch);
//       setIsSearching(false);
//     }, 300);
//     return () => clearTimeout(timer);
//   }, [performSearch]);

//   const toggleFilter = (filterType, value) => {
//     setActiveFilters(prev => ({
//       ...prev,
//       [filterType]: prev[filterType].includes(value)
//         ? prev[filterType].filter(item => item !== value)
//         : [...prev[filterType], value]
//     }));
//   };

//   const clearAllFilters = () => {
//     setActiveFilters({
//       cultures: [],
//       timePeriods: [],
//       categories: [],
//       regions: [],
//       contentTypes: []
//     });
//     setSearchQuery('');
//   };

//   const getActiveFilterCount = () => {
//     return Object.values(activeFilters).reduce((count, arr) => count + arr.length, 0);
//   };

//   const getCategoryIcon = (category) => {
//     const icons = {
//       'Rituals': '🎭',
//       'Livelihood': '🌾',
//       'Medicine': '🌿',
//       'Arts': '🎵',
//       'Literature': '📖',
//       'Governance': '🏛️',
//       'Crafts': '🧺',
//       'Spiritual': '✨',
//       'Heritage': '🏛️',
//       'Sacred Places': '🌳'
//     };
//     return icons[category] || '📋';
//   };

//   const getEvolutionColor = (level) => {
//     switch (level) {
//       case 'High': return 'text-green-400';
//       case 'Medium': return 'text-yellow-400';
//       case 'Low': return 'text-red-400';
//       default: return 'text-gray-400';
//     }
//   };

//   const FilterSection = ({ title, filterType, options, icon: Icon }) => (
//     <div className="mb-4">
//       <div className="flex items-center space-x-2 mb-2">
//         <Icon className="w-4 h-4 text-blue-400" />
//         <h4 className="font-semibold text-white">{title}</h4>
//       </div>
//       <div className="flex flex-wrap gap-2">
//         {options.map((option) => (
//           <button
//             key={option}
//             onClick={() => toggleFilter(filterType, option)}
//             className={`px-3 py-1 rounded-full text-sm transition-all ${
//               activeFilters[filterType].includes(option)
//                 ? 'bg-blue-500 text-white'
//                 : 'bg-white/10 text-white/70 hover:bg-white/20'
//             }`}
//           >
//             {option}
//           </button>
//         ))}
//       </div>
//     </div>
//   );

//   const ResultCard = ({ item }) => (
//     <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer group">
//       <div className="flex items-start justify-between mb-3">
//         <div className="flex items-center space-x-2">
//           <span className="text-2xl">{getCategoryIcon(item.category)}</span>
//           <div>
//             <h3 className="text-lg font-bold text-purple-300 group-hover:text-purple-200 transition-colors">
//               {item.title}
//             </h3>
//             <div className="flex items-center space-x-2 text-sm text-white/60">
//               <span>{item.culture}</span>
//               <span>•</span>
//               <span>{item.category}</span>
//             </div>
//           </div>
//         </div>
//         <div className="flex items-center space-x-2">
//           <div className={`text-sm font-medium ${getEvolutionColor(item.evolutionLevel)}`}>
//             {item.evolutionLevel}
//           </div>
//           <Star className="w-4 h-4 text-yellow-400" />
//         </div>
//       </div>
      
//       <p className="text-white/80 text-sm mb-4 line-clamp-2">
//         {item.description}
//       </p>
      
//       <div className="flex items-center justify-between">
//         <div className="flex items-center space-x-4 text-xs text-white/50">
//           <div className="flex items-center space-x-1">
//             <MapPin className="w-3 h-3" />
//             <span>{item.region}</span>
//           </div>
//           <div className="flex items-center space-x-1">
//             <Clock className="w-3 h-3" />
//             <span>{item.timePeriod}</span>
//           </div>
//         </div>
//         <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
//           Explore →
//         </button>
//       </div>
      
//       <div className="mt-3 pt-3 border-t border-white/10">
//         <p className="text-xs text-white/60">
//           <strong>Modern Adaptation:</strong> {item.modernAdaptation}
//         </p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="text-center">
//         <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
//           Cultural Knowledge Search
//         </h3>
//         <p className="text-white/70">
//           Discover cultural practices, traditions, and heritage sites across Uganda's diverse communities
//         </p>
//       </div>

//       {/* Search Bar */}
//       <div className="relative">
//         <div className="relative">
//           <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search cultural practices, traditions, sites, or heritage..."
//             className="w-full pl-12 pr-4 py-4 bg-black/30 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-blue-400 focus:outline-none text-lg"
//           />
//           {searchQuery && (
//             <button
//               onClick={() => setSearchQuery('')}
//               className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Search Controls */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div className="flex items-center space-x-4">
//           <button
//             onClick={() => setShowFilters(!showFilters)}
//             className="flex items-center space-x-2 px-4 py-2 bg-black/30 border border-white/20 rounded-lg hover:bg-black/40 transition-all"
//           >
//             <Filter className="w-4 h-4" />
//             <span>Filters</span>
//             {getActiveFilterCount() > 0 && (
//               <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
//                 {getActiveFilterCount()}
//               </span>
//             )}
//             <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
//           </button>

//           {getActiveFilterCount() > 0 && (
//             <button
//               onClick={clearAllFilters}
//               className="text-red-400 hover:text-red-300 text-sm"
//             >
//               Clear All Filters
//             </button>
//           )}
//         </div>

//         <div className="flex items-center space-x-4">
//           <select
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//             className="bg-black/30 border border-white/20 rounded-lg px-4 py-2 text-white focus:border-blue-400 focus:outline-none"
//           >
//             <option value="relevance">Sort by Relevance</option>
//             <option value="alphabetical">Sort Alphabetically</option>
//             <option value="culture">Sort by Culture</option>
//             <option value="category">Sort by Category</option>
//           </select>

//           <div className="flex bg-black/30 border border-white/20 rounded-lg p-1">
//             <button
//               onClick={() => setViewMode('grid')}
//               className={`px-3 py-1 rounded text-sm transition-all ${
//                 viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-white/70'
//               }`}
//             >
//               Grid
//             </button>
//             <button
//               onClick={() => setViewMode('list')}
//               className={`px-3 py-1 rounded text-sm transition-all ${
//                 viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-white/70'
//               }`}
//             >
//               List
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Filters Panel */}
//       {showFilters && (
//         <div className="bg-black/20 border border-white/10 rounded-xl p-6">
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             <FilterSection
//               title="Cultures"
//               filterType="cultures"
//               options={filterOptions.cultures}
//               icon={Users}
//             />
//             <FilterSection
//               title="Categories"
//               filterType="categories"
//               options={filterOptions.categories}
//               icon={Book}
//             />
//             <FilterSection
//               title="Regions"
//               filterType="regions"
//               options={filterOptions.regions}
//               icon={MapPin}
//             />
//             <FilterSection
//               title="Time Periods"
//               filterType="timePeriods"
//               options={filterOptions.timePeriods}
//               icon={Calendar}
//             />
//             <FilterSection
//               title="Content Types"
//               filterType="contentTypes"
//               options={filterOptions.contentTypes}
//               icon={Filter}
//             />
//           </div>
//         </div>
//       )}

//       {/* Search Results */}
//       <div>
//         <div className="flex items-center justify-between mb-4">
//           <h4 className="text-lg font-semibold text-white">
//             {isSearching ? (
//               <div className="flex items-center space-x-2">
//                 <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
//                 <span>Searching...</span>
//               </div>
//             ) : (
//               `Found ${searchResults.length} results`
//             )}
//           </h4>
//         </div>

//         {searchResults.length > 0 ? (
//           <div className={`grid gap-6 ${
//             viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
//           }`}>
//             {searchResults.map((item) => (
//               <ResultCard key={item.id} item={item} />
//             ))}
//           </div>
//         ) : !isSearching ? (
//           <div className="text-center py-12 text-white/50">
//             <Search className="w-16 h-16 mx-auto mb-4" />
//             <h3 className="text-xl font-semibold mb-2">No results found</h3>
//             <p>Try adjusting your search terms or filters</p>
//           </div>
//         ) : null}
//       </div>

//       {/* Quick Search Suggestions */}
//       {!searchQuery && getActiveFilterCount() === 0 && (
//         <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl p-6 border border-indigo-500/20">
//           <h4 className="text-lg font-semibold mb-4 text-white">Popular Searches</h4>
//           <div className="flex flex-wrap gap-2">
//             {['marriage ceremonies', 'traditional healing', 'royal sites', 'dance traditions', 'agricultural practices', 'oral stories'].map((suggestion) => (
//               <button
//                 key={suggestion}
//                 onClick={() => setSearchQuery(suggestion)}
//                 className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm text-white/80 transition-all"
//               >
//                 <Zap className="w-3 h-3 inline mr-1" />
//                 {suggestion}
//               </button>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdvancedSearchView;

import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Calendar, MapPin, Users, Music, Crown, Book, X, ChevronDown, Star, Clock, Zap, List, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Data and Utilities ---

// Comprehensive cultural database for search
const culturalDatabase = {
  practices: [
    {
      id: 1,
      title: 'Kiganda Marriage Ceremonies',
      culture: 'Baganda',
      category: 'Rituals',
      region: 'Central Uganda',
      timePeriod: '1950s-2020s',
      description: 'Traditional wedding ceremonies involving clan negotiations, dowry payments, and ceremonial rites.',
      contentType: 'Cultural Practice',
      keywords: ['marriage', 'wedding', 'ceremony', 'dowry', 'clan'],
      evolutionLevel: 'High',
      modernAdaptation: 'Now incorporates modern wedding elements while maintaining traditional core',
      relevanceScore: 95
    },
    {
      id: 2,
      title: 'Bakiga Terraced Agriculture',
      culture: 'Bakiga',
      category: 'Livelihood',
      region: 'Kigezi Region',
      timePeriod: '1900s-2020s',
      description: 'Sophisticated hillside farming techniques using terraced fields for sustainable agriculture.',
      contentType: 'Agricultural Practice',
      keywords: ['farming', 'agriculture', 'terraces', 'hills', 'sustainable'],
      evolutionLevel: 'Medium',
      modernAdaptation: 'Enhanced with modern tools but traditional methods preserved',
      relevanceScore: 88
    },
    {
      id: 3,
      title: 'Acholi Traditional Healing',
      culture: 'Acholi',
      category: 'Medicine',
      region: 'Northern Uganda',
      timePeriod: '1800s-2020s',
      description: 'Herbal medicine practices and spiritual healing ceremonies for community wellness.',
      contentType: 'Medical Practice',
      keywords: ['healing', 'medicine', 'herbs', 'spiritual', 'wellness'],
      evolutionLevel: 'Medium',
      modernAdaptation: 'Integrated with modern healthcare while preserving traditional knowledge',
      relevanceScore: 82
    },
    {
      id: 4,
      title: 'Basoga Kadodi Dance',
      culture: 'Basoga',
      category: 'Arts',
      region: 'Eastern Uganda',
      timePeriod: '1700s-2020s',
      description: 'Traditional dance performed during harvest celebrations and royal ceremonies.',
      contentType: 'Performance Art',
      keywords: ['dance', 'music', 'harvest', 'celebration', 'performance'],
      evolutionLevel: 'High',
      modernAdaptation: 'Performed in schools and cultural festivals with modern music integration',
      relevanceScore: 90
    },
    {
      id: 5,
      title: 'Lango Oral Storytelling',
      culture: 'Lango',
      category: 'Literature',
      region: 'Northern Uganda',
      timePeriod: '1600s-2020s',
      description: 'Transmission of cultural values, history, and wisdom through oral narratives.',
      contentType: 'Oral Tradition',
      keywords: ['stories', 'oral', 'tradition', 'history', 'wisdom'],
      evolutionLevel: 'Medium',
      modernAdaptation: 'Now recorded digitally and taught in cultural centers',
      relevanceScore: 85
    },
    {
      id: 6,
      title: 'Buganda Parliament (Lukiiko)',
      culture: 'Baganda',
      category: 'Governance',
      region: 'Central Uganda',
      timePeriod: '1400s-2020s',
      description: 'Traditional governance system with clan representation and democratic decision-making.',
      contentType: 'Governance System',
      keywords: ['parliament', 'governance', 'democracy', 'clans', 'politics'],
      evolutionLevel: 'High',
      modernAdaptation: 'Operates alongside modern government structures',
      relevanceScore: 92
    },
    {
      id: 7,
      title: 'Bakiga Basket Weaving',
      culture: 'Bakiga',
      category: 'Crafts',
      region: 'Kigezi Region',
      timePeriod: '1800s-2020s',
      description: 'Intricate basket weaving using local materials for storage and artistic expression.',
      contentType: 'Craft Tradition',
      keywords: ['baskets', 'weaving', 'crafts', 'art', 'traditional'],
      evolutionLevel: 'Medium',
      modernAdaptation: 'Commercialized for tourism while maintaining traditional techniques',
      relevanceScore: 78
    },
    {
      id: 8,
      title: 'Source of the Nile Rituals',
      culture: 'Basoga',
      category: 'Spiritual',
      region: 'Eastern Uganda',
      timePeriod: '1200s-2020s',
      description: 'Sacred ceremonies performed at the source of River Nile for blessings and purification.',
      contentType: 'Spiritual Practice',
      keywords: ['nile', 'river', 'sacred', 'ritual', 'blessing'],
      evolutionLevel: 'Medium',
      modernAdaptation: 'Continues with tourism integration and cultural education',
      relevanceScore: 87
    }
  ],
  
  sites: [
    {
      id: 9,
      title: 'Kasubi Tombs',
      culture: 'Baganda',
      category: 'Heritage',
      region: 'Central Uganda',
      timePeriod: '1400s-2020s',
      description: 'Royal burial site of Buganda kings, UNESCO World Heritage Site.',
      contentType: 'Heritage Site',
      keywords: ['tombs', 'royal', 'kings', 'heritage', 'unesco'],
      evolutionLevel: 'High',
      modernAdaptation: 'Restored after fire, modern conservation techniques applied',
      relevanceScore: 98
    },
    {
      id: 10,
      title: 'Echuya Forest Cultural Sites',
      culture: 'Bakiga',
      category: 'Sacred Places',
      region: 'Kigezi Region',
      timePeriod: '1000s-2020s',
      description: 'Sacred forest areas used for traditional ceremonies and spiritual practices.',
      contentType: 'Sacred Site',
      keywords: ['forest', 'sacred', 'ceremonies', 'spiritual', 'nature'],
      evolutionLevel: 'Low',
      modernAdaptation: 'Protected as cultural and environmental conservation area',
      relevanceScore: 75
    }
  ]
};

// Filter options
const filterOptions = {
  cultures: ['Bakiga', 'Baganda', 'Basoga', 'Acholi', 'Lango'],
  timePeriods: ['Pre-1900', '1900s-1950s', '1950s-1980s', '1980s-2000s', '2000s-2020s'],
  categories: ['Rituals', 'Livelihood', 'Medicine', 'Arts', 'Literature', 'Governance', 'Crafts', 'Spiritual', 'Heritage', 'Sacred Places'],
  regions: ['Central Uganda', 'Kigezi Region', 'Northern Uganda', 'Eastern Uganda'],
  contentTypes: ['Cultural Practice', 'Agricultural Practice', 'Medical Practice', 'Performance Art', 'Oral Tradition', 'Governance System', 'Craft Tradition', 'Spiritual Practice', 'Heritage Site', 'Sacred Site']
};

// Map categories to icons
const getCategoryIcon = (category) => {
  const icons = {
    'Rituals': '🎭',
    'Livelihood': '🌾',
    'Medicine': '🌿',
    'Arts': '🎵',
    'Literature': '📖',
    'Governance': '🏛️',
    'Crafts': '🧺',
    'Spiritual': '✨',
    'Heritage': '🏛️',
    'Sacred Places': '🌳'
  };
  return icons[category] || '📋';
};

// Get evolution color based on level
const getEvolutionColor = (level) => {
  switch (level) {
    case 'High': return 'text-green-400';
    case 'Medium': return 'text-yellow-400';
    case 'Low': return 'text-red-400';
    default: return 'text-gray-400';
  }
};

// --- Components for Reuse ---

const FilterSection = ({ title, filterType, options, icon: Icon, activeFilters, toggleFilter }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="mb-4"
  >
    <div className="flex items-center space-x-2 mb-2">
      <Icon className="w-4 h-4 text-blue-400" />
      <h4 className="font-semibold text-white">{title}</h4>
    </div>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => toggleFilter(filterType, option)}
          className={`px-3 py-1 rounded-full text-sm transition-all ${
            activeFilters[filterType].includes(option)
              ? 'bg-blue-500 text-white'
              : 'bg-white/10 text-white/70 hover:bg-white/20'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  </motion.div>
);

const ResultCard = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer group"
  >
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center space-x-2">
        <span className="text-2xl">{getCategoryIcon(item.category)}</span>
        <div>
          <h3 className="text-lg font-bold text-purple-300 group-hover:text-purple-200 transition-colors">
            {item.title}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-white/60">
            <span>{item.culture}</span>
            <span>•</span>
            <span>{item.category}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <div className={`text-sm font-medium ${getEvolutionColor(item.evolutionLevel)}`}>
          {item.evolutionLevel}
        </div>
        <Star className="w-4 h-4 text-yellow-400" />
      </div>
    </div>
    
    <p className="text-white/80 text-sm mb-4 line-clamp-2">
      {item.description}
    </p>
    
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4 text-xs text-white/50">
        <div className="flex items-center space-x-1">
          <MapPin className="w-3 h-3" />
          <span>{item.region}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>{item.timePeriod}</span>
        </div>
      </div>
      <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
        Explore →
      </button>
    </div>
    
    <div className="mt-3 pt-3 border-t border-white/10">
      <p className="text-xs text-white/60">
        <strong>Modern Adaptation:</strong> {item.modernAdaptation}
      </p>
    </div>
  </motion.div>
);

const ResultList = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3 }}
    className="bg-black/20 rounded-xl p-4 border border-white/10 hover:border-blue-500/40 transition-all flex items-center justify-between cursor-pointer"
  >
    <div className="flex items-center space-x-4">
      <span className="text-2xl">{getCategoryIcon(item.category)}</span>
      <div>
        <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-white/60 line-clamp-1">{item.description}</p>
        <div className="flex items-center space-x-2 text-xs text-white/50 mt-1">
          <span>{item.culture}</span>
          <span>•</span>
          <span>{item.region}</span>
          <span>•</span>
          <span>{item.timePeriod}</span>
        </div>
      </div>
    </div>
    <div className="flex items-center space-x-4">
      <div className={`text-sm font-medium ${getEvolutionColor(item.evolutionLevel)}`}>
        {item.evolutionLevel}
      </div>
      <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
        Details →
      </button>
    </div>
  </motion.div>
);


const AdvancedSearchView = ({ selectedCulture }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    cultures: [],
    timePeriods: [],
    categories: [],
    regions: [],
    contentTypes: []
  });
  const [showFilters, setShowFilters] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Combined search data
  const allCulturalData = useMemo(() => {
    return [...culturalDatabase.practices, ...culturalDatabase.sites];
  }, []);

  // Filter and sort the results based on current state
  const searchResults = useMemo(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      let filtered = allCulturalData;

      // Text search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(item =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.keywords.some(keyword => keyword.toLowerCase().includes(query)) ||
          item.culture.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
        );
      }

      // Apply filters
      if (activeFilters.cultures.length > 0) {
        filtered = filtered.filter(item => activeFilters.cultures.includes(item.culture));
      }

      if (activeFilters.categories.length > 0) {
        filtered = filtered.filter(item => activeFilters.categories.includes(item.category));
      }

      if (activeFilters.regions.length > 0) {
        filtered = filtered.filter(item => activeFilters.regions.includes(item.region));
      }

      if (activeFilters.contentTypes.length > 0) {
        filtered = filtered.filter(item => activeFilters.contentTypes.includes(item.contentType));
      }

      // Sort results
      const sorted = [...filtered]; // Create a copy to avoid mutating state directly
      switch (sortBy) {
        case 'relevance':
          sorted.sort((a, b) => b.relevanceScore - a.relevanceScore);
          break;
        case 'alphabetical':
          sorted.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case 'culture':
          sorted.sort((a, b) => a.culture.localeCompare(b.culture));
          break;
        case 'category':
          sorted.sort((a, b) => a.category.localeCompare(b.category));
          break;
      }
      setIsSearching(false);
      return sorted;
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, activeFilters, sortBy, allCulturalData]);

  // Use a separate state for the final results to show a loading spinner
  const [finalResults, setFinalResults] = useState([]);
  useEffect(() => {
      const timeoutId = searchResults;
      return () => {
          if (typeof timeoutId === 'function') {
              timeoutId();
          }
      };
  }, [searchResults]);

  useEffect(() => {
    // This is a bit of a hacky way to use the useMemo result with a loading state,
    // but it allows for a cleaner UI.
    const runSearch = () => {
        let filtered = allCulturalData;
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.keywords.some(keyword => keyword.toLowerCase().includes(query)) ||
            item.culture.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
          );
        }

        if (activeFilters.cultures.length > 0) {
          filtered = filtered.filter(item => activeFilters.cultures.includes(item.culture));
        }
        if (activeFilters.categories.length > 0) {
          filtered = filtered.filter(item => activeFilters.categories.includes(item.category));
        }
        if (activeFilters.regions.length > 0) {
          filtered = filtered.filter(item => activeFilters.regions.includes(item.region));
        }
        if (activeFilters.contentTypes.length > 0) {
          filtered = filtered.filter(item => activeFilters.contentTypes.includes(item.contentType));
        }
        
        const sorted = [...filtered];
        switch (sortBy) {
          case 'relevance':
            sorted.sort((a, b) => b.relevanceScore - a.relevanceScore);
            break;
          case 'alphabetical':
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            break;
          case 'culture':
            sorted.sort((a, b) => a.culture.localeCompare(b.culture));
            break;
          case 'category':
            sorted.sort((a, b) => a.category.localeCompare(b.category));
            break;
        }
        return sorted;
    };
    
    // Simulate a search delay for a better user experience with the loading state
    setIsSearching(true);
    const timeoutId = setTimeout(() => {
        setFinalResults(runSearch());
        setIsSearching(false);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, activeFilters, sortBy, allCulturalData]);


  const toggleFilter = (filterType, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter(item => item !== value)
        : [...prev[filterType], value]
    }));
  };

  const clearAllFilters = () => {
    setActiveFilters({
      cultures: [],
      timePeriods: [],
      categories: [],
      regions: [],
      contentTypes: []
    });
    setSearchQuery('');
  };

  const getActiveFilterCount = () => {
    return Object.values(activeFilters).reduce((count, arr) => count + arr.length, 0);
  };

  return (
    <div className="font-sans text-white p-6 md:p-10 min-h-screen bg-black overflow-hidden">
      {/* Header */}
      <div className="text-center mb-10">
        <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
          Cultural Knowledge Search
        </h3>
        <p className="text-white/70">
          Discover cultural practices, traditions, and heritage sites across Uganda's diverse communities.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cultural practices, traditions, sites, or heritage..."
            className="w-full pl-12 pr-12 py-4 bg-black/30 border border-white/20 rounded-xl text-white placeholder-white/50 focus:border-blue-400 focus:outline-none text-lg transition-colors"
          />
          <AnimatePresence>
            {searchQuery && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Search Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-white">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-black/30 border border-white/20 rounded-lg hover:bg-black/40 transition-all"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {getActiveFilterCount() > 0 && (
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>

          {getActiveFilterCount() > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Clear All Filters
            </button>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-black/30 border border-white/20 rounded-lg px-4 py-2 text-white focus:border-blue-400 focus:outline-none"
          >
            <option value="relevance">Sort by Relevance</option>
            <option value="alphabetical">Sort Alphabetically</option>
            <option value="culture">Sort by Culture</option>
            <option value="category">Sort by Category</option>
          </select>

          <div className="flex bg-black/30 border border-white/20 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded text-sm transition-all ${
                viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-white/70 hover:bg-white/10'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded text-sm transition-all ${
                viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-white/70 hover:bg-white/10'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="bg-black/20 border border-white/10 rounded-xl p-6 mb-6 overflow-hidden"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FilterSection
                title="Cultures"
                filterType="cultures"
                options={filterOptions.cultures}
                icon={Users}
                activeFilters={activeFilters}
                toggleFilter={toggleFilter}
              />
              <FilterSection
                title="Categories"
                filterType="categories"
                options={filterOptions.categories}
                icon={Book}
                activeFilters={activeFilters}
                toggleFilter={toggleFilter}
              />
              <FilterSection
                title="Regions"
                filterType="regions"
                options={filterOptions.regions}
                icon={MapPin}
                activeFilters={activeFilters}
                toggleFilter={toggleFilter}
              />
              <FilterSection
                title="Time Periods"
                filterType="timePeriods"
                options={filterOptions.timePeriods}
                icon={Calendar}
                activeFilters={activeFilters}
                toggleFilter={toggleFilter}
              />
              <FilterSection
                title="Content Types"
                filterType="contentTypes"
                options={filterOptions.contentTypes}
                icon={Filter}
                activeFilters={activeFilters}
                toggleFilter={toggleFilter}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-white">
            <AnimatePresence mode="wait">
              {isSearching ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2"
                >
                  <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                  <span>Searching...</span>
                </motion.div>
              ) : (
                <motion.span
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Found {finalResults.length} results
                </motion.span>
              )}
            </AnimatePresence>
          </h4>
        </div>

        <AnimatePresence mode="wait">
          {finalResults.length > 0 ? (
            <motion.div
              key="results-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}
            >
              {finalResults.map((item) => (
                viewMode === 'grid' ? <ResultCard key={item.id} item={item} /> : <ResultList key={item.id} item={item} />
              ))}
            </motion.div>
          ) : !isSearching ? (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-12 text-white/50"
            >
              <Search className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No results found</h3>
              <p>Try adjusting your search terms or filters</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Quick Search Suggestions */}
      {!searchQuery && getActiveFilterCount() === 0 && (
        <div className="mt-8 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-xl p-6 border border-indigo-500/20">
          <h4 className="text-lg font-semibold mb-4 text-white">Popular Searches</h4>
          <div className="flex flex-wrap gap-2">
            {['marriage ceremonies', 'traditional healing', 'royal sites', 'dance traditions', 'agricultural practices', 'oral stories'].map((suggestion) => (
              <motion.button
                key={suggestion}
                onClick={() => setSearchQuery(suggestion)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm text-white/80 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Zap className="w-3 h-3 inline mr-1" />
                {suggestion}
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedSearchView;
