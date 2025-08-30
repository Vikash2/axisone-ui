import React, { useState, useEffect } from 'react';
import {
  FileText,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  Edit3,
  Trash2,
  Plus,
  Calendar,
  User,
  Tag,
  FolderOpen,
  Grid,
  List,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Share2,
  Clock,
  CheckCircle,
  AlertCircle,
  FileImage,
  FileSpreadsheet,
  File,
  Folder
} from 'lucide-react';

function LabDocuments() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedDocuments, setSelectedDocuments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [documentsPerPage] = useState(12);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Mock data for documents
  const documents = [
    {
      id: 1,
      name: 'Lab Safety Protocol 2024',
      type: 'pdf',
      category: 'Safety',
      size: '2.4 MB',
      lastModified: '2024-01-15',
      author: 'Dr. Sarah Chen',
      status: 'approved',
      downloads: 45,
      starred: true,
      description: 'Updated safety protocols for laboratory operations'
    },
    {
      id: 2,
      name: 'Equipment Maintenance Log',
      type: 'xlsx',
      category: 'Maintenance',
      size: '1.8 MB',
      lastModified: '2024-01-14',
      author: 'Tech Team',
      status: 'draft',
      downloads: 12,
      starred: false,
      description: 'Monthly equipment maintenance tracking'
    },
    {
      id: 3,
      name: 'Research Findings Q1 2024',
      type: 'docx',
      category: 'Research',
      size: '5.2 MB',
      lastModified: '2024-01-13',
      author: 'Dr. Michael Johnson',
      status: 'review',
      downloads: 28,
      starred: true,
      description: 'Quarterly research summary and findings'
    },
    {
      id: 4,
      name: 'Lab Inventory Report',
      type: 'pdf',
      category: 'Inventory',
      size: '3.1 MB',
      lastModified: '2024-01-12',
      author: 'Lab Manager',
      status: 'approved',
      downloads: 67,
      starred: false,
      description: 'Current inventory status and requirements'
    },
    {
      id: 5,
      name: 'Training Materials - New Staff',
      type: 'pptx',
      category: 'Training',
      size: '8.7 MB',
      lastModified: '2024-01-11',
      author: 'HR Department',
      status: 'approved',
      downloads: 89,
      starred: true,
      description: 'Onboarding materials for new laboratory staff'
    },
    {
      id: 6,
      name: 'Quality Control Checklist',
      type: 'pdf',
      category: 'Quality',
      size: '1.2 MB',
      lastModified: '2024-01-10',
      author: 'QC Team',
      status: 'approved',
      downloads: 156,
      starred: false,
      description: 'Daily quality control procedures and checklist'
    },
    {
      id: 7,
      name: 'Budget Analysis 2024',
      type: 'xlsx',
      category: 'Finance',
      size: '2.9 MB',
      lastModified: '2024-01-09',
      author: 'Finance Team',
      status: 'confidential',
      downloads: 8,
      starred: false,
      description: 'Annual budget breakdown and analysis'
    },
    {
      id: 8,
      name: 'Lab Equipment Manual',
      type: 'pdf',
      category: 'Documentation',
      size: '12.4 MB',
      lastModified: '2024-01-08',
      author: 'Technical Writer',
      status: 'approved',
      downloads: 234,
      starred: true,
      description: 'Comprehensive equipment operation manual'
    }
  ];

  // Filter documents based on search and filters
  let filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || doc.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Sort documents
  filteredDocuments.sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'size':
        return parseFloat(b.size) - parseFloat(a.size);
      case 'downloads':
        return b.downloads - a.downloads;
      case 'author':
        return a.author.localeCompare(b.author);
      case 'recent':
      default:
        return new Date(b.lastModified) - new Date(a.lastModified);
    }
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredDocuments.length / documentsPerPage);
  const startIndex = (currentPage - 1) * documentsPerPage;
  const endIndex = startIndex + documentsPerPage;
  const currentDocuments = filteredDocuments.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryFilter, statusFilter, sortBy]);

  const getFileIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'pdf':
        return <FileText className="w-8 h-8 text-red-500" />;
      case 'xlsx':
      case 'xls':
        return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
      case 'docx':
      case 'doc':
        return <FileText className="w-8 h-8 text-blue-500" />;
      case 'pptx':
      case 'ppt':
        return <FileImage className="w-8 h-8 text-orange-500" />;
      default:
        return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'draft':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      case 'review':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      case 'confidential':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6 lg:py-8">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 tracking-tight">
            Lab Documents
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-500 dark:text-gray-400 font-medium">
            Manage and organize your laboratory documentation and files
          </p>
        </div>

        {/* Document Stats */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-6 sm:mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { title: 'Total Documents', value: documents.length, icon: FileText, color: 'blue' },
              { title: 'Approved', value: documents.filter(d => d.status === 'approved').length, icon: CheckCircle, color: 'green' },
              { title: 'In Review', value: documents.filter(d => d.status === 'review').length, icon: Clock, color: 'yellow' },
              { title: 'Total Downloads', value: documents.reduce((sum, d) => sum + d.downloads, 0), icon: Download, color: 'purple' }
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
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors w-full"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 sm:gap-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
              <option value="all">All Categories</option>
              <option value="safety">Safety</option>
              <option value="research">Research</option>
              <option value="maintenance">Maintenance</option>
              <option value="training">Training</option>
              <option value="quality">Quality</option>
              <option value="finance">Finance</option>
              <option value="documentation">Documentation</option>
            </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="draft">Draft</option>
              <option value="review">In Review</option>
              <option value="confidential">Confidential</option>
            </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
              <option value="recent">Most Recent</option>
              <option value="name">Name</option>
              <option value="size">File Size</option>
              <option value="downloads">Downloads</option>
              <option value="author">Author</option>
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

              {/* Upload Button */}
              <button
                onClick={() => setShowUploadModal(true)}
                className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>Upload</span>
              </button>
            </div>
          </div>
        </div>

        {/* Documents Display */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">{filteredDocuments.length} Documents</h2>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-medium">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredDocuments.length)} of {filteredDocuments.length} documents
              {totalPages > 1 && ` • Page ${currentPage} of ${totalPages}`}
            </p>
          </div>

          {filteredDocuments.length === 0 ? (
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 sm:p-12 text-center">
              <FileText className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">No Documents Found</h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">No documents match your current filters. Try adjusting your search criteria.</p>
            </div>
          ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {currentDocuments.map((doc) => (
                  <div key={doc.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer overflow-hidden">
                    <div className="p-4 sm:p-6">
                      <div className="flex items-start justify-between mb-3 sm:mb-4">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          {getFileIcon(doc.type)}
                          {doc.starred && (
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          )}
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                          {doc.status}
                        </span>
                      </div>

                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {doc.name}
                      </h3>

                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                        {doc.description}
                      </p>

                      <div className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex items-center justify-between">
                          <span>Size: {doc.size}</span>
                          <span>{doc.downloads} downloads</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span className="truncate">{doc.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(doc.lastModified)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex space-x-1 sm:space-x-2">
                          <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded transition-colors">
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          doc.category === 'Safety' ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                          doc.category === 'Research' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                          doc.category === 'Training' ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                          'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}>
                          {doc.category}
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
                        <th className="px-4 sm:px-6 py-3 sm:py-4">Document</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 hidden sm:table-cell">Category</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 hidden md:table-cell">Author</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">Size</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">Modified</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4">Status</th>
                        <th className="px-4 sm:px-6 py-3 sm:py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
                      {currentDocuments.map((doc) => (
                        <tr key={doc.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors duration-200">
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <div className="flex items-center space-x-2 sm:space-x-3">
                              {getFileIcon(doc.type)}
                              <div className="min-w-0 flex-1">
                                <div className="font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
                                  <span className="truncate text-sm">{doc.name}</span>
                                  {doc.starred && <Star className="w-4 h-4 text-yellow-500 fill-current flex-shrink-0" />}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 truncate sm:hidden">{doc.category} • {doc.author}</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 truncate hidden sm:block">{doc.description}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4 hidden sm:table-cell">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              doc.category === 'Safety' ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                              doc.category === 'Research' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                              doc.category === 'Training' ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                              'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                            }`}>
                              {doc.category}
                            </span>
                          </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-700 dark:text-gray-300 hidden md:table-cell">{doc.author}</td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-700 dark:text-gray-300 hidden lg:table-cell">{doc.size}</td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-700 dark:text-gray-300 hidden lg:table-cell">{formatDate(doc.lastModified)}</td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                              {doc.status}
                            </span>
                          </td>
                          <td className="px-4 sm:px-6 py-3 sm:py-4">
                            <div className="flex space-x-1 sm:space-x-2">
                              <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded transition-colors">
                                <Download className="w-4 h-4" />
                              </button>
                              <button className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded transition-colors">
                                <Share2 className="w-4 h-4" />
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
            <div className="flex justify-center mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center space-x-1 sm:space-x-2">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200/50 dark:border-gray-700/50"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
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
                        className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-md border ${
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
                  className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200/50 dark:border-gray-700/50"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LabDocuments;
