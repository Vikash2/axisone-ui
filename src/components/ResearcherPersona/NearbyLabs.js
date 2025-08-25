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
  List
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
      primaryServices: [],
      accreditations: []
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
      accreditations: ['FDA', 'CAP', 'ISO 15189']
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
      accreditations: ['CAP', 'CLIA']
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
      accreditations: ['CAP', 'ISO 15189']
    }
  ];

  // Mock data for labs overview
  const labsOverview = {
    totalLabs: 4,
    vettedLabs: 2,
    nonVettedLabs: 2,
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
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">Nearby Labs</h1>
        <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">
          Discover certified laboratories near your location - Find qualified labs for your research needs and connect with trusted partners
        </p>
      </div>

      {/* Labs Overview Section */}
      <div className="mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Labs */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30 rounded-xl flex items-center justify-center shadow-inner">
                <MapPin className="w-7 h-7 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+12%</span>
            </div>
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{labsOverview.totalLabs}</h3>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-slate-600 dark:text-slate-300 font-medium">Total Labs</p>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Global network</p>
              </div>
            </div>
          </div>

          {/* Vetted Labs */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-500/20 to-amber-500/20 dark:from-yellow-500/30 dark:to-amber-500/30 rounded-xl flex items-center justify-center shadow-inner">
                <CheckCircle className="w-7 h-7 text-yellow-600 dark:text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+8%</span>
            </div>
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{labsOverview.vettedLabs}</h3>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-slate-600 dark:text-slate-300 font-medium">Vetted Labs</p>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Verified partners</p>
              </div>
            </div>
          </div>

          {/* Non-Vetted Labs */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 bg-gradient-to-br from-slate-400/20 to-slate-500/20 dark:from-slate-400/30 dark:to-slate-500/30 rounded-xl flex items-center justify-center shadow-inner">
                <Shield className="w-7 h-7 text-slate-600 dark:text-slate-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-amber-600 dark:text-amber-400 text-sm font-medium bg-amber-100/50 dark:bg-amber-900/30 px-3 py-1 rounded-full">+5%</span>
            </div>
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{labsOverview.nonVettedLabs}</h3>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">Non-Vetted</p>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-slate-500 rounded-full mr-2"></span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Pending verification</p>
              </div>
            </div>
          </div>

          {/* Active Projects */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-teal-500/20 dark:from-green-500/30 dark:to-teal-500/30 rounded-xl flex items-center justify-center shadow-inner">
                <Activity className="w-7 h-7 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+22%</span>
            </div>
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{labsOverview.activeProjects}</h3>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-slate-600 dark:text-slate-300 font-medium">Active Projects</p>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Currently running</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-6 mb-8">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </div>
          <input
            type="search"
            placeholder="Search labs by name, location, or services..."
            className="w-full py-3 pl-10 pr-4 bg-slate-50 dark:bg-slate-700/50 border border-slate-200/70 dark:border-slate-600/50 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Filter Bar - Matching Screenshot Structure */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-6 mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {/* All Labs */}
            <button 
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === 'all' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
              onClick={() => setActiveFilter('all')}
            >
              <Filter className="w-4 h-4 mr-2" />
              All Labs
              <span className="ml-2 bg-white/20 dark:bg-slate-800/50 px-2 py-0.5 text-xs rounded-full">
                {laboratories.length}
              </span>
            </button>

            {/* Vetted */}
            <button 
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === 'vetted' 
                  ? 'bg-green-600 text-white shadow-md' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
              onClick={() => setActiveFilter('vetted')}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Vetted
              <span className="ml-2 bg-white/20 dark:bg-slate-800/50 px-2 py-0.5 text-xs rounded-full">
                {vettedLabs.length}
              </span>
            </button>

            {/* Academic */}
            <button 
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === 'academic' 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
              onClick={() => setActiveFilter('academic')}
            >
              <Users className="w-4 h-4 mr-2" />
              Academic
              <span className="ml-2 bg-white/20 dark:bg-slate-800/50 px-2 py-0.5 text-xs rounded-full">
                {academicLabs.length}
              </span>
            </button>

            {/* Research */}
            <button 
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === 'research' 
                  ? 'bg-amber-600 text-white shadow-md' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
              onClick={() => setActiveFilter('research')}
            >
              <Activity className="w-4 h-4 mr-2" />
              Research
              <span className="ml-2 bg-white/20 dark:bg-slate-800/50 px-2 py-0.5 text-xs rounded-full">
                {researchLabs.length}
              </span>
            </button>
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-4">
            {/* Distance Filter */}
            <select
              className="appearance-none bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 py-2 px-4 pr-8 rounded-lg text-sm leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              value={distanceFilter}
              onChange={(e) => setDistanceFilter(e.target.value)}
            >
              <option>Within 200 miles</option>
              <option>Within 50 miles</option>
              <option>Within 100 miles</option>
              <option>Within 500 miles</option>
              <option>All Locations</option>
            </select>

            {/* Distance Unit Toggle */}
            <div className="flex rounded-lg overflow-hidden shadow-sm border border-slate-200 dark:border-slate-600">
              <button 
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  distanceUnit === 'Miles' 
                    ? 'bg-blue-600 text-white shadow-inner font-semibold' 
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
                onClick={() => setDistanceUnit('Miles')}
              >
                Miles
              </button>
              <button 
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  distanceUnit === 'KM' 
                    ? 'bg-blue-600 text-white shadow-inner font-semibold' 
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
                onClick={() => setDistanceUnit('KM')}
              >
                KM
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                className="appearance-none bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 py-2 px-4 pr-10 rounded-lg text-sm leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/50 min-w-[180px]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="Most Recent">Sort by Most Recent</option>
                <option value="Distance">Sort by Distance</option>
                <option value="Rating">Sort by Rating</option>
                <option value="Alphabetical">Sort Alphabetically</option>
                <option value="Compliance">Sort by Compliance</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1 shadow-md">
              <button 
                className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                  viewMode === 'card' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
                onClick={() => setViewMode('card')}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button 
                className={`w-9 h-9 flex items-center justify-center rounded-md transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lab Cards */}
      <div className="mb-6">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {filteredLabs.length} Laboratories
            <span className="block text-sm font-normal text-slate-500 dark:text-slate-400 mt-1">
              {distanceFilter === 'All Locations' 
                ? 'Showing laboratories from all locations' 
                : `Found ${filteredLabs.length} labs ${distanceFilter.toLowerCase()}`}
            </span>
          </h2>
        </div>

        {/* Card View */}
        {viewMode === 'card' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentLabs.map((lab) => (
              <div 
                key={lab.id}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden hover:shadow-2xl transition-all duration-300 h-[320px]"
              >
                <div className="p-6 flex flex-col h-full">
                  {/* Top Section with Name and Distance */}
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white truncate max-w-[70%]">{lab.name}</h3>
                    <div className="bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap ml-2">
                      {convertDistance(lab.distance)}
                    </div>
                  </div>

                  {/* Badge */}
                  <div className="mb-5">
                    {lab.vetted ? (
                      <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md border border-yellow-300 dark:border-yellow-600">
                        <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                        VETTED
                      </span>
                    ) : (
                      <span className="inline-flex items-center bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 text-white dark:text-slate-200 text-xs font-bold px-4 py-1.5 rounded-full shadow-md border border-slate-200 dark:border-slate-500">
                        <Shield className="w-3.5 h-3.5 mr-1.5" />
                        UN-VETTED
                      </span>
                    )}
                  </div>

                  {/* Lab Details Grid */}
                  <div className="grid grid-cols-2 gap-y-4 mb-5">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">ESTABLISHED</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">{lab.established}</div>
                    </div>
                    
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">STAFF</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">{lab.staff}</div>
                    </div>
                    
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">TYPE</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">{lab.type}</div>
                    </div>
                    
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">COMPLIANCE</div>
                      <div className={`font-medium ${
                        parseInt(lab.complianceScore) >= 90
                          ? 'text-green-600 dark:text-green-400'
                          : parseInt(lab.complianceScore) >= 75
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                      }`}>
                        {lab.complianceScore}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between space-x-4 mt-auto">
                    <button 
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                      onClick={() => console.log(`Contact lab: ${lab.name}`)}
                    >
                      <span>Contact Lab</span>
                    </button>
                    
                    <button 
                      className="flex-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                      onClick={() => {
                        setSelectedLab(lab);
                        setShowModal(true);
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* List View */}
        {viewMode === 'list' && (
          <div className="space-y-4">
            {currentLabs.map((lab) => (
              <div 
                key={lab.id}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    {/* Left Column */}
                    <div className="flex-1">
                      {/* Name */}
                      <div className="mb-3">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{lab.name}</h3>
                      </div>
                      
                      {/* Badge */}
                      <div className="mb-4">
                        {lab.vetted ? (
                          <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md border border-yellow-300 dark:border-yellow-600">
                            <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                            VETTED
                          </span>
                        ) : (
                          <span className="inline-flex items-center bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 text-white dark:text-slate-200 text-xs font-bold px-4 py-1.5 rounded-full shadow-md border border-slate-200 dark:border-slate-500">
                            <Shield className="w-3.5 h-3.5 mr-1.5" />
                            UN-VETTED
                          </span>
                        )}
                      </div>

                      {/* Details */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">ESTABLISHED</div>
                          <div className="font-medium text-slate-700 dark:text-slate-200">{lab.established}</div>
                        </div>
                        
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">STAFF</div>
                          <div className="font-medium text-slate-700 dark:text-slate-200">{lab.staff}</div>
                        </div>
                        
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">TYPE</div>
                          <div className="font-medium text-slate-700 dark:text-slate-200">{lab.type}</div>
                        </div>
                        
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">COMPLIANCE</div>
                          <div className={`font-medium ${
                            parseInt(lab.complianceScore) >= 90
                              ? 'text-green-600 dark:text-green-400'
                              : parseInt(lab.complianceScore) >= 75
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-red-600 dark:text-red-400'
                          }`}>
                            {lab.complianceScore}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col md:w-72 space-y-4">
                      {/* Distance Badge */}
                      <div className="flex justify-end mb-2">
                        <div className="bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap">
                          {convertDistance(lab.distance)}
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex flex-col space-y-2 mt-auto">
                        <button 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                          onClick={() => console.log(`Contact lab: ${lab.name}`)}
                        >
                          Contact Lab
                        </button>
                        
                        <button 
                          className="w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-600 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                          onClick={() => {
                            setSelectedLab(lab);
                            setShowModal(true);
                          }}
                        >
                          View Details
                        </button>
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
        <div className="text-sm text-slate-500 dark:text-slate-400">
          Showing {indexOfFirstLab + 1} to {Math.min(indexOfLastLab, filteredLabs.length)} of {filteredLabs.length} results
        </div>

        <div className="flex space-x-2">
          <button 
            className={`w-8 h-8 flex items-center justify-center rounded-md ${currentPage === 1 ? 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'} transition-colors`}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          
          {pageNumbers.map(number => (
            <button
              key={number}
              onClick={() => setCurrentPage(number)}
              className={`w-8 h-8 flex items-center justify-center rounded-md transition-colors ${
                currentPage === number
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              {number}
            </button>
          ))}
          
          <button 
            className={`w-8 h-8 flex items-center justify-center rounded-md ${currentPage === totalPages ? 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'} transition-colors`}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lab Details Modal */}
      {showModal && selectedLab && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 p-0">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md z-10 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedLab.name}</h2>
                {selectedLab.vetted ? (
                  <span className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md border border-yellow-300 dark:border-yellow-600">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    VETTED
                  </span>
                ) : (
                  <span className="inline-flex items-center bg-gradient-to-r from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 text-white dark:text-slate-200 text-xs font-bold px-3 py-1 rounded-full shadow-md border border-slate-200 dark:border-slate-500">
                    <Shield className="w-3 h-3 mr-1" />
                    UN-VETTED
                  </span>
                )}
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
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
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">ESTABLISHED</div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white">{selectedLab.established}</div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">STAFF</div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white">{selectedLab.staff}</div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">TYPE</div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white">{selectedLab.type}</div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">DISTANCE</div>
                  <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">{convertDistance(selectedLab.distance)}</div>
                </div>
              </div>

              {/* Compliance Score */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Compliance Score</div>
                  <div className={`text-lg font-bold ${
                    parseInt(selectedLab.complianceScore) >= 90
                      ? 'text-green-600 dark:text-green-400'
                      : parseInt(selectedLab.complianceScore) >= 75
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-red-600 dark:text-red-400'
                  }`}>
                    {selectedLab.complianceScore}
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${
                      parseInt(selectedLab.complianceScore) >= 90
                        ? 'bg-gradient-to-r from-green-500 to-teal-500'
                        : parseInt(selectedLab.complianceScore) >= 75
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                          : 'bg-gradient-to-r from-red-500 to-pink-500'
                    }`}
                    style={{ width: selectedLab.complianceScore }}
                  ></div>
                </div>
              </div>

              {/* Institution */}
              <div className="mb-6">
                <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Institution</div>
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="font-medium text-slate-900 dark:text-white">{selectedLab.institution}</div>
                </div>
              </div>

              {/* Services */}
              {selectedLab.primaryServices && selectedLab.primaryServices.length > 0 && (
                <div className="mb-6">
                  <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Primary Services</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedLab.primaryServices.map((service, index) => (
                      <span 
                        key={index}
                        className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-sm"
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
                  <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Accreditations</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedLab.accreditations.map((accreditation, index) => (
                      <span 
                        key={index}
                        className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-3 py-1 rounded-full text-sm"
                      >
                        {accreditation}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mb-6">
                <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">About</div>
                <p className="text-slate-600 dark:text-slate-300">
                  {selectedLab.description || `${selectedLab.name} is a ${selectedLab.type.toLowerCase()} facility established in ${selectedLab.established}. 
                  It is part of ${selectedLab.institution} and has a staff of ${selectedLab.staff} professionals.`}
                </p>
              </div>

              {/* Contact Information */}
              <div className="mb-6">
                <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Contact Information</div>
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">EMAIL</div>
                      <div className="font-medium text-blue-600 dark:text-blue-400">contact@{selectedLab.name.toLowerCase().replace(/\s+/g, '')}.edu</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">PHONE</div>
                      <div className="font-medium text-slate-900 dark:text-white">+1 (555) 123-4567</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center">
                  Contact Lab
                </button>
                <button className="flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center">
                  Visit Website
                </button>
                <button className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center">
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
