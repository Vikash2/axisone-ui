import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Bell,
  ChevronDown,
  LogOut,
  Settings,
  User,
  CheckCircle,
  Shield,
  Users,
  Building2,
  Target,
  BarChart3,
  Plus,
  Download,
  Edit,
  Ban,
  Trash2,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  MapPin,
  Save,
  TrendingUp,
  DollarSign,
  Activity,
  BarChart
} from 'lucide-react';
import DarkModeToggle from '../DarkModeToggle';

function AdminPanel({ darkMode, setDarkMode }) {
  const [activeTab, setActiveTab] = useState('User Management');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All Users');
  const [selectedLabFilter, setSelectedLabFilter] = useState('All Labs');
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedLabs, setSelectedLabs] = useState([]);
  const [selectAllLabs, setSelectAllLabs] = useState(false);
  const [labsPerPage] = useState(6);
  const [currentLabPage, setCurrentLabPage] = useState(1);
  
  // System Settings state
  const [maxFileUploadSize, setMaxFileUploadSize] = useState(100);
  const [require2FA, setRequire2FA] = useState(true);
  const [emailNotificationFrequency, setEmailNotificationFrequency] = useState('daily');
  
  const notificationRef = useRef(null);
  const userDropdownRef = useRef(null);
  const filterDropdownRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
      if (filterDropdownRef.current && !filterDropdownRef.current.contains(event.target)) {
        setFilterDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Open modal function
  const openModal = (type, user) => {
    setModalType(type);
    setSelectedUser(user);
    setModalOpen(true);
  };

  // Close modal function
  const closeModal = () => {
    setModalOpen(false);
    setModalType('');
    setSelectedUser(null);
  };

  // Get modal content based on type
  const getModalContent = () => {
    if (!selectedUser) return null;
    
    // Check if it's a laboratory item
    const isLab = selectedUser.specializations !== undefined;
    const entityType = isLab ? 'Laboratory' : 'User';
    
    switch (modalType) {
      case 'edit':
        return {
          title: `Edit ${selectedUser.name}`,
          message: 'Edit the details for this item.',
          primaryButton: 'Save Changes',
          primaryColor: 'bg-blue-600 hover:bg-blue-700'
        };
      case 'verify':
        return {
          title: `Verify ${selectedUser.name}`,
          message: `Are you sure you want to verify this ${entityType.toLowerCase()}? This will grant them full platform access.`,
          primaryButton: `Verify ${entityType}`,
          primaryColor: 'bg-green-600 hover:bg-green-700'
        };
      case 'suspend':
        return {
          title: `Suspend ${selectedUser.name}`,
          message: `Are you sure you want to suspend this ${entityType.toLowerCase()}? They will lose access to the platform.`,
          primaryButton: `Suspend ${entityType}`,
          primaryColor: 'bg-orange-600 hover:bg-orange-700'
        };
      case 'reject':
        return {
          title: `Reject ${selectedUser.name}`,
          message: `Are you sure you want to reject this ${entityType.toLowerCase()}? This action cannot be undone.`,
          primaryButton: `Reject ${entityType}`,
          primaryColor: 'bg-red-600 hover:bg-red-700'
        };
      case 'delete':
        return {
          title: `Delete ${selectedUser.name}`,
          message: `Are you sure you want to delete this ${entityType.toLowerCase()}? This action cannot be undone.`,
          primaryButton: `Delete ${entityType}`,
          primaryColor: 'bg-red-600 hover:bg-red-700'
        };
      default:
        return null;
    }
  };

  // Tab configuration
  const tabs = [
    { name: 'User Management', icon: Users },
    { name: 'Laboratory Management', icon: Building2 },
    { name: 'Project Oversight', icon: Target },
    { name: 'System Settings', icon: Settings },
    { name: 'Platform Analytics', icon: BarChart3 }
  ];

  // Mock laboratory data
  const laboratories = [
    {
      id: 1,
      name: 'Stanford Genomics Institute',
      location: 'Stanford, CA',
      rating: 4.9,
      status: 'verified',
      specializations: ['Genomics', 'Bioinformatics', 'Precision Medicine'],
      activeProjects: 89,
      revenue: '$2.4M',
      joined: 'Jan 2020',
      lastAudit: 'Dec 2024',
      avatar: 'SGI',
      avatarColor: 'bg-blue-600'
    },
    {
      id: 2,
      name: 'MIT Proteomics Core',
      location: 'Cambridge, MA',
      rating: 4.8,
      status: 'verified',
      specializations: ['Mass Spectrometry', 'Proteomics', 'Structural Biology'],
      activeProjects: 42,
      revenue: '$1.8M',
      joined: 'Mar 2021',
      lastAudit: 'Nov 2024',
      avatar: 'MPC',
      avatarColor: 'bg-green-600'
    },
    {
      id: 3,
      name: 'BioAnalytics Lab',
      location: 'Austin, TX',
      rating: 0,
      status: 'pending',
      specializations: ['Biochemistry', 'Drug Testing'],
      activeProjects: 0,
      revenue: '$0',
      joined: 'Jan 2025',
      lastAudit: 'Pending',
      avatar: 'BAL',
      avatarColor: 'bg-yellow-600'
    },
    {
      id: 4,
      name: 'Harvard Cell Biology Center',
      location: 'Boston, MA',
      rating: 4.7,
      status: 'verified',
      specializations: ['Cell Biology', 'Molecular Biology', 'Genetics'],
      activeProjects: 67,
      revenue: '$3.1M',
      joined: 'Jun 2019',
      lastAudit: 'Oct 2024',
      avatar: 'HCBC',
      avatarColor: 'bg-purple-600'
    },
    {
      id: 5,
      name: 'CalTech Materials Lab',
      location: 'Pasadena, CA',
      rating: 4.6,
      status: 'suspended',
      specializations: ['Materials Science', 'Nanotechnology'],
      activeProjects: 23,
      revenue: '$900K',
      joined: 'Feb 2021',
      lastAudit: 'Sep 2024',
      avatar: 'CML',
      avatarColor: 'bg-red-600'
    },
    {
      id: 6,
      name: 'Oxford Drug Discovery',
      location: 'Oxford, UK',
      rating: 4.9,
      status: 'verified',
      specializations: ['Drug Discovery', 'Pharmacology', 'Medicinal Chemistry'],
      activeProjects: 78,
      revenue: '$2.7M',
      joined: 'Aug 2020',
      lastAudit: 'Dec 2024',
      avatar: 'ODD',
      avatarColor: 'bg-indigo-600'
    },
    {
      id: 7,
      name: 'Tokyo Bioinformatics Institute',
      location: 'Tokyo, JP',
      rating: 4.5,
      status: 'rejected',
      specializations: ['Bioinformatics', 'Data Analysis'],
      activeProjects: 0,
      revenue: '$0',
      joined: 'Nov 2024',
      lastAudit: 'Rejected',
      avatar: 'TBI',
      avatarColor: 'bg-gray-600'
    },
    {
      id: 8,
      name: 'Swiss Pharmaceutical Research',
      location: 'Basel, CH',
      rating: 4.8,
      status: 'verified',
      specializations: ['Pharmaceutical Research', 'Clinical Trials'],
      activeProjects: 56,
      revenue: '$4.2M',
      joined: 'May 2018',
      lastAudit: 'Nov 2024',
      avatar: 'SPR',
      avatarColor: 'bg-blue-700'
    },
    {
      id: 9,
      name: 'Berlin Synthetic Biology Lab',
      location: 'Berlin, DE',
      rating: 4.4,
      status: 'pending',
      specializations: ['Synthetic Biology', 'Biotechnology'],
      activeProjects: 15,
      revenue: '$600K',
      joined: 'Dec 2024',
      lastAudit: 'Pending',
      avatar: 'BSBL',
      avatarColor: 'bg-pink-600'
    },
    {
      id: 10,
      name: 'Australian Marine Research',
      location: 'Sydney, AU',
      rating: 4.6,
      status: 'verified',
      specializations: ['Marine Biology', 'Environmental Science'],
      activeProjects: 34,
      revenue: '$1.2M',
      joined: 'Apr 2022',
      lastAudit: 'Oct 2024',
      avatar: 'AMR',
      avatarColor: 'bg-teal-600'
    },
    {
      id: 11,
      name: 'Canadian AI Research Hub',
      location: 'Toronto, CA',
      rating: 4.7,
      status: 'verified',
      specializations: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
      activeProjects: 45,
      revenue: '$1.9M',
      joined: 'Jul 2021',
      lastAudit: 'Dec 2024',
      avatar: 'CAIRH',
      avatarColor: 'bg-cyan-600'
    },
    {
      id: 12,
      name: 'Nordic Genetics Center',
      location: 'Stockholm, SE',
      rating: 4.5,
      status: 'verified',
      specializations: ['Population Genetics', 'Genomic Medicine'],
      activeProjects: 38,
      revenue: '$1.5M',
      joined: 'Oct 2020',
      lastAudit: 'Nov 2024',
      avatar: 'NGC',
      avatarColor: 'bg-emerald-600'
    }
  ];

  // Platform Analytics Metrics
  const analyticsMetrics = [
    {
      title: 'User Growth',
      value: '+18.5%',
      subtitle: 'This month',
      color: 'blue',
      icon: TrendingUp
    },
    {
      title: 'Revenue',
      value: '$2.4M',
      subtitle: 'This quarter',
      color: 'green',
      icon: DollarSign
    },
    {
      title: 'Engagement',
      value: '87.3%',
      subtitle: 'Daily active users',
      color: 'purple',
      icon: Activity
    },
    {
      title: 'Satisfaction',
      value: '4.8/5',
      subtitle: 'User rating',
      color: 'orange',
      icon: Star
    }
  ];

  // Mock user data
  const users = [
    {
      id: 1,
      name: 'Dr. Richardson',
      email: 'richardson@stanford.edu',
      organization: 'Stanford Research Institute',
      role: 'researcher',
      status: 'active',
      projects: 24,
      lastActive: '2 hours ago',
      avatar: 'DR',
      avatarColor: 'bg-blue-600'
    },
    {
      id: 2,
      name: 'Dr. Sarah Chen',
      email: 'sarah.chen@mit.edu',
      organization: 'MIT Research Lab',
      role: 'collaborator',
      status: 'active',
      projects: 12,
      lastActive: '1 day ago',
      avatar: 'DSC',
      avatarColor: 'bg-blue-600'
    },
    {
      id: 3,
      name: 'Dr. Michael Rodriguez',
      email: 'michael.r@harvard.edu',
      organization: 'Harvard Medical School',
      role: 'researcher',
      status: 'inactive',
      projects: 8,
      lastActive: '3 hours ago',
      avatar: 'MR',
      avatarColor: 'bg-blue-600'
    },
    {
      id: 4,
      name: 'Dr. Emily Thompson',
      email: 'emily.thompson@caltech.edu',
      organization: 'Caltech Institute',
      role: 'lab_owner',
      status: 'active',
      projects: 18,
      lastActive: '30 minutes ago',
      avatar: 'ET',
      avatarColor: 'bg-purple-600'
    },
    {
      id: 5,
      name: 'Dr. James Wilson',
      email: 'james.wilson@oxford.ac.uk',
      organization: 'Oxford University',
      role: 'researcher',
      status: 'suspended',
      projects: 6,
      lastActive: '5 days ago',
      avatar: 'JW',
      avatarColor: 'bg-red-600'
    },
    {
      id: 6,
      name: 'Dr. Maria Garcia',
      email: 'maria.garcia@barcelona.edu',
      organization: 'University of Barcelona',
      role: 'collaborator',
      status: 'pending',
      projects: 0,
      lastActive: 'Never',
      avatar: 'MG',
      avatarColor: 'bg-yellow-600'
    },
    {
      id: 7,
      name: 'Dr. David Kim',
      email: 'david.kim@seoul.ac.kr',
      organization: 'Seoul National University',
      role: 'researcher',
      status: 'active',
      projects: 15,
      lastActive: '4 hours ago',
      avatar: 'DK',
      avatarColor: 'bg-green-600'
    },
    {
      id: 8,
      name: 'Dr. Anna Petrov',
      email: 'anna.petrov@moscow.ru',
      organization: 'Moscow State University',
      role: 'lab_owner',
      status: 'active',
      projects: 22,
      lastActive: '1 hour ago',
      avatar: 'AP',
      avatarColor: 'bg-indigo-600'
    },
    {
      id: 9,
      name: 'Dr. John Smith',
      email: 'john.smith@cambridge.ac.uk',
      organization: 'University of Cambridge',
      role: 'collaborator',
      status: 'inactive',
      projects: 9,
      lastActive: '2 days ago',
      avatar: 'JS',
      avatarColor: 'bg-gray-600'
    },
    {
      id: 10,
      name: 'Dr. Lisa Anderson',
      email: 'lisa.anderson@yale.edu',
      organization: 'Yale University',
      role: 'researcher',
      status: 'active',
      projects: 13,
      lastActive: '6 hours ago',
      avatar: 'LA',
      avatarColor: 'bg-pink-600'
    }
  ];

  // Mock notifications
  const notifications = [
    { id: 1, title: 'System maintenance scheduled', time: '5 min ago', type: 'warning' },
    { id: 2, title: 'New security update available', time: '1 hour ago', type: 'info' }
  ];

  const getRoleBadge = (role) => {
    const styles = {
      researcher: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      collaborator: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      lab_owner: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      admin: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    };
    
    const displayName = role === 'lab_owner' ? 'lab owner' : role;
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[role] || styles.researcher}`}>
        {displayName}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    const getStatusStyles = (status) => {
      switch (status) {
        case 'active':
          return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
        case 'pending':
          return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'suspended':
          return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
        case 'inactive':
        default:
          return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400';
      }
    };

    return (
      <div className="flex items-center">
        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${getStatusStyles(status)}`}>
          {status === 'active' && <CheckCircle className="w-3 h-3 mr-1" />}
          {status}
        </span>
      </div>
    );
  };

  // Pagination calculations
  const totalUsers = users.length;
  const totalPages = Math.ceil(totalUsers / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  // Pagination functions
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Checkbox selection functions
  const handleSelectAll = () => {
    const currentPageUserIds = currentUsers.map(user => user.id);
    const currentPageSelected = currentPageUserIds.filter(id => selectedUsers.includes(id));
    
    if (currentPageSelected.length === currentPageUserIds.length) {
      // Deselect all current page users
      setSelectedUsers(selectedUsers.filter(id => !currentPageUserIds.includes(id)));
    } else {
      // Select all current page users
      const newSelected = [...selectedUsers];
      currentPageUserIds.forEach(id => {
        if (!newSelected.includes(id)) {
          newSelected.push(id);
        }
      });
      setSelectedUsers(newSelected);
    }
  };

  const handleSelectUser = (userId) => {
    if (selectedUsers.includes(userId)) {
      setSelectedUsers(selectedUsers.filter(id => id !== userId));
    } else {
      setSelectedUsers([...selectedUsers, userId]);
    }
  };

  // Update selectAll when currentUsers or selectedUsers change
  useEffect(() => {
    const currentPageUserIds = currentUsers.map(user => user.id);
    const currentPageSelected = currentPageUserIds.filter(id => selectedUsers.includes(id));
    
    if (currentPageUserIds.length > 0 && currentPageSelected.length === currentPageUserIds.length) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  }, [currentUsers, selectedUsers]);

  // Laboratory pagination calculations
  const totalLabs = laboratories.length;
  const totalLabPages = Math.ceil(totalLabs / labsPerPage);
  const indexOfLastLab = currentLabPage * labsPerPage;
  const indexOfFirstLab = indexOfLastLab - labsPerPage;
  const currentLabs = laboratories.slice(indexOfFirstLab, indexOfLastLab);

  // Laboratory pagination functions
  const nextLabPage = () => {
    if (currentLabPage < totalLabPages) {
      setCurrentLabPage(currentLabPage + 1);
    }
  };

  const prevLabPage = () => {
    if (currentLabPage > 1) {
      setCurrentLabPage(currentLabPage - 1);
    }
  };

  const goToLabPage = (pageNumber) => {
    setCurrentLabPage(pageNumber);
  };

  // Laboratory checkbox selection functions
  const handleSelectAllLabs = () => {
    const currentPageLabIds = currentLabs.map(lab => lab.id);
    const currentPageSelected = currentPageLabIds.filter(id => selectedLabs.includes(id));
    
    if (currentPageSelected.length === currentPageLabIds.length) {
      // Deselect all current page labs
      setSelectedLabs(selectedLabs.filter(id => !currentPageLabIds.includes(id)));
    } else {
      // Select all current page labs
      const newSelected = [...selectedLabs];
      currentPageLabIds.forEach(id => {
        if (!newSelected.includes(id)) {
          newSelected.push(id);
        }
      });
      setSelectedLabs(newSelected);
    }
  };

  const handleSelectLab = (labId) => {
    if (selectedLabs.includes(labId)) {
      setSelectedLabs(selectedLabs.filter(id => id !== labId));
    } else {
      setSelectedLabs([...selectedLabs, labId]);
    }
  };

  // Update selectAllLabs when currentLabs or selectedLabs change
  useEffect(() => {
    const currentPageLabIds = currentLabs.map(lab => lab.id);
    const currentPageSelected = currentPageLabIds.filter(id => selectedLabs.includes(id));
    
    if (currentPageLabIds.length > 0 && currentPageSelected.length === currentPageLabIds.length) {
      setSelectAllLabs(true);
    } else {
      setSelectAllLabs(false);
    }
  }, [currentLabs, selectedLabs]);

  // Laboratory Card Component
  const LaboratoryCard = ({ lab }) => {
    const getStatusBadge = (status) => {
      const styles = {
        verified: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
        pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
        suspended: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
        rejected: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
      };
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
          {status}
        </span>
      );
    };

    const getActionButtons = (status) => {
      if (status === 'pending' || status === 'rejected') {
        return (
          <div className="flex items-center justify-between">
            <button 
              onClick={() => openModal('reject', lab)}
              className="flex items-center space-x-2 px-4 py-2 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <Ban className="w-4 h-4" />
              <span>Reject</span>
            </button>
            <button 
              onClick={() => openModal('verify', lab)}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Verify</span>
            </button>
          </div>
        );
      } else {
        return (
          <div className="flex items-center justify-between">
            <button 
              onClick={() => openModal('edit', lab)}
              className="flex items-center space-x-2 px-4 py-2 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <Edit className="w-4 h-4" />
              <span>Edit</span>
            </button>
            <button 
              onClick={() => openModal('suspend', lab)}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              <Ban className="w-4 h-4" />
              <span>Suspend</span>
            </button>
          </div>
        );
      }
    };

    // Limit specializations to show only first 2 and count the rest
    const maxVisible = 2;
    const visibleSpecs = lab.specializations.slice(0, maxVisible);
    const remainingCount = lab.specializations.length - maxVisible;

    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] relative flex flex-col h-full">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate pr-2">{lab.name}</h3>
            {getStatusBadge(lab.status)}
          </div>
          
          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-3">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{lab.location}</span>
          </div>

          {/* Specializations - Limited to one row */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {visibleSpecs.map((spec, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs font-medium"
                >
                  {spec}
                </span>
              ))}
              {remainingCount > 0 && (
                <span className="px-2 py-1 bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 rounded-full text-xs font-medium">
                  +{remainingCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Stats - Flexible content area */}
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm flex-grow">
          <div>
            <span className="text-slate-500 dark:text-slate-400">Active Projects:</span>
            <span className="font-semibold text-slate-900 dark:text-white ml-1">{lab.activeProjects}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Revenue:</span>
            <span className="font-semibold text-slate-900 dark:text-white ml-1">{lab.revenue}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Joined:</span>
            <span className="font-semibold text-slate-900 dark:text-white ml-1">{lab.joined}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Last Audit:</span>
            <span className="font-semibold text-slate-900 dark:text-white ml-1">{lab.lastAudit}</span>
          </div>
        </div>

        {/* Actions - Always at bottom */}
        <div className="mt-auto">
          {getActionButtons(lab.status)}
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50/50 via-white to-blue-50/30 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-800/30">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200/50 dark:border-slate-800/50 flex flex-col h-screen sticky top-0 overflow-hidden">
        {/* Logo and Brand */}
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white">AxisOne</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 -mt-0.5">Research Platform</p>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <nav className="space-y-1">
            <Link to="/admin-dashboard">
              <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white">
                <BarChart3 className="w-5 h-5" />
                <span>Dashboard</span>
              </button>
            </Link>
            
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-300 border border-blue-200/50 dark:border-blue-500/30">
              <Settings className="w-5 h-5 text-blue-600 dark:text-blue-300" />
              <span>Admin Panel</span>
              <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-300 rounded-full"></div>
            </button>
            
            <Link to="/security-compliance">
              <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white">
                <Shield className="w-5 h-5" />
                <span>Security & Compliance</span>
              </button>
            </Link>
          </nav>
        </div>

        {/* Trust Icons - As per .cursorrules */}
        <div className="px-3 py-3 border-t border-slate-200/50 dark:border-slate-800/50">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <div className="bg-green-50 dark:bg-green-500/20 px-2 py-1 rounded-lg flex items-center">
              <CheckCircle className="w-3 h-3 text-green-600 dark:text-green-300 mr-1" />
              <span className="text-xs font-medium text-green-600 dark:text-green-300">Verified</span>
            </div>
            <div className="bg-blue-50 dark:bg-blue-500/20 px-2 py-1 rounded-lg flex items-center">
              <Shield className="w-3 h-3 text-blue-600 dark:text-blue-300 mr-1" />
              <span className="text-xs font-medium text-blue-600 dark:text-blue-300">Secure</span>
            </div>
          </div>

          {/* Logout Button */}
          <button className="w-full flex items-center justify-center space-x-2 px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-700/50 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-all duration-200 text-sm">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header - Only on the right side */}
        <header className="fixed top-0 left-64 right-0 z-50 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm">
          <div className="px-6 h-16 flex items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-96">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              </div>
              <input
                type="search"
                placeholder="Search across your research ecosystem..."
                className="w-full py-2.5 pl-10 pr-4 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
              />
            </div>
            
            {/* Right Side Controls */}
            <div className="flex items-center space-x-3">
              {/* Theme Toggle */}
              <DarkModeToggle onThemeChange={(isDark) => {
                if (setDarkMode) setDarkMode(isDark);
              }} />
              
              {/* Notifications */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="w-9 h-9 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors relative"
                >
                  <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-medium">
                    2
                  </span>
                </button>
                
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                      <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                      <button className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300">Mark all as read</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map(notification => (
                        <div 
                          key={notification.id} 
                          className="p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer"
                        >
                          <div className="flex justify-between mb-1">
                            <h4 className="font-medium text-sm text-slate-900 dark:text-white">{notification.title}</h4>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{notification.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* User Profile */}
              <div className="relative" ref={userDropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-700 rounded-lg pl-2 pr-3 py-2 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                    DR
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">Dr. Richardson</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">Principal Researcher</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                </button>
                
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold shadow-sm">
                          DR
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Dr. Richardson</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">richardson@axisone.research</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-2">
                      <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                        <User className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span className="text-sm text-slate-700 dark:text-slate-200">My Profile</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                        <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span className="text-sm text-slate-700 dark:text-slate-200">Account Settings</span>
                      </button>
                    </div>
                    <div className="p-2 border-t border-slate-200 dark:border-slate-700">
                      <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors text-red-600 dark:text-red-400">
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content Area - Added padding-top for fixed header */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-50/30 to-blue-50/20 dark:from-gray-900/30 dark:to-gray-800/20 pt-16">
          <div className="p-6 max-w-7xl mx-auto">
            {/* White Background Wrapper */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 p-8">
            {/* Tabs */}
            <div className="mb-8">
              <div className="bg-slate-100 dark:bg-slate-700 rounded-xl p-1 flex w-full">
                {tabs.map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.name
                        ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* User Management Content */}
            {activeTab === 'User Management' && (
              <div>
                {/* Page Header */}
                <div className="mb-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">User Management</h1>
                      <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">Manage platform users and permissions</p>
                    </div>
                    {/* Add User and Export Buttons */}
                    <div className="flex items-center space-x-3">
                      <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                        <Plus className="w-4 h-4" />
                        <span>Add User</span>
                      </button>
                      <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <Download className="w-4 h-4" />
                        <span>Export</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      {/* Search */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search users..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors w-64"
                        />
                      </div>

                      {/* Filter Dropdown */}
                      <div ref={filterDropdownRef} className="relative">
                        <button
                          onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
                          className="flex items-center space-x-2 px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
                        >
                          <span>{selectedFilter}</span>
                          <ChevronDown className="w-4 h-4" />
                        </button>

                        {filterDropdownOpen && (
                          <div className="absolute top-full left-0 mt-2 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-10">
                            <div className="py-1">
                              {['All Users', 'Active', 'Pending', 'Suspended', 'Researchers', 'Collaborators', 'Lab Owners'].map((filter) => (
                                <button
                                  key={filter}
                                  onClick={() => {
                                    setSelectedFilter(filter);
                                    setFilterDropdownOpen(false);
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                  {filter}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Conditional Action Buttons */}
                    {selectedUsers.length > 0 ? (
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                          {selectedUsers.length} user{selectedUsers.length > 1 ? 's' : ''} selected
                        </span>
                        <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
                          <CheckCircle className="w-4 h-4" />
                          <span>Activate</span>
                        </button>
                        <button className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors">
                          <Ban className="w-4 h-4" />
                          <span>Suspend</span>
                        </button>
                      </div>
                    ) : (
                      <div></div>
                    )}
                  </div>

                  {/* Users Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full table-fixed">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                          <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400 w-12">
                            <input 
                              type="checkbox" 
                              className="rounded" 
                              checked={selectAll}
                              onChange={handleSelectAll}
                            />
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400 w-80">User</th>
                          <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400 w-28">Role</th>
                          <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400 w-24">Status</th>
                          <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400 w-20">Projects</th>
                          <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400 w-32">Last Active</th>
                          <th className="text-left py-3 px-4 font-medium text-slate-600 dark:text-slate-400 w-24">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentUsers.map((user) => (
                          <tr key={user.id} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                            <td className="py-4 px-4">
                              <input 
                                type="checkbox" 
                                className="rounded" 
                                checked={selectedUsers.includes(user.id)}
                                onChange={() => handleSelectUser(user.id)}
                              />
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-3">
                                <div className={`w-10 h-10 ${user.avatarColor} rounded-lg flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}>
                                  {user.avatar}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="font-semibold text-slate-900 dark:text-white truncate">{user.name}</p>
                                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{user.organization}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              {getRoleBadge(user.role)}
                            </td>
                            <td className="py-4 px-4">
                              {getStatusBadge(user.status)}
                            </td>
                            <td className="py-4 px-4">
                              <span className="font-semibold text-slate-900 dark:text-white">{user.projects}</span>
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-slate-600 dark:text-slate-400 truncate block">{user.lastActive}</span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-2 justify-start">
                                <button 
                                  onClick={() => openModal('edit', user)}
                                  className="p-1 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors flex-shrink-0"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => openModal('suspend', user)}
                                  className="p-1 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-colors flex-shrink-0"
                                >
                                  <Ban className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => openModal('delete', user)}
                                  className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors flex-shrink-0"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-center mt-6">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      
                      {[...Array(totalPages)].map((_, index) => {
                        const pageNumber = index + 1;
                        return (
                          <button
                            key={pageNumber}
                            onClick={() => goToPage(pageNumber)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                              currentPage === pageNumber
                                ? 'bg-blue-600 text-white'
                                : 'border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                            }`}
                          >
                            {pageNumber}
                          </button>
                        );
                      })}
                      
                      <button
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Laboratory Management Content */}
            {activeTab === 'Laboratory Management' && (
              <div>
                {/* Page Header */}
                <div className="mb-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">Laboratory Management</h1>
                      <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">Manage laboratory partners and verification status</p>
                    </div>
                    {/* Add Laboratory and Export Buttons */}
                    <div className="flex items-center space-x-3">
                      <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                        <Plus className="w-4 h-4" />
                        <span>Add Laboratory</span>
                      </button>
                      <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <Download className="w-4 h-4" />
                        <span>Export</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      {/* Search */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search laboratories..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors w-64"
                        />
                      </div>

                      {/* Filter Dropdown */}
                      <div ref={filterDropdownRef} className="relative">
                        <button
                          onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
                          className="flex items-center space-x-2 px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
                        >
                          <span>{selectedLabFilter}</span>
                          <ChevronDown className="w-4 h-4" />
                        </button>

                        {filterDropdownOpen && (
                          <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-10">
                            <div className="py-1">
                              {['All Labs', 'Verified', 'Pending Verification', 'Suspended', 'Rejected'].map((filter) => (
                                <button
                                  key={filter}
                                  onClick={() => {
                                    setSelectedLabFilter(filter);
                                    setFilterDropdownOpen(false);
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                  {filter}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                    </div>

                    <div></div>
                  </div>

                  {/* Laboratory Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentLabs.map((lab) => (
                      <LaboratoryCard 
                        key={lab.id} 
                        lab={lab}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-center mt-6">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={prevLabPage}
                        disabled={currentLabPage === 1}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      
                      {[...Array(totalLabPages)].map((_, index) => {
                        const pageNumber = index + 1;
                        return (
                          <button
                            key={pageNumber}
                            onClick={() => goToLabPage(pageNumber)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                              currentLabPage === pageNumber
                                ? 'bg-blue-600 text-white'
                                : 'border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                            }`}
                          >
                            {pageNumber}
                          </button>
                        );
                      })}
                      
                      <button
                        onClick={nextLabPage}
                        disabled={currentLabPage === totalLabPages}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Project Oversight Tab */}
            {activeTab === 'Project Oversight' && (
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-12 shadow-lg text-center">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-6">
                    <Target className="w-8 h-8 text-slate-600 dark:text-slate-300" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Project Oversight</h2>
                  <p className="text-slate-600 dark:text-slate-400">Monitor all platform projects, resolve disputes, and ensure quality standards.</p>
                </div>
              </div>
            )}

            {/* System Settings Tab */}
            {activeTab === 'System Settings' && (
              <div className="space-y-6">
                {/* Header with Save Button */}
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">System Settings</h2>
                    <p className="text-slate-600 dark:text-slate-400">Configure platform-wide settings and preferences</p>
                  </div>
                  <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200">
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>

                {/* Settings Items */}
                <div className="space-y-6">
                  {/* Max File Upload Size */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Max File Upload Size</h3>
                          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded">Platform</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">Maximum file size allowed for uploads</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Last modified: 2 days ago by Admin</p>
                      </div>
                      <div className="ml-6">
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            value={maxFileUploadSize}
                            onChange={(e) => setMaxFileUploadSize(e.target.value)}
                            className="w-20 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <span className="text-slate-600 dark:text-slate-400 text-sm">MB</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Require 2FA for Lab Owners */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Require 2FA for Lab Owners</h3>
                          <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs font-medium rounded">Security</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">Force two-factor authentication for laboratory accounts</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Last modified: 1 week ago by Security Team</p>
                      </div>
                      <div className="ml-6">
                        <button
                          onClick={() => setRequire2FA(!require2FA)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                            require2FA ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              require2FA ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Email Notification Frequency */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Email Notification Frequency</h3>
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-medium rounded">Notifications</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-4">How often to send digest emails</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Last modified: 3 days ago by Admin</p>
                      </div>
                      <div className="ml-6">
                        <select
                          value={emailNotificationFrequency}
                          onChange={(e) => setEmailNotificationFrequency(e.target.value)}
                          className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[120px]"
                        >
                          <option value="immediate">Immediate</option>
                          <option value="hourly">Hourly</option>
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Platform Analytics Tab */}
            {activeTab === 'Platform Analytics' && (
              <div className="space-y-6">
                {/* Platform Analytics Cards */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Platform Analytics</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Detailed insights and reporting</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  {analyticsMetrics.map((metric, index) => (
                    <div key={index} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <metric.icon className={`w-8 h-8 ${
                          metric.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                          metric.color === 'green' ? 'text-green-600 dark:text-green-400' :
                          metric.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                          'text-orange-600 dark:text-orange-400'
                        }`} />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{metric.value}</h3>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{metric.title}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{metric.subtitle}</p>
                    </div>
                  ))}
                </div>

                {/* Usage Analytics Chart */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 transition-all duration-300 ease-in-out">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Usage Analytics</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Platform usage trends and patterns</p>
                    </div>
                  </div>
                  
                  {/* Chart placeholder */}
                  <div className="h-64 bg-slate-50 dark:bg-slate-700/50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                      <p className="text-slate-500 dark:text-slate-400 text-sm">Interactive charts coming soon</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Placeholder for other tabs */}
            {activeTab !== 'User Management' && activeTab !== 'Laboratory Management' && activeTab !== 'Project Oversight' && activeTab !== 'System Settings' && activeTab !== 'Platform Analytics' && (
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-12 shadow-lg text-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{activeTab}</h2>
                <p className="text-slate-600 dark:text-slate-400">This section is under development.</p>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-md mx-4">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {getModalContent()?.title}
              </h2>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6">
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                {getModalContent()?.message}
              </p>
              
              {/* Modal Actions */}
              <div className="flex items-center justify-end space-x-3">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle the action based on modalType
                    console.log(`${modalType} action for user:`, selectedUser);
                    closeModal();
                  }}
                  className={`px-4 py-2 text-white rounded-lg font-medium transition-colors ${
                    getModalContent()?.primaryColor || 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {getModalContent()?.primaryButton}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
