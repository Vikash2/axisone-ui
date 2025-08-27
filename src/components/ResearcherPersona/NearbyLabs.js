import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Search,
  Clock,
  Users,
  Activity,
  ChevronRight,
  Shield,
  BarChart3,
  CheckCircle,
  ChevronDown,
  Filter,
  Grid,
  List,
  Award,
  Star
} from 'lucide-react';

function NearbyLabs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [distanceFilter, setDistanceFilter] = useState('Within 200 miles');
  const [distanceUnit, setDistanceUnit] = useState('Miles');
  const [sortBy, setSortBy] = useState('Most Recent');
  const [viewMode, setViewMode] = useState('card');
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(2);
  const [selectedLab, setSelectedLab] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Mock data for laboratories - MOVED BEFORE CALCULATIONS
  const laboratories = [
    {
      id: 1,
      name: 'azbaz',
      vetted: true,
      established: 2023,
      staff: 51,
      type: 'Other',
      complianceScore: '90%',
      distance: '0.0 miles',
      institution: 'SILICON INSTITUTE OF TECHNOLOGY',
      primaryServices: ['Genomics', 'Bioinformatics'],
      accreditations: ['FDA', 'CAP'],
      responseTime: '< 2 hours',
      activeProjects: 156,
      rating: 4.8,
      location: 'San Francisco, CA'
    },
    {
      id: 2,
      name: 'Mayo Clinic Laboratories',
      vetted: false,
      established: 1986,
      staff: 11,
      type: 'Research',
      complianceScore: '75%',
      distance: '45.74 miles',
      institution: 'SILICON INSTITUTE OF TECHNOLOGY',
      primaryServices: ['Proteomics and Metabolomics'],
      accreditations: ['FDA', 'CAP', 'ISO 15189'],
      responseTime: '< 1 hour',
      activeProjects: 89,
      rating: 4.5,
      location: 'Rochester, MN'
    },
    {
      id: 3,
      name: 'Stanford Genomics Institute',
      vetted: true,
      established: 1995,
      staff: 89,
      type: 'Academic',
      complianceScore: '95%',
      distance: '3,200 km',
      institution: 'STANFORD UNIVERSITY',
      primaryServices: ['Genomics', 'Bioinformatics'],
      accreditations: ['CAP', 'CLIA'],
      responseTime: '< 3 hours',
      activeProjects: 42,
      rating: 4.9,
      location: 'Palo Alto, CA'
    },
    {
      id: 4,
      name: 'MIT Proteomics Core',
      vetted: true,
      established: 2001,
      staff: 42,
      type: 'Academic',
      complianceScore: '88%',
      distance: '4,850 km',
      institution: 'MASSACHUSETTS INSTITUTE OF TECHNOLOGY',
      primaryServices: ['Mass Spectrometry', 'Proteomics'],
      accreditations: ['CAP', 'ISO 15189'],
      responseTime: '< 4 hours',
      activeProjects: 28,
      rating: 4.7,
      location: 'Cambridge, MA'
    }
  ];

  // Mock data for labs overview
  const labsOverview = {
    totalLabs: 4,
    vettedLabs: 3,
    nonVettedLabs: 1,
    activeProjects: 315
  };

  // Calculate filter counts - MOVED AFTER laboratories DEFINITION
  const vettedLabs = laboratories.filter(lab => lab.vetted);
  const academicLabs = laboratories.filter(lab => lab.type === 'Academic');
  const researchLabs = laboratories.filter(lab => lab.type === 'Research');
  const highComplianceLabs = laboratories.filter(lab => parseInt(lab.complianceScore) >= 90);

  // Filter labs based on active filter
  const getFilteredLabs = () => {
    switch(activeFilter) {
      case 'vetted':
        return vettedLabs;
      case 'academic':
        return academicLabs;
      case 'research':
        return researchLabs;
      case 'high-compliance':
        return highComplianceLabs;
      default:
        return laboratories;
    }
  };

  const filteredLabs = getFilteredLabs();

  // Reset current page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter]);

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
  
  // Get labs for current page
  const indexOfLastLab = currentPage * resultsPerPage;
  const indexOfFirstLab = indexOfLastLab - resultsPerPage;
  const currentLabs = filteredLabs.slice(indexOfFirstLab, indexOfLastLab);
  
  // Pagination logic
  const totalPages = Math.ceil(filteredLabs.length / resultsPerPage);
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-sans tracking-tight">Nearby Laboratories</h1>
        <p className="text-gray-600 dark:text-gray-300 font-medium mt-2">
          Discover and connect with world-class research facilities in our global network
        </p>
      </div>

      {/* Labs Overview Section */}
      <div className="mb-10">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Laboratory Network</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Key metrics for our global laboratory network</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {/* Total Labs */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3),0_4px_16px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 group-hover:scale-110 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] backdrop-blur-sm">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-sm font-bold px-3 py-1 rounded-full text-green-700 bg-green-50 border border-green-200/50">
                +12%
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">{labsOverview.totalLabs}</div>
            <h3 className="text-[15px] font-semibold text-gray-600 dark:text-gray-300 leading-tight mb-1">Total Labs</h3>
            <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">Global network</p>
          </div>

          {/* Response Time */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3),0_4px_16px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 group-hover:scale-110 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] backdrop-blur-sm">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-sm font-bold px-3 py-1 rounded-full text-green-700 bg-green-50 border border-green-200/50">
                -15%
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">&#60; 3 hours</div>
            <h3 className="text-[15px] font-semibold text-gray-600 dark:text-gray-300 leading-tight mb-1">Avg Response Time</h3>
            <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">Faster responses</p>
          </div>

          {/* Active Projects */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3),0_4px_16px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 group-hover:scale-110 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] backdrop-blur-sm">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-sm font-bold px-3 py-1 rounded-full text-green-700 bg-green-50 border border-green-200/50">
                +22%
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">{labsOverview.activeProjects}</div>
            <h3 className="text-[15px] font-semibold text-gray-600 dark:text-gray-300 leading-tight mb-1">Active Projects</h3>
            <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">Currently running</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-[0_4px_24px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.2)] border border-white/25 dark:border-gray-700/25 p-6 mb-8">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <Search className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </div>
          <input
            type="search"
            placeholder="Search laboratories by name, location, or specialty..."
            className="w-full py-3 pl-12 pr-4 bg-gray-50/80 dark:bg-gray-700/50 border border-gray-200/60 dark:border-gray-600/40 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 space-y-4">
        {/* Location Filters */}
        <div className="flex flex-wrap gap-2">
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white shadow-md"
          >
            <MapPin className="w-4 h-4 mr-2" />
            All Locations
            <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
              127
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Within 50km
            <span className="ml-2 bg-gray-200/70 dark:bg-gray-600/70 px-2 py-0.5 rounded-full text-xs text-gray-700 dark:text-gray-300">
              12
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Within 500km
            <span className="ml-2 bg-gray-200/70 dark:bg-gray-600/70 px-2 py-0.5 rounded-full text-xs text-gray-700 dark:text-gray-300">
              45
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <MapPin className="w-4 h-4 mr-2" />
            National
            <span className="ml-2 bg-gray-200/70 dark:bg-gray-600/70 px-2 py-0.5 rounded-full text-xs text-gray-700 dark:text-gray-300">
              89
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <MapPin className="w-4 h-4 mr-2" />
            International
            <span className="ml-2 bg-gray-200/70 dark:bg-gray-600/70 px-2 py-0.5 rounded-full text-xs text-gray-700 dark:text-gray-300">
              38
            </span>
          </button>
        </div>
        
        {/* Specialty Filters */}
        <div className="flex flex-wrap gap-2">
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-green-600 text-white shadow-md"
          >
            <Filter className="w-4 h-4 mr-2" />
            All Specialties
            <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
              127
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Activity className="w-4 h-4 mr-2" />
            Genomics
            <span className="ml-2 bg-gray-200/70 dark:bg-gray-600/70 px-2 py-0.5 rounded-full text-xs text-gray-700 dark:text-gray-300">
              34
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Activity className="w-4 h-4 mr-2" />
            Proteomics
            <span className="ml-2 bg-gray-200/70 dark:bg-gray-600/70 px-2 py-0.5 rounded-full text-xs text-gray-700 dark:text-gray-300">
              28
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Activity className="w-4 h-4 mr-2" />
            Cell Culture
            <span className="ml-2 bg-gray-200/70 dark:bg-gray-600/70 px-2 py-0.5 rounded-full text-xs text-gray-700 dark:text-gray-300">
              22
            </span>
          </button>
          
          <button 
            className="flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Verified Only
          </button>
        </div>
        
        {/* Control Bar */}
        <div className="flex justify-between items-center pt-2">
          <div className="flex items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">Sort by</span>
            <div className="relative">
              <select
                className="appearance-none bg-gray-50/80 dark:bg-gray-700/50 border border-gray-200/60 dark:border-gray-600/40 text-gray-700 dark:text-gray-300 py-2 px-4 pr-10 rounded-lg text-sm leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                value={distanceFilter}
                onChange={(e) => setDistanceFilter(e.target.value)}
              >
                <option>Distance</option>
                <option>Rating</option>
                <option>Name</option>
                <option>Response Time</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              </div>
            </div>
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1 shadow-sm">
            <button 
              className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                viewMode === 'card' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              onClick={() => setViewMode('card')}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                viewMode === 'list' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Lab Cards */}
      <div className="mb-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            4 Laboratories
            <span className="block text-sm font-normal text-gray-500 dark:text-gray-400 mt-1">
              Showing laboratories matching your criteria
            </span>
          </h2>
        </div>

        {/* Card View */}
        {viewMode === 'card' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentLabs.map((lab) => (
              <div 
                key={lab.id}
                className="bg-white/85 dark:bg-gray-800/85 backdrop-blur-lg border border-white/25 dark:border-gray-700/25 rounded-2xl overflow-hidden shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3),0_4px_16px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] hover:-translate-y-1 transition-all duration-500 group cursor-pointer"
              >
                {/* Color Strip */}
                <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                
                <div className="p-6">
                  {/* Top Section with Name and Distance */}
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 truncate max-w-[70%]">{lab.name}</h3>
                    <div className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap ml-2">
                      {convertDistance(lab.distance)}
                    </div>
                  </div>
                  
                  {/* Location and Rating */}
                  <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 text-sm mb-3">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{lab.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-semibold text-gray-900 dark:text-white">{lab.rating}</span>
                    </div>
                  </div>

                  {/* Badge */}
                  <div className="mb-4">
                    {lab.vetted ? (
                      <span className="inline-flex items-center bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-[0_4px_16px_-2px_rgba(34,197,94,0.4)]">
                        <Award className="w-3 h-3 mr-1" />
                        <span>Verified</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                        <Shield className="w-3 h-3 mr-1" />
                        <span>Unverified</span>
                      </span>
                    )}
                  </div>

                  {/* Services Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {lab.primaryServices.slice(0, 2).map((service, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-sm text-blue-700 dark:text-blue-300 rounded-xl text-xs font-bold shadow-[0_2px_8px_-2px_rgba(59,130,246,0.2)] border border-blue-200/40 dark:border-blue-800/40"
                      >
                        {service}
                      </span>
                    ))}
                    {lab.primaryServices.length > 2 && (
                      <span className="px-3 py-1 bg-gray-50/80 dark:bg-gray-700/80 backdrop-blur-sm text-gray-600 dark:text-gray-300 rounded-xl text-xs font-bold shadow-[0_2px_8px_-2px_rgba(0,0,0,0.1)] border border-gray-200/40 dark:border-gray-600/40">
                        +{lab.primaryServices.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100/80 dark:border-gray-700/80">
                    <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-600/20">
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs font-medium tracking-wide">RESPONSE</span>
                      </div>
                      <p className="font-bold text-gray-900 dark:text-white text-sm">{lab.responseTime}</p>
                    </div>
                    
                    <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-600/20">
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-1">
                        <Users className="w-4 h-4" />
                        <span className="text-xs font-medium tracking-wide">PROJECTS</span>
                      </div>
                      <p className="font-bold text-gray-900 dark:text-white text-sm">{lab.activeProjects} active</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between space-x-4 mt-6">
                    <button 
                      className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-[0_4px_16px_-4px_rgba(59,130,246,0.4)] hover:shadow-[0_8px_24px_-4px_rgba(59,130,246,0.5)] hover:scale-105"
                      onClick={() => console.log(`Contact lab: ${lab.name}`)}
                    >
                      Contact Lab
                    </button>
                    
                    <button 
                      className="flex-1 px-6 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300"
                      onClick={() => {
                        setSelectedLab(lab);
                        setShowModal(true);
                      }}
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* List View */}
        {viewMode === 'list' && (
          <div className="space-y-6">
            {currentLabs.map((lab) => (
              <div 
                key={lab.id}
                className="bg-white/85 dark:bg-gray-800/85 backdrop-blur-lg border border-white/25 dark:border-gray-700/25 rounded-2xl p-8 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3),0_4px_16px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] hover:bg-white/95 dark:hover:bg-gray-800/95 hover:-translate-y-1 transition-all duration-500 group cursor-pointer"
              >
                <div className="flex items-start space-x-6">
                  {/* Lab Image */}
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 dark:from-blue-900/30 dark:via-blue-800/30 dark:to-indigo-900/30 rounded-2xl overflow-hidden shadow-lg">
                      <div className="w-full h-full flex items-center justify-center">
                        <Award className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                            {lab.name}
                          </h3>
                          {lab.vetted && (
                            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-[0_4px_16px_-2px_rgba(34,197,94,0.4)]">
                              <Award className="w-3 h-3" />
                              <span>Verified</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 text-sm mb-3">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{lab.location} • {lab.distance}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span className="font-semibold text-gray-900 dark:text-white">{lab.rating}</span>
                          </div>
                        </div>

                        {/* Services Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {lab.primaryServices.map((service, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-sm text-blue-700 dark:text-blue-300 rounded-xl text-xs font-bold shadow-[0_2px_8px_-2px_rgba(59,130,246,0.2)] border border-blue-200/40 dark:border-blue-800/40"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex flex-col space-y-2 ml-6">
                        <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-[0_4px_16px_-4px_rgba(59,130,246,0.4)] hover:shadow-[0_8px_24px_-4px_rgba(59,130,246,0.5)] hover:scale-105">
                          Contact Lab
                        </button>
                        <button className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
                          View Profile
                        </button>
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-100/80 dark:border-gray-700/80">
                      <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-600/20">
                        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-1">
                          <Clock className="w-4 h-4" />
                          <span className="text-xs font-medium tracking-wide">RESPONSE</span>
                        </div>
                        <p className="font-bold text-gray-900 dark:text-white text-sm">{lab.responseTime}</p>
                      </div>
                      
                      <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-600/20">
                        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-1">
                          <Users className="w-4 h-4" />
                          <span className="text-xs font-medium tracking-wide">PROJECTS</span>
                        </div>
                        <p className="font-bold text-gray-900 dark:text-white text-sm">{lab.activeProjects} active</p>
                      </div>
                      
                      <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-600/20">
                        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-1">
                          <Award className="w-4 h-4" />
                          <span className="text-xs font-medium tracking-wide">TYPE</span>
                        </div>
                        <p className="font-bold text-gray-900 dark:text-white text-sm">{lab.type}</p>
                      </div>
                      
                      <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-600/20">
                        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-1">
                          <Star className="w-4 h-4" />
                          <span className="text-xs font-medium tracking-wide">RATING</span>
                        </div>
                        <p className="font-bold text-gray-900 dark:text-white text-sm">{lab.rating}/5.0</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-between items-center">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Showing {indexOfFirstLab + 1} to {Math.min(indexOfLastLab, filteredLabs.length)} of {filteredLabs.length} results
        </div>

        <div className="flex space-x-2">
          <button 
            className={`w-9 h-9 flex items-center justify-center rounded-lg shadow-sm ${currentPage === 1 ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'} transition-colors`}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          
          {pageNumbers.map(number => (
            <button
              key={number}
              onClick={() => setCurrentPage(number)}
              className={`w-9 h-9 flex items-center justify-center rounded-lg shadow-sm transition-colors ${
                currentPage === number
                  ? 'bg-blue-600 text-white font-medium'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {number}
            </button>
          ))}
          
          <button 
            className={`w-9 h-9 flex items-center justify-center rounded-lg shadow-sm ${currentPage === totalPages ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'} transition-colors`}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lab Details Modal */}
      {showModal && selectedLab && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/70 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg rounded-2xl shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] border border-white/25 dark:border-gray-700/25 p-0">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md z-10 border-b border-gray-200/50 dark:border-gray-700/50 px-6 py-4 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedLab.name}</h2>
                {selectedLab.vetted ? (
                  <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-[0_4px_16px_-2px_rgba(34,197,94,0.4)]">
                    <Award className="w-3 h-3 mr-1" />
                    <span>Verified</span>
                  </div>
                ) : (
                  <div className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-xs font-medium flex items-center">
                    <Shield className="w-3 h-3 mr-1" />
                    <span>Unverified</span>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Info Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">ESTABLISHED</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">{selectedLab.established}</div>
                </div>
                
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">STAFF</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">{selectedLab.staff}</div>
                </div>
                
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">TYPE</div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">{selectedLab.type}</div>
                </div>
                
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">DISTANCE</div>
                  <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">{convertDistance(selectedLab.distance)}</div>
                </div>
              </div>

              {/* Rating & Response Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Rating</div>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 mr-1 fill-current" />
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{selectedLab.rating}/5.0</span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500"
                      style={{ width: `${(selectedLab.rating / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Response Time</div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">{selectedLab.responseTime}</div>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>Average time to respond to new requests</span>
                  </div>
                </div>
              </div>

              {/* Institution */}
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Institution</div>
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="font-medium text-gray-900 dark:text-white">{selectedLab.institution}</div>
                </div>
              </div>

              {/* Services */}
              {selectedLab.primaryServices && selectedLab.primaryServices.length > 0 && (
                <div className="mb-6">
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Primary Services</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedLab.primaryServices.map((service, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 backdrop-blur-sm text-blue-700 dark:text-blue-300 rounded-xl text-xs font-bold shadow-[0_2px_8px_-2px_rgba(59,130,246,0.2)] border border-blue-200/40 dark:border-blue-800/40"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Accreditations */}
              {selectedLab.accreditations && selectedLab.accreditations.length > 0 && (
                <div className="mb-6">
                  <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Accreditations</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedLab.accreditations.map((accreditation, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-green-50/80 to-emerald-50/80 backdrop-blur-sm text-green-700 dark:text-green-300 rounded-xl text-xs font-bold shadow-[0_2px_8px_-2px_rgba(16,185,129,0.2)] border border-green-200/40 dark:border-green-800/40"
                      >
                        {accreditation}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">About</div>
                <p className="text-gray-600 dark:text-gray-300">
                  {selectedLab.description || `${selectedLab.name} is a ${selectedLab.type.toLowerCase()} facility established in ${selectedLab.established}. 
                  It is part of ${selectedLab.institution} and has a staff of ${selectedLab.staff} professionals.`}
                </p>
              </div>

              {/* Contact Information */}
              <div className="mb-6">
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Contact Information</div>
                <div className="bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">EMAIL</div>
                      <div className="font-medium text-blue-600 dark:text-blue-400">contact@{selectedLab.name.toLowerCase().replace(/\s+/g, '')}.edu</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">PHONE</div>
                      <div className="font-medium text-gray-900 dark:text-white">+1 (555) 123-4567</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-[0_4px_16px_-4px_rgba(59,130,246,0.4)] hover:shadow-[0_8px_24px_-4px_rgba(59,130,246,0.5)] hover:scale-105">
                  Contact Lab
                </button>
                <button className="flex-1 px-6 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-xl font-semibold transition-all duration-300">
                  Visit Website
                </button>
                <button className="flex-1 px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
                  Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NearbyLabs;
