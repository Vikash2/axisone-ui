import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Search,
  Clock,
  Users,
  Activity,
  ChevronRight,
  ChevronLeft,
  Shield,
  BarChart3,
  CheckCircle,
  ChevronDown,
  Filter,
  Grid,
  List,
  Award,
  Star,
  Building2,
  TrendingUp,
  Zap
} from 'lucide-react';

function NearbyLabs() {
  const [labSearchTerm, setLabSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [labSortBy, setLabSortBy] = useState('distance');
  const [labViewMode, setLabViewMode] = useState('grid');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [distanceUnit, setDistanceUnit] = useState('Miles');
  const [selectedLab, setSelectedLab] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [labsPerPage] = useState(8); // 8 labs per page (2 rows of 4 in grid view)

  // Mock data for laboratories - Updated to match axisone-main structure
  const nearbyLabs = [
    {
      name: 'Mayo Clinic Pathology',
      location: 'Rochester, MN',
      rating: 4.9,
      specialties: ['Genomics', 'Pathology', 'Molecular Diagnostics'],
      distance: '2.3 km',
      responseTime: '< 2 hours',
      activeProjects: 156,
      verified: true,
      image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Stanford Genomics Institute',
      location: 'Stanford, CA',
      rating: 4.8,
      specialties: ['Genomics', 'Bioinformatics', 'Precision Medicine'],
      distance: '3,200 km',
      responseTime: '< 1 hour',
      activeProjects: 89,
      verified: true,
      image: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'MIT Proteomics Core',
      location: 'Cambridge, MA',
      rating: 4.9,
      specialties: ['Mass Spectrometry', 'Proteomics', 'Structural Biology'],
      distance: '4,850 km',
      responseTime: '< 3 hours',
      activeProjects: 42,
      verified: true,
      image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Harvard Imaging Core',
      location: 'Boston, MA',
      rating: 4.8,
      specialties: ['Microscopy', 'Imaging', 'Cell Biology'],
      distance: '4,860 km',
      responseTime: '< 4 hours',
      activeProjects: 28,
      verified: true,
      image: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Johns Hopkins Genomics Lab',
      location: 'Baltimore, MD',
      rating: 4.7,
      specialties: ['Genomics', 'Next-Gen Sequencing'],
      distance: '5,200 km',
      responseTime: '< 6 hours',
      activeProjects: 45,
      verified: true,
      image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'UCSF Precision Medicine Lab',
      location: 'San Francisco, CA',
      rating: 4.6,
      specialties: ['Precision Medicine', 'Biomarkers'],
      distance: '3,400 km',
      responseTime: '< 5 hours',
      activeProjects: 32,
      verified: false,
      image: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Cleveland Clinic Research Lab',
      location: 'Cleveland, OH',
      rating: 4.9,
      specialties: ['Cardiology', 'Bioengineering'],
      distance: '4,100 km',
      responseTime: '< 3 hours',
      activeProjects: 67,
      verified: true,
      image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'UCLA Molecular Biology Lab',
      location: 'Los Angeles, CA',
      rating: 4.5,
      specialties: ['Molecular Biology', 'Cell Culture'],
      distance: '3,800 km',
      responseTime: '< 4 hours',
      activeProjects: 53,
      verified: false,
      image: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'NIH Clinical Center',
      location: 'Bethesda, MD',
      rating: 4.8,
      specialties: ['Clinical Research', 'Drug Testing'],
      distance: '5,150 km',
      responseTime: '< 2 hours',
      activeProjects: 89,
      verified: true,
      image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Broad Institute',
      location: 'Cambridge, MA',
      rating: 4.9,
      specialties: ['Genomics', 'Bioinformatics', 'Drug Discovery'],
      distance: '4,900 km',
      responseTime: '< 1 hour',
      activeProjects: 124,
      verified: true,
      image: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Cold Spring Harbor Lab',
      location: 'Cold Spring Harbor, NY',
      rating: 4.7,
      specialties: ['Cancer Research', 'Molecular Genetics'],
      distance: '4,700 km',
      responseTime: '< 5 hours',
      activeProjects: 38,
      verified: true,
      image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  // Filter labs based on search and filters
  let filteredLabs = nearbyLabs.filter(lab => {
    const matchesSearch = lab.name.toLowerCase().includes(labSearchTerm.toLowerCase()) ||
                         lab.location.toLowerCase().includes(labSearchTerm.toLowerCase()) ||
                         lab.specialties.some(s => s.toLowerCase().includes(labSearchTerm.toLowerCase()));
    
    const matchesLocation = locationFilter === 'all' || 
                           (locationFilter === 'local' && parseFloat(lab.distance) <= 50) ||
                           (locationFilter === 'regional' && parseFloat(lab.distance) <= 500) ||
                           (locationFilter === 'national' && parseFloat(lab.distance) <= 5000) ||
                           (locationFilter === 'international' && parseFloat(lab.distance) > 5000);
    
    const matchesSpecialty = specialtyFilter === 'all' || 
                            lab.specialties.some(s => s.toLowerCase().includes(specialtyFilter.toLowerCase()));
    
    const matchesRating = ratingFilter === 0 || lab.rating >= ratingFilter;
    
    const matchesVerified = !verifiedOnly || lab.verified;
    
    return matchesSearch && matchesLocation && matchesSpecialty && matchesRating && matchesVerified;
  });

  // Sort labs
  filteredLabs.sort((a, b) => {
    switch (labSortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'response-time':
        return a.responseTime.localeCompare(b.responseTime);
      case 'active-projects':
        return b.activeProjects - a.activeProjects;
      case 'recent':
        return 0; // Keep original order for recent
      case 'distance':
      default:
        return parseFloat(a.distance) - parseFloat(b.distance);
    }
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredLabs.length / labsPerPage);
  const startIndex = (currentPage - 1) * labsPerPage;
  const endIndex = startIndex + labsPerPage;
  const currentLabs = filteredLabs.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [labSearchTerm, locationFilter, specialtyFilter, ratingFilter, verifiedOnly, labSortBy]);

  // Convert distance display based on unit selection
  const convertDistance = (distance) => {
    if (distanceUnit === 'KM') {
      // Convert miles to km (rough conversion for display)
      if (distance.includes('miles')) {
        const miles = parseFloat(distance);
        const km = (miles * 1.609344).toFixed(1);
        return `${km} km`;
      }
      // If already in km, return as is
      if (distance.includes('km')) {
        return distance;
      }
    } else {
      // Convert km to miles if needed
      if (distance.includes('km') && !distance.includes('miles')) {
        const km = parseFloat(distance);
        const miles = (km / 1.609344).toFixed(1);
        return `${miles} miles`;
      }
      // If already in miles, return as is
      if (distance.includes('miles')) {
        return distance;
      }
    }
    return distance; // fallback
  };

  // Calculate stats
  const totalLabs = nearbyLabs.length;
  const averageResponseTime = '< 3 hours';
  const activeProjects = nearbyLabs.reduce((sum, l) => sum + l.activeProjects, 0);
  const verifiedLabs = nearbyLabs.filter(lab => lab.verified).length;

  // LabStats Component
  const LabStats = ({ totalLabs, averageResponseTime, activeProjects, verifiedLabs }) => {
    const stats = [
      {
        title: 'Total Labs',
        value: totalLabs,
        icon: MapPin,
        color: 'blue',
        trend: { value: '+12%', isPositive: true },
        subtitle: 'Global network'
      },
      {
        title: 'Avg Response Time',
        value: averageResponseTime,
        icon: Clock,
        color: 'purple',
        trend: { value: '-15%', isPositive: true },
        subtitle: 'Faster responses'
      },
      {
        title: 'Active Projects',
        value: activeProjects,
        icon: TrendingUp,
        color: 'green',
        trend: { value: '+22%', isPositive: true },
        subtitle: 'Currently running'
      },
      {
        title: 'Verified Labs',
        value: verifiedLabs,
        icon: Shield,
        color: 'orange',
        trend: { value: '+8%', isPositive: true },
        subtitle: 'Certified partners'
      }
    ];

    const getColorClasses = (color) => {
      const colors = {
        blue: {
          text: 'text-blue-600 dark:text-blue-400',
          bg: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30'
        },
        green: {
          text: 'text-green-600 dark:text-green-400',
          bg: 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30'
        },
        purple: {
          text: 'text-purple-600 dark:text-purple-400',
          bg: 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30'
        },
        orange: {
          text: 'text-orange-600 dark:text-orange-400',
          bg: 'bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30'
        }
      };
      return colors[color];
    };

    return (
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Laboratory Network</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Key metrics for our global laboratory network</p>
        </div>
        
        <div className="grid grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = getColorClasses(stat.color);
            
            return (
              <div
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3),0_4px_16px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-500 hover:-translate-y-2 group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${colorClasses.bg} group-hover:scale-110 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] backdrop-blur-sm`}>
                    <Icon className={`w-6 h-6 ${colorClasses.text}`} />
                  </div>
                  {stat.trend && (
                    <div className={`text-sm font-bold px-3 py-1 rounded-full ${
                      stat.trend.isPositive 
                        ? 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 border border-green-200/50 dark:border-green-800/50' 
                        : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30 border border-red-200/50 dark:border-red-800/50'
                    }`}>
                      {stat.trend.value}
                    </div>
                  )}
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">{stat.value}</div>
                <h3 className="text-[15px] font-semibold text-gray-600 dark:text-gray-300 leading-tight mb-1">{stat.title}</h3>
                {stat.subtitle && (
                  <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">{stat.subtitle}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
          Nearby Laboratories
        </h1>
        <p className="text-xl text-gray-500 dark:text-gray-400 font-medium">
          Discover and connect with world-class research facilities in our global network
        </p>
      </div>

      {/* Lab Stats */}
      <LabStats
        totalLabs={totalLabs}
        averageResponseTime={averageResponseTime}
        activeProjects={activeProjects}
        verifiedLabs={verifiedLabs}
      />

      {/* Filters */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-8">
        <div className="flex flex-wrap items-center gap-4">
          {/* Search Bar */}
          <div className="relative flex-1 min-w-[280px] max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Search laboratories by name, location, or specialty..."
              value={labSearchTerm}
              onChange={(e) => setLabSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors w-full"
            />
          </div>

          {/* Location Filters */}
          {[
            { value: 'all', label: 'All Locations', count: 127 },
            { value: 'local', label: 'Within 50km', count: 12 },
            { value: 'regional', label: 'Within 500km', count: 45 },
            { value: 'national', label: 'National', count: 89 },
            { value: 'international', label: 'International', count: 38 }
          ].map((option) => {
            const isActive = locationFilter === option.value;
            
            return (
              <button
                key={option.value}
                onClick={() => setLocationFilter(option.value)}
                className={`flex items-center px-3 py-2 ${
                  isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'
                } rounded-lg text-xs font-medium transition-colors whitespace-nowrap`}
              >
                <MapPin className="w-3 h-3 mr-1" />
                <span>{option.label}</span>
                <span className={`ml-1 ${
                  isActive 
                    ? 'bg-white/20' 
                    : 'bg-slate-200 dark:bg-slate-600'
                } px-1.5 py-0.5 text-xs rounded-full`}>{option.count}</span>
              </button>
            );
          })}

          {/* Specialty Filters in container */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
            {[
              { value: 'all', label: 'All Specialties', count: 127, icon: Filter },
              { value: 'genomics', label: 'Genomics', count: 34, icon: Zap },
              { value: 'proteomics', label: 'Proteomics', count: 28, icon: Award },
              { value: 'cell-culture', label: 'Cell Culture', count: 22, icon: Users }
            ].map((option) => {
              const Icon = option.icon;
              const isActive = specialtyFilter === option.value;
              
              return (
                <button
                  key={option.value}
                  onClick={() => setSpecialtyFilter(option.value)}
                  className={`flex items-center px-3 py-2 ${
                    isActive 
                      ? 'bg-green-600 text-white' 
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-600'
                  } rounded-lg text-xs font-medium transition-colors whitespace-nowrap`}
                >
                  <Icon className="w-3 h-3 mr-1" />
                  <span>{option.label}</span>
                  <span className={`ml-1 ${
                    isActive 
                      ? 'bg-white/20' 
                      : 'bg-slate-200 dark:bg-slate-600'
                  } px-1.5 py-0.5 text-xs rounded-full`}>{option.count}</span>
                </button>
              );
            })}
          </div>

          {/* Controls that will wrap to new line if needed */}
          <button
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`flex items-center space-x-2 px-3 py-2.5 rounded-lg transition-colors text-xs font-medium border ${
              verifiedOnly
                ? 'bg-purple-600 text-white border-purple-600'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 border-slate-300 dark:border-slate-600'
            }`}
          >
            <Award className="w-3 h-3" />
            <span>Verified Only</span>
          </button>

          {/* KM/Miles Toggle */}
          <div className="flex rounded-lg overflow-hidden border border-slate-300 dark:border-slate-600">
            <button 
              className={`px-3 py-2.5 text-xs font-medium transition-colors ${
                distanceUnit === 'Miles' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
              onClick={() => setDistanceUnit('Miles')}
            >
              Miles
            </button>
            <button 
              className={`px-3 py-2.5 text-xs font-medium transition-colors ${
                distanceUnit === 'KM' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
              onClick={() => setDistanceUnit('KM')}
            >
              KM
            </button>
          </div>

          {/* Sort Dropdown */}
          <select
            value={labSortBy}
            onChange={(e) => setLabSortBy(e.target.value)}
            className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs text-slate-700 dark:text-white transition-colors"
          >
            <option value="distance">Sort by Distance</option>
            <option value="rating">Sort by Rating</option>
            <option value="response-time">Sort by Response Time</option>
            <option value="active-projects">Sort by Active Projects</option>
            <option value="recent">Sort by Recently Added</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex space-x-1">
            <button
              onClick={() => setLabViewMode('grid')}
              className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                labViewMode === 'grid' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'
              } transition-colors`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLabViewMode('list')}
              className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                labViewMode === 'list' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'
              } transition-colors`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Labs Display */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">{filteredLabs.length} Laboratories</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredLabs.length)} of {filteredLabs.length} laboratories
            {totalPages > 1 && ` • Page ${currentPage} of ${totalPages}`}
          </p>
        </div>
        
        {filteredLabs.length === 0 ? (
          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-12 text-center">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Laboratories Found</h3>
            <p className="text-gray-600 dark:text-gray-400">No laboratories match your current filters. Try adjusting your search criteria.</p>
          </div>
        ) : (
          <>
            {labViewMode === 'grid' ? (
              <div className="grid grid-cols-4 gap-6">
                {currentLabs.map((lab, index) => {
                  // Define different color gradients for variety
                  const colorVariants = [
                    'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30',
                    'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30',
                    'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30',
                    'bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30'
                  ];
                  const colorClass = colorVariants[index % colorVariants.length];
                  
                  return (
                    <div key={index} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                      {/* Colored Strip at Top */}
                      <div className={`h-3 w-full ${
                        lab.verified 
                          ? 'bg-gradient-to-r from-green-400 to-blue-500' 
                          : index % 4 === 0
                            ? 'bg-gradient-to-r from-blue-400 to-indigo-500'
                            : index % 4 === 1
                              ? 'bg-gradient-to-r from-purple-400 to-pink-500'
                              : index % 4 === 2
                                ? 'bg-gradient-to-r from-orange-400 to-red-500'
                                : 'bg-gradient-to-r from-teal-400 to-cyan-500'
                      }`}></div>
                      
                      {/* Lab Image - Color Strip */}
                      <div className={`h-20 ${colorClass} relative overflow-hidden`}>
                        {lab.image ? (
                          <img src={lab.image} alt={lab.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-8 h-8 bg-white/80 rounded-lg flex items-center justify-center">
                              <Award className="w-6 h-6 text-blue-600" />
                            </div>
                          </div>
                        )}
                        {lab.verified && (
                          <div className="absolute top-2 right-2 bg-green-500 text-white w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center border-2 border-white">
                            <Award className="w-2.5 h-2.5" />
                          </div>
                        )}
                      </div>

                    <div className="p-6">
                      <div className="mb-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-1">
                          {lab.name}
                        </h3>
                        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mt-1">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span className="truncate text-xs">{lab.location} • {convertDistance(lab.distance)}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {lab.specialties.slice(0, 2).map((specialty, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-md text-xs font-medium"
                          >
                            {specialty}
                          </span>
                        ))}
                        {lab.specialties.length > 2 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md text-xs font-medium">
                            +{lab.specialties.length - 2}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{lab.responseTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{lab.activeProjects} active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            ) : labViewMode === 'list' ? (
              <div className="space-y-4">
                {currentLabs.map((lab, index) => (
                  <div 
                    key={index}
                    className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer overflow-hidden flex"
                  >
                    {/* Colored Strip at Left */}
                    <div className={`w-1.5 ${
                      lab.verified 
                        ? 'bg-gradient-to-b from-green-400 to-blue-500' 
                        : index % 4 === 0
                          ? 'bg-gradient-to-b from-blue-400 to-indigo-500'
                          : index % 4 === 1
                            ? 'bg-gradient-to-b from-purple-400 to-pink-500'
                            : index % 4 === 2
                              ? 'bg-gradient-to-b from-orange-400 to-red-500'
                              : 'bg-gradient-to-b from-teal-400 to-cyan-500'
                    }`}></div>
                    
                    <div className="p-6 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          {/* Lab Image/Avatar */}
                          <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-slate-100 dark:border-slate-600 flex-shrink-0">
                            {lab.image ? (
                              <img 
                                src={lab.image} 
                                alt={lab.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  const fallback = e.target.parentNode.querySelector('.fallback');
                                  if (fallback) fallback.style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <div className={`fallback w-full h-full bg-gradient-to-br ${
                              index % 4 === 0 ? 'from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30' :
                              index % 4 === 1 ? 'from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30' :
                              index % 4 === 2 ? 'from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30' :
                              'from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30'
                            } flex items-center justify-center`} style={{ display: lab.image ? 'none' : 'flex' }}>
                              <Award className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                            </div>
                          </div>

                          {/* Lab Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                                {lab.name}
                              </h3>
                              {lab.verified && (
                                <span className="inline-flex items-center px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">
                                  <Shield className="w-3 h-3 mr-1" />
                                  Verified
                                </span>
                              )}
                            </div>
                            
                            <div className="flex items-center text-slate-500 dark:text-slate-400 text-sm mb-3">
                              <MapPin className="w-4 h-4 mr-2" />
                              <span>{lab.location} • {convertDistance(lab.distance)}</span>
                            </div>

                            {/* Specialties */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {lab.specialties.slice(0, 3).map((specialty, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg text-xs font-medium"
                                >
                                  {specialty}
                                </span>
                              ))}
                              {lab.specialties.length > 3 && (
                                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-medium">
                                  +{lab.specialties.length - 3} more
                                </span>
                              )}
                            </div>

                            {/* Lab Stats */}
                            <div className="flex items-center space-x-6 text-sm">
                              <div className="flex items-center text-slate-600 dark:text-slate-400">
                                <Clock className="w-4 h-4 mr-2" />
                                <span className="font-medium">Response: {lab.responseTime}</span>
                              </div>
                              <div className="flex items-center text-slate-600 dark:text-slate-400">
                                <Activity className="w-4 h-4 mr-2" />
                                <span className="font-medium">{lab.activeProjects} active projects</span>
                              </div>
                              <div className="flex items-center text-slate-600 dark:text-slate-400">
                                <Star className="w-4 h-4 mr-2" />
                                <span className="font-medium">{lab.rating}/5.0 rating</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="ml-4">
                          <button 
                            onClick={() => {
                              setSelectedLab(lab);
                              setShowModal(true);
                            }}
                            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                          >
                            Connect
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50/80 dark:bg-gray-900/80">
                      <tr className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <th className="px-6 py-4">Laboratory</th>
                        <th className="px-6 py-4">Location</th>
                        <th className="px-6 py-4">Distance</th>
                        <th className="px-6 py-4">Specialties</th>
                        <th className="px-6 py-4">Response Time</th>
                        <th className="px-6 py-4">Active Projects</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
                      {currentLabs.map((lab, index) => (
                        <tr key={index} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors duration-200">
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <div className={`w-3 h-3 rounded-full mr-3 ${
                                lab.verified ? 'bg-green-400' : 'bg-gray-300 dark:bg-gray-600'
                              }`}></div>
                              <div>
                                <div className="font-semibold text-gray-900 dark:text-white">{lab.name}</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                  {lab.verified ? 'Verified' : 'Unverified'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{lab.location}</td>
                          <td className="px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">{convertDistance(lab.distance)}</td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {lab.specialties.slice(0, 2).map((specialty, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded text-xs font-medium"
                                >
                                  {specialty}
                                </span>
                              ))}
                              {lab.specialties.length > 2 && (
                                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs font-medium">
                                  +{lab.specialties.length - 2}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{lab.responseTime}</td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{lab.activeProjects}</td>
                          <td className="px-6 py-4">
                            {lab.verified ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Verified
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300">
                                Pending
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200/50 dark:border-gray-700/50"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex space-x-1">
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 7) {
                    pageNum = i + 1;
                  } else if (currentPage <= 4) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 3) {
                    pageNum = totalPages - 6 + i;
                  } else {
                    pageNum = currentPage - 3 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-md border ${
                        currentPage === pageNum
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-500 shadow-blue-500/25'
                          : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 border-gray-200/50 dark:border-gray-700/50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200/50 dark:border-gray-700/50"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default NearbyLabs;
