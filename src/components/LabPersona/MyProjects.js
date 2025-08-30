import React, { useState, useEffect, useRef } from 'react';
import {
  BarChart3,
  Calendar,
  ChevronRight,
  ChevronDown,
  Clock,
  CreditCard,
  FileText,
  Filter,
  Grid,
  List,
  MapPin,
  Search,
  Users,
  Activity,
  TrendingUp,
  CheckCircle,
  DollarSign,
  Sliders
} from 'lucide-react';

function MyProjects() {
  const [filterStatus, setFilterStatus] = useState('All Projects');
  const [sortBy, setSort] = useState('Most Recent');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSortDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Mock data for projects overview - matching axisone-main screenshot
  const projectsOverview = {
    totalProjects: 12,
    activeProjects: 6,
    completedProjects: 3,
    totalBudget: '$1774K',
    teamMembers: 136,
    avgProgress: '64%'
  };

  // Mock data for projects - matching axisone-main
  const projects = [
    {
      id: 1,
      name: 'Neural Network Analysis',
      status: 'active',
      progress: 78,
      description: 'Deep learning models for protein structure prediction and drug discovery applications',
      budget: '$125,000',
      dueDate: 'Mar 2025',
      team: 12,
      area: 'Machine Learning'
    },
    {
      id: 2,
      name: 'Microbiome Research',
      status: 'active',
      progress: 62,
      description: 'Investigating how gut microbiome composition affects drug metabolism and efficacy',
      budget: '$89,000',
      dueDate: 'Aug 2025',
      team: 9,
      area: 'Microbiology'
    },
    {
      id: 3,
      name: 'AI-Driven Drug Discovery Platform',
      status: 'pending',
      progress: 15,
      description: 'Machine learning models for predicting molecular properties and drug-target interactions',
      budget: '$200,000',
      dueDate: 'Dec 2025',
      team: 15,
      area: 'AI & Drug Discovery'
    },
    {
      id: 4,
      name: 'Quantum Computing for Molecular Simulation',
      status: 'active',
      progress: 45,
      description: 'Leveraging quantum algorithms for complex molecular dynamics simulations',
      budget: '$160,000',
      dueDate: 'Jun 2025',
      team: 8,
      area: 'Quantum Computing'
    },
    {
      id: 5,
      name: 'CRISPR Gene Editing Optimization',
      status: 'completed',
      progress: 100,
      description: 'Developing more precise and efficient CRISPR-Cas9 systems for therapeutic applications',
      budget: '$95,000',
      dueDate: 'Jan 2025',
      team: 14,
      area: 'Gene Editing'
    },
    {
      id: 6,
      name: 'Biomarker Discovery Platform',
      status: 'active',
      progress: 67,
      description: 'Multi-omics approach to identify novel biomarkers for early disease detection',
      budget: '$145,000',
      dueDate: 'Sep 2025',
      team: 11,
      area: 'Biomarker Research'
    }
  ];

  // Status badges
  const statusBadge = (status) => {
    switch (status) {
      case 'active':
        return <span className="px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">Active</span>;
      case 'pending':
        return <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs font-medium">Pending</span>;
      case 'completed':
        return <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-medium">Completed</span>;
      default:
        return null;
    }
  };

  // Filter projects based on status and search term
  const filteredProjects = projects.filter(project => {
    const matchesStatus = filterStatus === 'All Projects' || 
      project.status.toLowerCase() === filterStatus.toLowerCase();
    
    const matchesSearch = searchTerm === '' || 
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.area.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  // Calculate total pages
  const projectsPerPage = 6;
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  
  // Get current page projects
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6 lg:py-8">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">My Projects</h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium mt-2">Manage and track your research initiatives across the global network</p>
        </div>

        {/* Project Overview Section */}
        <div className="mb-6 sm:mb-8">
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-2 sm:space-y-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Project Overview</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Comprehensive analytics across your research portfolio</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
              {/* Total Projects */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[160px] sm:h-[180px] flex flex-col">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30 rounded-xl flex items-center justify-center shadow-inner">
                    <BarChart3 className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-2 sm:px-3 py-1 rounded-full">+12%</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 sm:mt-4 mb-1 font-sans tracking-tight">{projectsOverview.totalProjects}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-slate-600 dark:text-slate-300 font-medium text-sm sm:text-base">Total Projects</p>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">All time</p>
                  </div>
                </div>
          </div>

              {/* Active Projects */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[160px] sm:h-[180px] flex flex-col">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-500/20 to-orange-500/20 dark:from-amber-500/30 dark:to-orange-500/30 rounded-xl flex items-center justify-center shadow-inner">
                    <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-2 sm:px-3 py-1 rounded-full">+8%</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 sm:mt-4 mb-1 font-sans tracking-tight">{projectsOverview.activeProjects}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-slate-600 dark:text-slate-300 font-medium text-sm sm:text-base">Active Projects</p>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">In progress</p>
                  </div>
                </div>
          </div>

              {/* Completed Projects */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[160px] sm:h-[180px] flex flex-col">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-500/20 to-teal-500/20 dark:from-green-500/30 dark:to-teal-500/30 rounded-xl flex items-center justify-center shadow-inner">
                    <CheckCircle className="w-6 h-6 sm:w-7 sm:h-7 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-2 sm:px-3 py-1 rounded-full">+15%</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 sm:mt-4 mb-1 font-sans tracking-tight">{projectsOverview.completedProjects}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-slate-600 dark:text-slate-300 font-medium text-sm sm:text-base">Completed</p>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">This quarter</p>
                  </div>
                </div>
          </div>
        </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Total Budget */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[160px] sm:h-[180px] flex flex-col">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 dark:from-purple-500/30 dark:to-pink-500/30 rounded-xl flex items-center justify-center shadow-inner">
                    <DollarSign className="w-6 h-6 sm:w-7 sm:h-7 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-2 sm:px-3 py-1 rounded-full">+22%</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 sm:mt-4 mb-1 font-sans tracking-tight">{projectsOverview.totalBudget}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-slate-600 dark:text-slate-300 font-medium text-sm sm:text-base">Total Budget</p>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">Allocated</p>
                  </div>
                </div>
          </div>

              {/* Team Members */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[160px] sm:h-[180px] flex flex-col">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 dark:from-indigo-500/30 dark:to-blue-500/30 rounded-xl flex items-center justify-center shadow-inner">
                    <Users className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-2 sm:px-3 py-1 rounded-full">+5%</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 sm:mt-4 mb-1 font-sans tracking-tight">{projectsOverview.teamMembers}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-slate-600 dark:text-slate-300 font-medium text-sm sm:text-base">Team Members</p>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">Across projects</p>
                  </div>
                </div>
          </div>

              {/* Average Progress */}
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[160px] sm:h-[180px] flex flex-col">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-500/20 to-emerald-500/20 dark:from-green-500/30 dark:to-emerald-500/30 rounded-xl flex items-center justify-center shadow-inner">
                    <Activity className="w-6 h-6 sm:w-7 sm:h-7 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-2 sm:px-3 py-1 rounded-full">+3%</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-3 sm:mt-4 mb-1 font-sans tracking-tight">{projectsOverview.avgProgress}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-slate-600 dark:text-slate-300 font-medium text-sm sm:text-base">Avg Progress</p>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">Completion rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div>
          {/* Filter Tabs with Search Field and White Background */}
          <div className="mb-4 sm:mb-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
            <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
              {/* Search Field */}
              <div className="relative flex-1 lg:max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-400" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors w-full"
                />
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                {/* All Projects Button */}
                <button 
                  onClick={() => setFilterStatus('All Projects')}
                  className={`flex items-center px-2 sm:px-4 py-2 ${filterStatus === 'All Projects' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-600'} rounded-lg text-xs font-medium transition-colors whitespace-nowrap`}
                >
                  <Filter className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">All Projects</span>
                  <span className="sm:hidden">All</span>
                  <span className={`ml-1 sm:ml-2 ${filterStatus === 'All Projects' ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-600'} px-1.5 sm:px-2 py-0.5 text-xs rounded-full`}>24</span>
                </button>
            
                {/* Active Button */}
                <button 
                  onClick={() => setFilterStatus('Active')}
                  className={`flex items-center px-2 sm:px-4 py-2 ${filterStatus === 'Active' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-600'} rounded-lg text-xs font-medium transition-colors whitespace-nowrap`}
                >
                  <Activity className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span>Active</span>
                  <span className={`ml-1 sm:ml-2 ${filterStatus === 'Active' ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-600'} px-1.5 sm:px-2 py-0.5 text-xs rounded-full`}>12</span>
                </button>
            
                {/* Pending Button */}
                <button 
                  onClick={() => setFilterStatus('Pending')}
                  className={`flex items-center px-2 sm:px-4 py-2 ${filterStatus === 'Pending' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-600'} rounded-lg text-xs font-medium transition-colors whitespace-nowrap`}
                >
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span>Pending</span>
                  <span className={`ml-1 sm:ml-2 ${filterStatus === 'Pending' ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-600'} px-1.5 sm:px-2 py-0.5 text-xs rounded-full`}>8</span>
                </button>
            
                {/* Completed Button */}
                <button 
                  onClick={() => setFilterStatus('Completed')}
                  className={`flex items-center px-2 sm:px-4 py-2 ${filterStatus === 'Completed' ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-600'} rounded-lg text-xs font-medium transition-colors whitespace-nowrap`}
                >
                  <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span>Completed</span>
                  <span className={`ml-1 sm:ml-2 ${filterStatus === 'Completed' ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-600'} px-1.5 sm:px-2 py-0.5 text-xs rounded-full`}>4</span>
                </button>
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                {/* Sort Dropdown */}
                <div ref={dropdownRef} className="relative flex items-center">
                  <button 
                    onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                    className="flex items-center justify-between w-full sm:w-auto px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <span>Sort by {sortBy}</span>
                    <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${sortDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
              
                  {/* Dropdown Menu */}
                  {sortDropdownOpen && (
                    <div className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg z-50">
                  <div className="py-1">
                    {['Most Recent', 'Progress', 'Deadline', 'Budget', 'Team Size'].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSort(option);
                          setSortDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-sm ${
                          sortBy === option 
                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                        } transition-colors`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
                </div>
                
                {/* View Mode Toggle */}
                <div className="flex space-x-1 justify-center sm:justify-start">
                  <button 
                    className={`w-10 h-10 flex items-center justify-center rounded-lg ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'} transition-colors`}
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button 
                    className={`w-10 h-10 flex items-center justify-center rounded-lg ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'} transition-colors`}
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
          </div>
        </div>
      </div>

          {/* Projects Heading */}
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">12 Projects</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Showing 6 of 12 projects</p>
          </div>

          {/* Projects Grid View */}
          {viewMode === 'grid' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {currentProjects.map(project => (
                <div 
                  key={project.id}
                  className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-100 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] h-[280px] sm:h-[320px] flex flex-col"
                >
                {/* Card Header with Gradient */}
                <div className={`h-3 w-full ${
                  project.status === 'active' 
                    ? 'bg-gradient-to-r from-green-400 to-blue-500' 
                    : project.status === 'completed'
                      ? 'bg-gradient-to-r from-blue-400 to-indigo-500'
                      : 'bg-gradient-to-r from-amber-400 to-orange-500'
                }`}></div>
                
                  <div className="p-4 sm:p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2 sm:mb-3">
                      <h3 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-white line-clamp-1">{project.name}</h3>
                      {statusBadge(project.status)}
                    </div>
                  
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3 sm:mb-4 line-clamp-2">{project.description}</p>
                    
                    <div className="mb-3 sm:mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">Progress</span>
                        <span className="text-slate-900 dark:text-white font-medium">{project.progress}%</span>
                      </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          project.status === 'active'
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-500'
                            : project.status === 'completed'
                              ? 'bg-gradient-to-r from-green-500 to-teal-500'
                              : 'bg-gradient-to-r from-amber-500 to-orange-500'
                        }`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                    <div className="grid grid-cols-3 gap-1 sm:gap-2 text-xs mt-auto">
                      <div className="bg-slate-50 dark:bg-slate-700/50 p-1.5 sm:p-2 rounded-lg flex flex-col items-center">
                        <div className="text-slate-500 dark:text-slate-400 mb-1 text-xs">Team</div>
                        <div className="flex items-center font-medium text-slate-700 dark:text-slate-200">
                          <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1" />
                          <span>{project.team}</span>
                        </div>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700/50 p-1.5 sm:p-2 rounded-lg flex flex-col items-center">
                        <div className="text-slate-500 dark:text-slate-400 mb-1 text-xs">Budget</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200 text-xs">{project.budget}</div>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-700/50 p-1.5 sm:p-2 rounded-lg flex flex-col items-center">
                        <div className="text-slate-500 dark:text-slate-400 mb-1 text-xs">Due</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200 text-xs">{project.dueDate}</div>
                      </div>
                    </div>
                  
                    <div className="mt-4 sm:mt-5 flex justify-between items-center">
                      <button className="px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-medium flex items-center space-x-2 transition-colors shadow-sm">
                        <span>Collaborate</span>
                      </button>
                      <button className="w-8 h-8 border border-slate-200 dark:border-slate-600 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}

          {/* Projects List View */}
          {viewMode === 'list' && (
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            {currentProjects.map(project => (
              <div 
                key={project.id}
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col md:flex-row"
              >
                {/* Left color indicator */}
                <div className={`w-full md:w-1.5 md:h-auto ${
                  project.status === 'active' 
                    ? 'bg-green-500' 
                    : project.status === 'completed'
                      ? 'bg-blue-500'
                      : 'bg-amber-500'
                }`}></div>
                
                  <div className="p-4 sm:p-6 flex-1">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 space-y-2 sm:space-y-0">
                      <div>
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                          <h3 className="font-semibold text-base sm:text-lg text-slate-900 dark:text-white">{project.name}</h3>
                          {statusBadge(project.status)}
                        </div>
                        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mt-1">
                          <MapPin className="w-3.5 h-3.5 mr-1" />
                          <span>{project.area}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 sm:gap-4 items-center text-xs sm:text-sm">
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3 sm:w-4 sm:h-4 text-slate-500 dark:text-slate-400" />
                          <span className="text-slate-700 dark:text-slate-300">{project.team}</span>
                        </div>

                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-slate-500 dark:text-slate-400" />
                          <span className="text-slate-700 dark:text-slate-300">{project.dueDate}</span>
                        </div>

                        <div className="font-medium text-slate-900 dark:text-white">{project.budget}</div>
                      </div>
                  </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3 sm:mb-4">{project.description}</p>
                    
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-3 sm:space-y-0">
                      <div className="flex items-center w-full sm:w-1/2 lg:w-1/3">
                        <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mr-3 w-12 sm:w-16">Progress</div>
                        <div className="flex-1 flex items-center space-x-2 sm:space-x-3">
                          <div className="h-2 flex-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${
                                project.status === 'active'
                                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500'
                                  : project.status === 'completed'
                                    ? 'bg-gradient-to-r from-green-500 to-teal-500'
                                    : 'bg-gradient-to-r from-amber-500 to-orange-500'
                              }`}
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{project.progress}%</span>
                        </div>
                      </div>

                      <button className="px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center justify-center space-x-2">
                        <span>Collaborate</span>
                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}

          {/* Pagination */}
          <div className="flex justify-center mt-6 sm:mt-8">
            <div className="flex items-center space-x-1 sm:space-x-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProjects;
