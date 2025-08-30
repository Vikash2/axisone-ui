import React, { useState } from 'react';
import {
  Users,
  TrendingUp,
  Activity,
  CheckCircle,
  Clock,
  MapPin,
  Mail,
  Phone,
  Grid,
  List,
  X,
  Shield,
  UserPlus,
  Eye,
  Edit2,
  Search,
  ChevronLeft,
  ChevronRight,
  Building2
} from 'lucide-react';

function MyTeam() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6); // 6 items per page for 3-column grid (2 rows)
  const [inviteForm, setInviteForm] = useState({
    fullName: '',
    email: '',
    role: '',
    project: ''
  });

  // Mock data for team overview - matching axisone-main
  const teamOverview = {
    teamMembers: 10,
    onlineNow: 3,
    activeProjects: 21,
    completedTasks: 157
  };

  // Mock data for team members
  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      role: 'Senior Research Scientist',
      specialty: 'Molecular Biology',
      location: 'Stanford, CA',
      lastActive: '2 minutes ago',
      skills: ['Molecular Biology', 'Protein Analysis'],
      projects: 4,
      tasks: 23,
      avatar: 'SC',
      avatarColor: 'bg-purple-500',
      status: 'accepted',
      accessType: 'write',
      projectName: 'Protein Analysis Study'
    },
    {
      id: 2,
      name: 'Dr. Michael Rodriguez',
      role: 'Bioinformatics Specialist',
      specialty: 'Data Science',
      location: 'Boston, MA',
      lastActive: '1 hour ago',
      skills: ['Bioinformatics', 'Machine Learning'],
      projects: 3,
      tasks: 31,
      avatar: 'MR',
      avatarColor: 'bg-blue-500',
      status: 'accepted',
      accessType: 'read',
      projectName: 'Genomics Research'
    },
    {
      id: 3,
      name: 'Dr. Emily Watson',
      role: 'Research Associate',
      specialty: 'Biochemistry',
      location: 'New York, NY',
      lastActive: '5 minutes ago',
      skills: ['Biochemistry', 'Cell Culture'],
      projects: 2,
      tasks: 18,
      avatar: 'EW',
      avatarColor: 'bg-indigo-500',
      status: 'pending',
      accessType: 'write',
      projectName: 'Cell Culture Optimization'
    },
    {
      id: 4,
      name: 'Dr. James Liu',
      role: 'Lab Manager',
      specialty: 'Operations',
      location: 'San Francisco, CA',
      lastActive: '2 days ago',
      skills: ['Lab Management', 'Quality Control'],
      projects: 5,
      tasks: 42,
      avatar: 'JL',
      avatarColor: 'bg-amber-500',
      status: 'accepted',
      accessType: 'write',
      projectName: 'Protein Analysis Study'
    },
    {
      id: 5,
      name: 'Dr. Lisa Park',
      role: 'Postdoctoral Fellow',
      specialty: 'Genetics',
      location: 'Seattle, WA',
      lastActive: '30 minutes ago',
      skills: ['Genetics', 'CRISPR'],
      projects: 3,
      tasks: 15,
      avatar: 'LP',
      avatarColor: 'bg-emerald-500',
      status: 'pending',
      accessType: 'read',
      projectName: 'Genomics Research'
    },
    {
      id: 6,
      name: 'Dr. Robert Kim',
      role: 'Data Analyst',
      specialty: 'Analytics',
      location: 'Austin, TX',
      lastActive: '3 hours ago',
      skills: ['Statistical Analysis', 'R Programming'],
      projects: 4,
      tasks: 28,
      avatar: 'RK',
      avatarColor: 'bg-rose-500',
      status: 'accepted',
      accessType: 'write',
      projectName: 'Cell Culture Optimization'
    },
    {
      id: 7,
      name: 'Dr. Anna Martinez',
      role: 'Research Coordinator',
      specialty: 'Project Management',
      location: 'Los Angeles, CA',
      lastActive: '1 day ago',
      skills: ['Project Management', 'Team Leadership'],
      projects: 3,
      tasks: 35,
      avatar: 'AM',
      avatarColor: 'bg-cyan-500',
      status: 'accepted',
      accessType: 'read',
      projectName: 'Protein Analysis Study'
    },
    {
      id: 8,
      name: 'Dr. Kevin Thompson',
      role: 'Laboratory Technician',
      specialty: 'Lab Operations',
      location: 'Chicago, IL',
      lastActive: '4 hours ago',
      skills: ['Lab Equipment', 'Quality Assurance'],
      projects: 2,
      tasks: 19,
      avatar: 'KT',
      avatarColor: 'bg-teal-500',
      status: 'pending',
      accessType: 'write',
      projectName: 'Genomics Research'
    },
    {
      id: 9,
      name: 'Dr. Rachel Green',
      role: 'Biostatistician',
      specialty: 'Statistics',
      location: 'Philadelphia, PA',
      lastActive: '2 hours ago',
      skills: ['Biostatistics', 'Data Visualization'],
      projects: 5,
      tasks: 41,
      avatar: 'RG',
      avatarColor: 'bg-lime-500',
      status: 'accepted',
      accessType: 'write',
      projectName: 'Cell Culture Optimization'
    },
    {
      id: 10,
      name: 'Dr. Mark Wilson',
      role: 'Research Assistant',
      specialty: 'Molecular Biology',
      location: 'Denver, CO',
      lastActive: '6 hours ago',
      skills: ['PCR', 'DNA Sequencing'],
      projects: 2,
      tasks: 14,
      avatar: 'MW',
      avatarColor: 'bg-orange-500',
      status: 'pending',
      accessType: 'read',
      projectName: 'Protein Analysis Study'
    }
  ];

  // Project options for invite modal
  const projectOptions = [
    { id: 1, name: 'Protein Analysis Study' },
    { id: 2, name: 'Genomics Research' },
    { id: 3, name: 'Cell Culture Optimization' }
  ];

  // Role options for invite modal
  const roleOptions = [
    { id: 'write', name: 'Write Access' },
    { id: 'read', name: 'Read Access' }
  ];

  // Filter team members based on search and filters
  const filteredMembers = teamMembers.filter(member => {
    // Search term filter
    const matchesSearch = searchTerm === '' || 
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // Status filter
    const matchesStatus = statusFilter === 'all' || 
      member.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMembers = filteredMembers.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const handleInviteSubmit = (e) => {
    e.preventDefault();
    // Handle invite submission
    console.log('Invite submitted:', inviteForm);
    setShowInviteModal(false);
    setInviteForm({ fullName: '', email: '', role: '', project: '' });
  };

  const renderStatsCards = () => (
    <div className="mb-6 sm:mb-8">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
        <div className="mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">Team Overview</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">Key metrics and team performance</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Team Members Card */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium">+2</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2">{teamOverview.teamMembers}</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium text-xs sm:text-sm mb-1">Team Members</div>
            <div className="text-slate-500 dark:text-slate-400 text-xs">Total researchers</div>
          </div>

          {/* Online Now Card */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-50 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium">50%</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2">{teamOverview.onlineNow}</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium text-xs sm:text-sm mb-1">Online Now</div>
            <div className="text-slate-500 dark:text-slate-400 text-xs">Currently active</div>
          </div>

          {/* Active Projects Card */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-50 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium">+5</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2">{teamOverview.activeProjects}</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium text-xs sm:text-sm mb-1">Active Projects</div>
            <div className="text-slate-500 dark:text-slate-400 text-xs">Across all members</div>
          </div>

          {/* Completed Tasks Card */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-green-600 dark:text-green-400 text-xs sm:text-sm font-medium">+12</span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2">{teamOverview.completedTasks}</div>
            <div className="text-slate-600 dark:text-slate-300 font-medium text-xs sm:text-sm mb-1">Completed Tasks</div>
            <div className="text-slate-500 dark:text-slate-400 text-xs">This month</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6 lg:py-8">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">My Team</h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium mt-2">
            Manage your research team and collaborate effectively
          </p>
        </div>

      {/* Stats Cards */}
      {renderStatsCards()}

        {/* Team Members Section */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-700">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 sm:mb-6 gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">Team Members</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredMembers.length)} of {filteredMembers.length} researchers
                {filteredMembers.length !== teamOverview.teamMembers && (
                  <span className="text-slate-400"> (filtered from {teamOverview.teamMembers})</span>
                )}
              </p>
            </div>
            
            {/* Search and Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search team members..."
                  className="pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
              >
                <option value="all">All Members</option>
                <option value="accepted">Accepted</option>
                <option value="pending">Pending</option>
              </select>
              
              <button
                onClick={() => setShowInviteModal(true)}
                className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                <UserPlus className="w-4 h-4" />
                <span>Invite Member</span>
              </button>
            </div>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {currentMembers.length > 0 ? currentMembers.map((member, index) => (
              <div
                key={member.id}
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden h-[320px] sm:h-[380px] flex flex-col"
              >
              {/* Colored Strip at Top */}
              <div className={`h-3 w-full ${
                member.status === 'accepted' 
                  ? 'bg-gradient-to-r from-green-400 to-blue-500' 
                  : index % 4 === 0
                    ? 'bg-gradient-to-r from-blue-400 to-indigo-500'
                    : index % 4 === 1
                      ? 'bg-gradient-to-r from-purple-400 to-pink-500'
                      : index % 4 === 2
                        ? 'bg-gradient-to-r from-orange-400 to-red-500'
                        : 'bg-gradient-to-r from-teal-400 to-cyan-500'
              }`}></div>
              
                <div className="p-4 sm:p-6 flex-1 flex flex-col">
                  {/* Member Header */}
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="relative">
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 ${member.avatarColor} rounded-xl flex items-center justify-center text-white font-bold text-sm sm:text-base`}>
                          {member.avatar}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 ${
                          member.status === 'accepted' ? 'bg-green-500' : 'bg-gray-400'
                        } rounded-full border-2 border-white dark:border-slate-800`}></div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 text-sm sm:text-base">
                          {member.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{member.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Member Details */}
                  <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                    <div className="flex items-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      <Building2 className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                      <span>{member.specialty}</span>
                    </div>
                    
                    <div className="flex items-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                      <span>{member.location}</span>
                    </div>
                    
                    <div className="flex items-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                      <span>Last active: {member.lastActive}</span>
                    </div>
                  </div>

                  {/* Expertise Tags */}
                  <div className="mb-3 sm:mb-4">
                    <div className="flex flex-wrap gap-1">
                      {member.skills.slice(0, 2).map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                      {member.skills.length > 2 && (
                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-medium">
                          +{member.skills.length - 2}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Member Stats */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6 pt-3 sm:pt-4 border-t border-slate-100 dark:border-slate-700">
                    <div className="text-center">
                      <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{member.projects}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{member.tasks}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Tasks</div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-auto">
                    <button 
                      className="w-full flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-xs sm:text-sm font-medium"
                      onClick={() => {
                        setSelectedMember(member);
                        setShowDetailModal(true);
                      }}
                    >
                      <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="col-span-full text-center py-8 sm:py-12">
                <Users className="w-12 h-12 sm:w-16 sm:h-16 text-slate-400 mx-auto mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">No Team Members Found</h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">No team members match your current search criteria.</p>
              </div>
            )}
          </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center mt-8">
            <div className="flex items-center space-x-1">
              {currentPage > 1 && (
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}
              
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium transition-colors ${
                      currentPage === pageNum
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              {currentPage < totalPages && (
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="w-8 h-8 flex items-center justify-center rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Invite Team Member</h2>
              <button
                className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                onClick={() => setShowInviteModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400"
                  placeholder="Enter full name"
                  value={inviteForm.fullName}
                  onChange={(e) => setInviteForm({ ...inviteForm, fullName: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400"
                  placeholder="Enter email address"
                  value={inviteForm.email}
                  onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Role Type
                </label>
                <select
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white"
                  value={inviteForm.role}
                  onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
                  required
                >
                  <option value="">Select role type</option>
                  {roleOptions.map((role) => (
                    <option key={role.id} value={role.id}>{role.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Project
                </label>
                <select
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white"
                  value={inviteForm.project}
                  onChange={(e) => setInviteForm({ ...inviteForm, project: e.target.value })}
                  required
                >
                  <option value="">Select project</option>
                  {projectOptions.map((project) => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  onClick={() => setShowInviteModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Send Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Detail Modal */}
      {showDetailModal && selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md z-10 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${selectedMember.avatarColor} flex items-center justify-center text-white font-medium`}>
                  {selectedMember.avatar}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedMember.name}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{selectedMember.role}</p>
                </div>
              </div>
              <button
                className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                onClick={() => setShowDetailModal(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Info Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">PROJECTS</div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white">{selectedMember.projects}</div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">TASKS</div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white">{selectedMember.tasks}</div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">ACCESS TYPE</div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white capitalize">{selectedMember.accessType}</div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">STATUS</div>
                  <div className="text-lg font-semibold text-green-600 dark:text-green-400 capitalize">Active</div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">EMAIL</div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">
                        {selectedMember.name.toLowerCase().replace(/\s+/g, '.')}@AxisOne.com
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                    <MapPin className="w-5 h-5 text-slate-400" />
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">LOCATION</div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">{selectedMember.location}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMember.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  Send Message
                </button>
                <button className="flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                  <Edit2 className="w-4 h-4" />
                  Edit Access
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

export default MyTeam;
