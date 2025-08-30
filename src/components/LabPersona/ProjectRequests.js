import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Plus,
  Calendar,
  Clock,
  User,
  FileText,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Edit3,
  Trash2,
  CheckCircle,
  AlertCircle,
  XCircle,
  MoreHorizontal,
  Download,
  Share2,
  Star,
  Grid,
  List,
  TrendingUp,
  Users,
  Target,
  Award
} from 'lucide-react';

function ProjectRequests() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [requestsPerPage] = useState(9);
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);

  // Mock data for project requests
  const projectRequests = [
    {
      id: 1,
      title: 'Genomic Sequencing Analysis',
      description: 'Whole genome sequencing for rare disease identification and variant analysis',
      status: 'active',
      priority: 'high',
      submittedDate: '2024-01-15',
      dueDate: '2024-02-15',
      assignedLab: 'Mayo Clinic Pathology',
      budget: '$15,000',
      progress: 75,
      requestType: 'Genomics',
      collaborators: 3,
      lastUpdated: '2 hours ago'
    },
    {
      id: 2,
      title: 'Protein Crystallography Study',
      description: 'X-ray crystallography for enzyme structure determination and drug binding analysis',
      status: 'pending',
      priority: 'medium',
      submittedDate: '2024-01-12',
      dueDate: '2024-02-20',
      assignedLab: 'Stanford Genomics Institute',
      budget: '$8,500',
      progress: 0,
      requestType: 'Proteomics',
      collaborators: 2,
      lastUpdated: '1 day ago'
    },
    {
      id: 3,
      title: 'Cell Culture Transcriptomics',
      description: 'Comprehensive transcriptomic analysis of neural progenitor cells under different conditions',
      status: 'completed',
      priority: 'high',
      submittedDate: '2024-01-08',
      dueDate: '2024-01-25',
      assignedLab: 'MIT Proteomics Core',
      budget: '$12,000',
      progress: 100,
      requestType: 'Cell Biology',
      collaborators: 4,
      lastUpdated: '3 days ago'
    },
    {
      id: 4,
      title: 'Mass Spectrometry Analysis',
      description: 'High-resolution mass spectrometry for metabolomics profiling and biomarker discovery',
      status: 'active',
      priority: 'medium',
      submittedDate: '2024-01-10',
      dueDate: '2024-02-10',
      assignedLab: 'Harvard Imaging Core',
      budget: '$6,800',
      progress: 45,
      requestType: 'Biochemistry',
      collaborators: 2,
      lastUpdated: '5 hours ago'
    },
    {
      id: 5,
      title: 'Histopathology Examination',
      description: 'Detailed histopathological analysis of tissue samples with immunohistochemistry staining',
      status: 'review',
      priority: 'low',
      submittedDate: '2024-01-14',
      dueDate: '2024-02-28',
      assignedLab: 'Johns Hopkins Genomics Lab',
      budget: '$4,200',
      progress: 90,
      requestType: 'Pathology',
      collaborators: 1,
      lastUpdated: '12 hours ago'
    },
    {
      id: 6,
      title: 'Microbiome Sequencing',
      description: '16S rRNA sequencing for gut microbiome composition analysis and diversity studies',
      status: 'cancelled',
      priority: 'medium',
      submittedDate: '2024-01-05',
      dueDate: '2024-01-30',
      assignedLab: 'UCSF Precision Medicine Lab',
      budget: '$9,500',
      progress: 25,
      requestType: 'Microbiology',
      collaborators: 3,
      lastUpdated: '1 week ago'
    },
    {
      id: 7,
      title: 'CRISPR Gene Editing',
      description: 'Precision gene editing using CRISPR-Cas9 system for therapeutic target validation',
      status: 'active',
      priority: 'high',
      submittedDate: '2024-01-11',
      dueDate: '2024-03-15',
      assignedLab: 'Cleveland Clinic Research Lab',
      budget: '$18,000',
      progress: 60,
      requestType: 'Molecular Biology',
      collaborators: 5,
      lastUpdated: '8 hours ago'
    },
    {
      id: 8,
      title: 'Biomarker Discovery',
      description: 'Multi-omics approach for identifying novel biomarkers in cardiovascular disease',
      status: 'pending',
      priority: 'high',
      submittedDate: '2024-01-13',
      dueDate: '2024-04-01',
      assignedLab: 'Broad Institute',
      budget: '$22,000',
      progress: 0,
      requestType: 'Genomics',
      collaborators: 6,
      lastUpdated: '6 hours ago'
    }
  ];

  // Filter requests based on search and filters
  let filteredRequests = projectRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.assignedLab.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Sort requests
  filteredRequests.sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'status':
        return a.status.localeCompare(b.status);
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'dueDate':
        return new Date(a.dueDate) - new Date(b.dueDate);
      case 'recent':
      default:
        return new Date(b.submittedDate) - new Date(a.submittedDate);
    }
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredRequests.length / requestsPerPage);
  const startIndex = (currentPage - 1) * requestsPerPage;
  const endIndex = startIndex + requestsPerPage;
  const currentRequests = filteredRequests.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, priorityFilter, sortBy]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      case 'completed':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      case 'review':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400';
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 dark:text-red-400';
      case 'medium':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'low':
        return 'text-green-600 dark:text-green-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <TrendingUp className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'review':
        return <Eye className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6 lg:py-8">
      <div className="px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 lg:mb-4 tracking-tight">
            Project Requests
          </h1>
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-500 dark:text-gray-400 font-medium">
            Manage and track your laboratory project requests and collaborations
          </p>
        </div>

      {/* Request Stats */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-6 sm:mb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {[
            { title: 'Total Requests', value: projectRequests.length, icon: FileText, color: 'blue' },
            { title: 'Active', value: projectRequests.filter(r => r.status === 'active').length, icon: TrendingUp, color: 'green' },
            { title: 'Pending', value: projectRequests.filter(r => r.status === 'pending').length, icon: Clock, color: 'yellow' },
            { title: 'Completed', value: projectRequests.filter(r => r.status === 'completed').length, icon: CheckCircle, color: 'purple' }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
                <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-4 sm:p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 group cursor-pointer">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-${stat.color}-50 dark:bg-${stat.color}-900/30 group-hover:scale-110 transition-all duration-300`}>
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2 tracking-tight">{stat.value}</div>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-gray-600 dark:text-gray-300">{stat.title}</h3>
                </div>
            );
          })}
        </div>
      </div>

        {/* Filters and Controls */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 lg:min-w-[280px] lg:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search project requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors w-full"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 sm:gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="review">In Review</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
                <option value="all">All Priority</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
                <option value="recent">Most Recent</option>
                <option value="title">Title</option>
                <option value="status">Status</option>
                <option value="priority">Priority</option>
                <option value="dueDate">Due Date</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex space-x-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg ${
                    viewMode === 'grid' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  } transition-colors`}
                >
                  <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg ${
                    viewMode === 'list' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  } transition-colors`}
                >
                  <List className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* New Request Button */}
              <button
                onClick={() => setShowNewRequestModal(true)}
                className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New Request</span>
              </button>
            </div>
          </div>
        </div>

      {/* Requests Display */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">{filteredRequests.length} Project Requests</h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-medium">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredRequests.length)} of {filteredRequests.length} requests
            {totalPages > 1 && ` • Page ${currentPage} of ${totalPages}`}
          </p>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-12 text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Project Requests Found</h3>
            <p className="text-gray-600 dark:text-gray-400">No requests match your current filters. Try adjusting your search criteria.</p>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {currentRequests.map((request) => (
                    <div key={request.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer overflow-hidden">
                      {/* Status Strip */}
                      <div className={`h-2 w-full ${
                        request.status === 'active' ? 'bg-gradient-to-r from-green-400 to-blue-500' :
                        request.status === 'pending' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                        request.status === 'completed' ? 'bg-gradient-to-r from-blue-400 to-indigo-500' :
                        request.status === 'review' ? 'bg-gradient-to-r from-purple-400 to-pink-500' :
                        'bg-gradient-to-r from-gray-400 to-gray-500'
                      }`}></div>

                      <div className="p-4 sm:p-6">
                        <div className="flex items-start justify-between mb-3 sm:mb-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base leading-tight mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                              {request.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                              {request.description}
                            </p>
                          </div>
                        </div>

                      <div className="flex items-center justify-between mb-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                        <span className={`text-xs font-medium ${getPriorityColor(request.priority)}`}>
                          {request.priority} priority
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Progress</span>
                          <span className="text-xs font-semibold text-gray-900 dark:text-white">{request.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-500 ${
                              request.status === 'active' ? 'bg-green-500' :
                              request.status === 'completed' ? 'bg-blue-500' :
                              request.status === 'review' ? 'bg-purple-500' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${request.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex items-center justify-between">
                          <span>Lab: {request.assignedLab}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Budget: {request.budget}</span>
                          <span>Due: {formatDate(request.dueDate)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{request.collaborators} collaborators</span>
                          </div>
                          <span>{request.lastUpdated}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex space-x-2">
                          <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded transition-colors">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded transition-colors">
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs font-medium">
                          {request.requestType}
                        </span>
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
                        <th className="px-6 py-4">Request</th>
                        <th className="px-6 py-4">Lab</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Priority</th>
                        <th className="px-6 py-4">Progress</th>
                        <th className="px-6 py-4">Due Date</th>
                        <th className="px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
                      {currentRequests.map((request) => (
                        <tr key={request.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors duration-200">
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white">{request.title}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{request.description}</div>
                              <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{request.requestType}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{request.assignedLab}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(request.status)}
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                                {request.status}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-sm font-medium ${getPriorityColor(request.priority)}`}>
                              {request.priority}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                                <div 
                                  className={`h-1.5 rounded-full ${
                                    request.status === 'active' ? 'bg-green-500' :
                                    request.status === 'completed' ? 'bg-blue-500' :
                                    'bg-gray-400'
                                  }`}
                                  style={{ width: `${request.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-xs font-medium text-gray-900 dark:text-white">{request.progress}%</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{formatDate(request.dueDate)}</td>
                          <td className="px-6 py-4">
                            <div className="flex space-x-2">
                              <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded transition-colors">
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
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
    </div>
  );
}

export default ProjectRequests;
