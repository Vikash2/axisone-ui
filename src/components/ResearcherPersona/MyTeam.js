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
  ChevronRight
} from 'lucide-react';

function MyTeam() {
  const [viewMode, setViewMode] = useState('card');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [accessFilter, setAccessFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6); // 6 items per page for consistent grid layout
  const [inviteForm, setInviteForm] = useState({
    fullName: '',
    email: '',
    role: '',
    project: ''
  });

  // Mock data for team overview
  const teamOverview = {
    teamMembers: 10,
    writeAccess: 6,
    activeProjects: 21,
    readAccess: 4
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
      member.projectName.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Access type filter
    const matchesAccess = accessFilter === 'all' || 
      member.accessType === accessFilter;
    
    // Status filter
    const matchesStatus = statusFilter === 'all' || 
      member.status === statusFilter;
    
    return matchesSearch && matchesAccess && matchesStatus;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMembers = filteredMembers.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, accessFilter, statusFilter]);

  const handleInviteSubmit = (e) => {
    e.preventDefault();
    // Handle invite submission
    console.log('Invite submitted:', inviteForm);
    setShowInviteModal(false);
    setInviteForm({ fullName: '', email: '', role: '', project: '' });
  };

  const renderStatsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Team Members Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <Users className="w-7 h-7 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+2</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{teamOverview.teamMembers}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Team Members</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Total researchers</p>
          </div>
        </div>
      </div>

      {/* Write Access Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-emerald-500/20 dark:from-green-500/30 dark:to-emerald-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <Edit2 className="w-7 h-7 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+2</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{teamOverview.writeAccess}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Write Access</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Total members</p>
          </div>
        </div>
      </div>

      {/* Active Projects Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-amber-500/20 to-orange-500/20 dark:from-amber-500/30 dark:to-orange-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <TrendingUp className="w-7 h-7 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-amber-600 dark:text-amber-400 text-sm font-medium bg-amber-100/50 dark:bg-amber-900/30 px-3 py-1 rounded-full">+5</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{teamOverview.activeProjects}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">Active Projects</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">All members</p>
          </div>
        </div>
      </div>

      {/* Read Access Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 dark:from-purple-500/30 dark:to-pink-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <Eye className="w-7 h-7 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-amber-600 dark:text-amber-400 text-sm font-medium bg-amber-100/50 dark:bg-amber-900/30 px-3 py-1 rounded-full">+1</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{teamOverview.readAccess}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Read Access</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Total members</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">My Team</h1>
        <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">
          Manage your research team and collaborate effectively
        </p>
      </div>

      {/* Stats Cards */}
      {renderStatsCards()}

      {/* Team Members Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Team Members
                  <span className="block text-sm font-normal text-slate-500 dark:text-slate-400 mt-1">
                    Showing {startIndex + 1}-{Math.min(endIndex, filteredMembers.length)} of {filteredMembers.length} researchers
                    {filteredMembers.length !== teamOverview.teamMembers && (
                      <span className="text-slate-400"> (filtered from {teamOverview.teamMembers})</span>
                    )}
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-4">
                {/* View Toggle */}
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

                {/* Invite Button */}
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  onClick={() => setShowInviteModal(true)}
                >
                  <UserPlus className="w-4 h-4" />
                  Invite Member
                </button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              {/* Search */}
              <div className="relative w-full sm:max-w-xs">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Search className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by name or project..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              {/* Access Type Filter */}
              <div className="w-full sm:w-auto">
                <select 
                  value={accessFilter}
                  onChange={e => setAccessFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="all">All Access Types</option>
                  <option value="write">Write Access</option>
                  <option value="read">Read Access</option>
                </select>
              </div>

              {/* Status Filter */}
              <div className="w-full sm:w-auto">
                <select 
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="all">All Statuses</option>
                  <option value="accepted">Accepted</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members Grid/List */}
        <div className="p-6">
          {viewMode === 'card' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentMembers.length > 0 ? currentMembers.map((member) => (
                <div 
                  key={member.id}
                  className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-6 hover:shadow-2xl hover:scale-[1.02] hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-300 hover:translate-y-[-4px] group h-[320px] flex flex-col cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full ${member.avatarColor} flex items-center justify-center text-white font-medium group-hover:scale-110 transition-transform duration-300`}>
                        {member.avatar}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{member.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{member.role}</p>
                      </div>
                    </div>
                    {member.status === 'accepted' && (
                      <div className="flex items-center bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs px-2.5 py-1 rounded-full group-hover:scale-105 transition-transform duration-300">
                        <CheckCircle className="w-3.5 h-3.5 mr-1" />
                        Verified
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                      <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                      {member.location}
                    </div>
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                      <Clock className="w-4 h-4 mr-2 text-slate-400" />
                      Last active: {member.lastActive}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">PROJECTS</div>
                      <div className="font-medium text-slate-900 dark:text-white">{member.projects}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">TASKS</div>
                      <div className="font-medium text-slate-900 dark:text-white">{member.tasks}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">ACCESS</div>
                      <div className="font-medium text-slate-900 dark:text-white capitalize">{member.accessType}</div>
                    </div>
                  </div>

                  <div className="flex justify-between space-x-4 mt-auto">
                    <button
                      className="flex-1 bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                      onClick={() => {
                        setSelectedMember(member);
                        setShowDetailModal(true);
                      }}
                    >
                      <Eye className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      View Details
                    </button>
                  </div>
                </div>
              )) : (
                <div className="col-span-3 py-10 flex flex-col items-center justify-center text-center">
                  <Users className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
                  <h3 className="text-xl font-medium text-slate-700 dark:text-slate-300 mb-1">No team members found</h3>
                  <p className="text-slate-500 dark:text-slate-400">Try adjusting your filters or search term</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {currentMembers.length > 0 ? currentMembers.map((member) => (
                <div 
                  key={member.id}
                  className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-6 hover:shadow-2xl hover:scale-[1.01] hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-300 hover:translate-y-[-2px] group cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-full ${member.avatarColor} flex items-center justify-center text-white font-medium group-hover:scale-110 transition-transform duration-300`}>
                          {member.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{member.name}</h3>
                            {member.status === 'accepted' && (
                              <div className="flex items-center bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs px-2.5 py-1 rounded-full group-hover:scale-105 transition-transform duration-300">
                                <CheckCircle className="w-3.5 h-3.5 mr-1" />
                                Verified
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{member.role}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">LOCATION</div>
                          <div className="font-medium text-slate-900 dark:text-white">{member.location}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">PROJECTS</div>
                          <div className="font-medium text-slate-900 dark:text-white">{member.projects}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">TASKS</div>
                          <div className="font-medium text-slate-900 dark:text-white">{member.tasks}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">ACCESS</div>
                          <div className="font-medium text-slate-900 dark:text-white capitalize">{member.accessType}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col md:w-48 justify-center">
                      <button
                        className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                        onClick={() => {
                          setSelectedMember(member);
                          setShowDetailModal(true);
                        }}
                      >
                        <Eye className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="py-10 flex flex-col items-center justify-center text-center">
                  <Users className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
                  <h3 className="text-xl font-medium text-slate-700 dark:text-slate-300 mb-1">No team members found</h3>
                  <p className="text-slate-500 dark:text-slate-400">Try adjusting your filters or search term</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6 px-6 py-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
            <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
              <span>
                Page {currentPage} of {totalPages}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                  currentPage === 1
                    ? 'text-slate-400 dark:text-slate-500 cursor-not-allowed'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Page Numbers */}
              <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                  // Show first page, last page, current page, and pages around current
                  const showPage = 
                    pageNum === 1 || 
                    pageNum === totalPages || 
                    Math.abs(pageNum - currentPage) <= 1;
                  
                  if (!showPage && pageNum === 2 && currentPage > 4) {
                    return <span key="start-ellipsis" className="px-2 text-slate-400">...</span>;
                  }
                  
                  if (!showPage && pageNum === totalPages - 1 && currentPage < totalPages - 3) {
                    return <span key="end-ellipsis" className="px-2 text-slate-400">...</span>;
                  }
                  
                  if (!showPage) return null;

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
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
                className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                  currentPage === totalPages
                    ? 'text-slate-400 dark:text-slate-500 cursor-not-allowed'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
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

              {/* Trust Badges */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Verification & Trust</h3>
                <div className="flex gap-3">
                  <div className="bg-white dark:bg-slate-800 px-3 py-2 rounded-full shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center transition-transform hover:scale-105">
                    <div className="text-green-500 flex items-center text-xs font-medium">
                      <CheckCircle className="w-4 h-4 mr-1.5" />
                      <span>Verified</span>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-800 px-3 py-2 rounded-full shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center transition-transform hover:scale-105">
                    <div className="text-blue-500 flex items-center text-xs font-medium">
                      <Shield className="w-4 h-4 mr-1.5" />
                      <span>Secure</span>
                    </div>
                  </div>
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
  );
}

export default MyTeam;