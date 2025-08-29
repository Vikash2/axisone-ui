import React, { useState } from 'react';
import { 
  Home, 
  FileText, 
  MapPin, 
  Users, 
  Clock, 
  ChevronRight, 
  Grid, 
  List, 
  Globe, 
  Activity,
  CheckCircle,
  AlertCircle,
  Clock as ClockIcon,
  Shield,
  Settings,
  ChevronDown,
  TrendingUp,
  UserPlus,
  MessageSquare,
  CheckCircle2,
  Star,
  ArrowRight,
  Award
} from 'lucide-react';

function ResearcherDashboard({ darkMode }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedRequest, setExpandedRequest] = useState(null);
  const [activeProjectsViewMode, setActiveProjectsViewMode] = useState('grid');
  const [activityViewMode, setActivityViewMode] = useState('feed');
  
  // Pagination states
  const [activeProjectsPage, setActiveProjectsPage] = useState(1);
  const [nearbyLabsPage, setNearbyLabsPage] = useState(1);
  const [recentRequestsPage, setRecentRequestsPage] = useState(1);
  const [activityPage, setActivityPage] = useState(1);
  
  // Modern metrics data matching axisone-main
  const metrics = [
    {
      title: 'Total Requests',
      value: 247,
      icon: Globe,
      color: 'blue',
      trend: { value: '+12%', isPositive: true },
      subtitle: 'This month'
    },
    {
      title: 'Active Projects',
      value: 18,
      icon: TrendingUp,
      color: 'orange',
      trend: { value: '+8%', isPositive: true },
      subtitle: 'In progress'
    },
    {
      title: 'Lab Partners',
      value: 127,
      icon: Users,
      color: 'green',
      trend: { value: '+25%', isPositive: true },
      subtitle: 'Global network'
    },
    {
      title: 'Success Rate',
      value: '94%',
      icon: CheckCircle,
      color: 'purple',
      trend: { value: '+2%', isPositive: true },
      subtitle: 'Completed'
    }
  ];
  
  const activeProjects = [
    {
      id: '1',
      title: 'Neural Network Analysis',
      description: 'Deep learning models for protein structure prediction and drug discovery applications',
      status: 'active',
      progress: 78,
      collaborators: 12,
      budget: '$125,000',
      deadline: 'Mar 2025',
      lastUpdated: '2 days ago'
    },
    {
      id: '2',
      title: 'Microbiome Research',
      description: 'Investigating how gut microbiome composition affects drug metabolism and efficacy',
      status: 'active',
      progress: 62,
      collaborators: 9,
      budget: '$89,000',
      deadline: 'Aug 2025',
      lastUpdated: '1 day ago'
    },
    {
      id: '3',
      title: 'AI-Driven Discovery',
      description: 'Machine learning models for predicting molecular properties and drug-target interactions',
      status: 'pending',
      progress: 15,
      collaborators: 15,
      budget: '$200,000',
      deadline: 'Dec 2025',
      lastUpdated: '3 days ago'
    },
    {
      id: '4',
      title: 'Quantum Computing Research',
      description: 'Leveraging quantum algorithms for complex molecular dynamics simulations',
      status: 'active',
      progress: 45,
      collaborators: 8,
      budget: '$180,000',
      deadline: 'Jun 2025',
      lastUpdated: '5 hours ago'
    },
    {
      id: '5',
      title: 'CRISPR Gene Editing',
      description: 'Developing more precise and efficient CRISPR-Cas9 systems for therapeutic applications',
      status: 'completed',
      progress: 100,
      collaborators: 14,
      budget: '$95,000',
      deadline: 'Jan 2025',
      lastUpdated: '1 week ago'
    },
    {
      id: '6',
      title: 'Biomarker Discovery',
      description: 'Multi-omics approach to identify novel biomarkers for early disease detection',
      status: 'active',
      progress: 67,
      collaborators: 11,
      budget: '$145,000',
      deadline: 'Sep 2025',
      lastUpdated: '12 hours ago'
    }
  ];
  
  const nearbyLabs = [
    {
      id: 1,
      name: 'Mayo Clinic Pathology',
      location: 'Rochester, MN • 2.3 km',
      rating: 4.9,
      specialties: ['Genomics', 'Pathology'],
      distance: '2.3 km',
      responseTime: '< 2 hours',
      activeProjects: 156,
      verified: true,
      image: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Stanford Genomics Institute',
      location: 'Stanford, CA • 3,200 km',
      rating: 4.8,
      specialties: ['Genomics', 'Bioinformatics'],
      distance: '3,200 km',
      responseTime: '< 1 hour',
      activeProjects: 89,
      verified: true,
      image: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      name: 'MIT Proteomics Core',
      location: 'Cambridge, MA • 4,850 km',
      rating: 4.9,
      specialties: ['Mass Spectrometry', 'Proteomics'],
      distance: '4,850 km',
      responseTime: '< 3 hours',
      activeProjects: 42,
      verified: true,
      image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'Harvard Imaging Core',
      location: 'Boston, MA • 4,860 km',
      rating: 4.8,
      specialties: ['Microscopy', 'Imaging'],
      distance: '4,860 km',
      responseTime: '< 4 hours',
      activeProjects: 28,
      verified: true,
      image: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];
  
  const recentActivity = [
    {
      id: '1',
      type: 'completion',
      title: 'NGS Analysis Completed',
      description: 'Genomic sequencing results are now available for download',
      timestamp: '2 hours ago',
      user: {
        name: 'Dr. Sarah Chen',
        avatar: 'SC'
      }
    },
    {
      id: '2',
      type: 'comment',
      title: 'New Comment on Protein Expression',
      description: 'Lab technician added notes about purification process',
      timestamp: '4 hours ago',
      user: {
        name: 'Lab Tech Mike',
        avatar: 'MT'
      }
    },
    {
      id: '3',
      type: 'submission',
      title: 'New Request Submitted',
      description: 'Histopathology analysis request sent to Stanford Lab',
      timestamp: '6 hours ago'
    },
    {
      id: '4',
      type: 'collaboration',
      title: 'Team Member Added',
      description: 'Dr. James Wilson joined the Neurological Research project',
      timestamp: '1 day ago',
      user: {
        name: 'Dr. James Wilson',
        avatar: 'JW'
      }
    },
    {
      id: '5',
      type: 'update',
      title: 'Project Milestone Reached',
      description: 'Molecular Biology project reached 75% completion',
      timestamp: '2 days ago'
    }
  ];
  
  const recentRequests = [
    {
      id: 1,
      title: 'Genomic Sequencing',
      status: 'completed',
      submittedDate: 'January 15, 2025',
      description: 'Whole genome sequencing for rare disease identification',
      labName: 'Mayo Clinic Pathology',
      estimatedCompletion: 'Completed',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Protein Crystallography',
      status: 'pending',
      submittedDate: 'January 12, 2025',
      description: 'X-ray crystallography for enzyme structure determination',
      labName: 'Stanford Genomics Institute',
      estimatedCompletion: '3-5 days',
      priority: 'high'
    },
    {
      id: 3,
      title: 'Cell Culture Analysis',
      status: 'pending',
      submittedDate: 'January 10, 2025',
      description: 'Comprehensive transcriptomic analysis of neural progenitor cells',
      labName: 'UCSF Precision Medicine Lab',
      estimatedCompletion: '7-10 days',
      priority: 'medium'
    },
    {
      id: 4,
      title: 'Mass Spectrometry',
      status: 'pending',
      submittedDate: 'January 8, 2025',
      description: 'Proteomics analysis using high-resolution mass spectrometry',
      labName: 'MIT Proteomics Core',
      estimatedCompletion: '4-6 days',
      priority: 'high'
    },
    {
      id: 5,
      title: 'Confocal Microscopy',
      status: 'completed',
      submittedDate: 'January 5, 2025',
      description: 'High-resolution confocal microscopy for protein localization studies',
      labName: 'Harvard Imaging Core',
      estimatedCompletion: 'Completed',
      priority: 'medium'
    }
  ];

  // Helper Components
  const MetricCard = ({ title, value, icon: Icon, color, subtitle, trend }) => {
    const colorClasses = {
      blue: 'text-blue-600 dark:text-blue-400',
      orange: 'text-orange-600 dark:text-orange-400',
      green: 'text-green-600 dark:text-green-400',
      purple: 'text-purple-600 dark:text-purple-400',
    };

    const iconBgClasses = {
      blue: 'bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30',
      orange: 'bg-gradient-to-br from-orange-500/20 to-amber-500/20 dark:from-orange-500/30 dark:to-amber-500/30',
      green: 'bg-gradient-to-br from-green-500/20 to-teal-500/20 dark:from-green-500/30 dark:to-teal-500/30',
      purple: 'bg-gradient-to-br from-purple-500/20 to-indigo-500/20 dark:from-purple-500/30 dark:to-indigo-500/30',
    };

    const dotColors = {
      blue: 'bg-blue-500',
      orange: 'bg-orange-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
    };

    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className={`w-14 h-14 ${iconBgClasses[color]} rounded-xl flex items-center justify-center shadow-inner`}>
            <Icon className={`w-7 h-7 ${colorClasses[color]} group-hover:scale-110 transition-transform duration-300`} />
          </div>
          {trend && (
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${
              trend.isPositive 
                ? 'text-green-600 dark:text-green-400 bg-green-100/50 dark:bg-green-900/30' 
                : 'text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-900/30'
            }`}>
              {trend.value}
            </span>
          )}
          </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{value}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">{title}</p>
          <div className="flex items-center">
            <span className={`w-2 h-2 ${dotColors[color]} rounded-full mr-2`}></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">{subtitle}</p>
        </div>
        </div>
      </div>
    );
  };

  const ProjectCard = ({ title, description, status, progress, collaborators, lastUpdated, budget, deadline, onInviteClick, onCollaborateClick }) => {
    const statusConfig = {
      active: {
        label: 'Active',
        color: 'text-green-600',
        bg: 'bg-green-50/80',
        icon: TrendingUp
      },
      completed: {
        label: 'Completed',
        color: 'text-blue-600',
        bg: 'bg-blue-50/80',
        icon: CheckCircle2
      },
      pending: {
        label: 'Pending',
        color: 'text-orange-600',
        bg: 'bg-orange-50/80',
        icon: Clock
      }
    };

    const config = statusConfig[status];
    const StatusIcon = config.icon;

    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer overflow-hidden h-[320px] flex flex-col">
        {/* Colored Strip at Top */}
        <div className={`h-3 w-full ${status === 'active' ? 'bg-gradient-to-r from-green-400 to-blue-500' : status === 'completed' ? 'bg-gradient-to-r from-blue-400 to-indigo-500' : 'bg-gradient-to-r from-amber-400 to-orange-500'}`}></div>
        
        <div className="p-6 flex flex-col flex-1">
          {/* Header with title and status */}
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2 flex-1">
              {title}
            </h3>
            <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium ${config.bg} ${config.color} flex-shrink-0 ml-2`}>
              <StatusIcon className="w-3 h-3" />
              <span>{config.label}</span>
                  </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 text-xs mb-3 leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Progress Bar */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Progress</span>
              <span className="text-xs font-semibold text-gray-900 dark:text-white">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
              <div 
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  status === 'active'
                    ? 'bg-blue-500'
                    : status === 'completed'
                    ? 'bg-green-500'
                    : 'bg-orange-500'
                }`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Footer with key metrics */}
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3" />
              <span>{collaborators}</span>
            </div>
            
            <div className="text-right">
              {budget && (
                <div className="text-xs font-medium text-gray-900 dark:text-white">
                  {budget}
                  </div>
                )}
            </div>
          </div>
          
          {/* Action Button */}
          <div className="mt-auto">
            <button
              onClick={onCollaborateClick}
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium hover:shadow-md hover:shadow-blue-500/25 hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Collaborate
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ActivityFeed = ({ viewMode }) => {
    const getActivityIcon = (type) => {
      switch (type) {
        case 'completion':
          return <CheckCircle2 className="w-5 h-5 text-green-600" />;
        case 'comment':
          return <MessageSquare className="w-5 h-5 text-blue-600" />;
        case 'submission':
          return <FileText className="w-5 h-5 text-purple-600" />;
        case 'collaboration':
          return <Users className="w-5 h-5 text-orange-600" />;
        case 'update':
          return <TrendingUp className="w-5 h-5 text-indigo-600" />;
        default:
          return <Clock className="w-5 h-5 text-gray-600" />;
      }
    };

    return (
      <div className="space-y-8">
        {viewMode === 'feed' ? (
          <div className="space-y-8">
            {recentActivity.slice(0, 5).map((activity, index) => (
              <div key={activity.id} className="flex items-start space-x-5 group cursor-pointer hover:bg-white/40 dark:hover:bg-gray-800/40 hover:backdrop-blur-sm p-4 rounded-2xl transition-all duration-300 hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg">
                  {getActivityIcon(activity.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-[15px] font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 truncate pr-4">
                      {activity.title}
                    </h4>
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-medium bg-gray-50 dark:bg-gray-700 px-3 py-1 rounded-lg whitespace-nowrap flex-shrink-0">{activity.timestamp}</span>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-medium mb-3 line-clamp-2">
                    {activity.description}
                  </p>
                  
                  {activity.user && (
                    <div className="flex items-center space-x-3 bg-white/40 dark:bg-gray-700/40 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-600/20 min-w-0">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white text-xs font-bold">
                          {activity.user.avatar}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-300 font-semibold truncate">{activity.user.name}</span>
                  </div>
                )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {recentActivity.slice(0, 8).map((activity, index) => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-white/40 dark:hover:bg-gray-800/40 rounded-xl transition-all duration-300 group cursor-pointer">
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                  {getActivityIcon(activity.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 truncate">
                    {activity.title}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                    {activity.user && <span>{activity.user.name}</span>}
                    <span>•</span>
                    <span>{activity.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
                  </div>
                )}
              </div>
    );
  };

  const LabCard = ({ name, location, rating, specialties, distance, responseTime, activeProjects, verified, image, index = 0 }) => {
    // Define different color gradients for variety
    const colorVariants = [
      'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30',
      'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30',
      'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30',
      'bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30'
    ];
    const colorClass = colorVariants[index % colorVariants.length];
    
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-[320px] flex flex-col">
        {/* Colored Strip at Top */}
        <div className={`h-3 w-full ${
          verified 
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
        <div className="relative h-32 overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              const fallback = e.target.parentNode.querySelector('.fallback');
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className={`fallback absolute inset-0 w-full h-full ${colorClass} flex items-center justify-center`} style={{ display: 'none' }}>
            <div className="w-12 h-12 bg-white/80 rounded-xl flex items-center justify-center shadow-lg">
              <Award className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          {verified && (
            <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-1">
              {name}
            </h3>
            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mt-1">
              <MapPin className="w-3 h-3 mr-1" />
              <span className="truncate text-xs">{location} • {distance}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mb-4">
            {specialties.slice(0, 2).map((specialty, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs font-medium"
              >
                {specialty}
              </span>
            ))}
            {specialties.length > 2 && (
              <span className="px-2 py-1 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-300 rounded text-xs font-medium">
                +{specialties.length - 2}
              </span>
            )}
          </div>

          {/* Time and Activity Info */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-4">
            <div className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              <span>{responseTime}</span>
            </div>
            <div className="flex items-center">
              <Activity className="w-3 h-3 mr-1 text-green-600 dark:text-green-400" />
              <span>{activeProjects} active</span>
            </div>
          </div>
          
          {/* Connect Button */}
          <div className="mt-auto">
            <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium hover:shadow-md hover:shadow-blue-500/25 hover:scale-105 transition-all duration-300 ease-in-out">
              Connect
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Tab content rendering functions
  const renderOverview = () => (
    <div className="space-y-12">
      {/* Recent Activity */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-700">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Recent Activity</h2>
            <p className="text-[15px] text-gray-500 dark:text-gray-400 font-medium tracking-wide">Latest updates and notifications</p>
          </div>
          <div className="flex items-center bg-gray-50/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-2 border border-gray-200/40 dark:border-gray-700/40">
            <button
              onClick={() => setActivityViewMode('feed')}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                activityViewMode === 'feed'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_16px_-4px_rgba(59,130,246,0.4)]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/60 dark:hover:bg-gray-700/60'
              }`}
            >
              <span className="text-sm font-medium">Feed</span>
            </button>
            <button
              onClick={() => setActivityViewMode('compact')}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                activityViewMode === 'compact'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_16px_-4px_rgba(59,130,246,0.4)]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/60 dark:hover:bg-gray-700/60'
              }`}
            >
              <span className="text-sm font-medium">Compact</span>
            </button>
          </div>
        </div>
        
        <ActivityFeed viewMode={activityViewMode} />
      </div>
    </div>
  );
  
  const renderActiveProjects = () => (
    <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-12 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-700">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Active Projects</h2>
          <p className="text-[15px] text-gray-500 dark:text-gray-400 font-medium tracking-wide">Currently running research initiatives</p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium bg-blue-50/70 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">6 of 12 projects</span>
          <div className="flex items-center bg-gray-50/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-2 border border-gray-200/40 dark:border-gray-700/40">
            <button
              onClick={() => setActiveProjectsViewMode('grid')}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                activeProjectsViewMode === 'grid'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_16px_-4px_rgba(59,130,246,0.4)]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/60 dark:hover:bg-gray-700/60'
              }`}
            >
              <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
              </div>
            </button>
            <button
              onClick={() => setActiveProjectsViewMode('list')}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                activeProjectsViewMode === 'list'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_16px_-4px_rgba(59,130,246,0.4)]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/60 dark:hover:bg-gray-700/60'
              }`}
            >
              <div className="w-4 h-4 flex flex-col space-y-0.5">
                <div className="bg-current h-0.5 rounded-full"></div>
                <div className="bg-current h-0.5 rounded-full"></div>
                <div className="bg-current h-0.5 rounded-full"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
      
      {activeProjectsViewMode === 'grid' ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeProjects.slice(0, 6).map((project) => (
            <ProjectCard 
              key={project.id} 
              {...project} 
              onInviteClick={() => console.log('Invite clicked for project', project.id)}
              onCollaborateClick={() => console.log('Collaborate clicked for project', project.id)}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {activeProjects.slice(0, 6).map((project) => (
          <div 
            key={project.id} 
              className="bg-white/85 dark:bg-gray-800/85 backdrop-blur-lg border border-white/25 dark:border-gray-700/25 rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === 'active' 
                        ? 'bg-green-50/80 text-green-600' 
                        : project.status === 'completed'
                        ? 'bg-blue-50/80 text-blue-600'
                        : 'bg-orange-50/80 text-orange-600'
                    }`}>
                      <span>{project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
                </div>
              </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{project.collaborators} collaborators</span>
                </div>
                    <div className="flex items-center space-x-1">
                      <span>{project.progress}% complete</span>
                </div>
                    <div className="flex items-center space-x-1">
                      <span>Due {project.deadline}</span>
              </div>
                  </div>
                </div>
                <div className="flex space-x-2 ml-6">
                  <button
                    onClick={() => console.log('Collaborate clicked for project', project.id)}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 text-sm font-medium shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    Collaborate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
  
  const renderNearbyLabs = () => (
    <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Nearby Labs</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Discover laboratories in your network</p>
        </div>
        <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm flex items-center space-x-1 transition-all duration-300 ease-in-out hover:scale-105 group">
          <span>Explore All</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        {nearbyLabs.slice((nearbyLabsPage - 1) * 2, nearbyLabsPage * 2).map((lab, index) => (
          <LabCard 
            key={lab.id} 
            index={index}
            {...lab}
          />
        ))}
              </div>
              
      {/* Pagination for Nearby Labs */}
      <div className="flex justify-center mt-6">
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setNearbyLabsPage(prev => Math.max(prev - 1, 1))}
            disabled={nearbyLabsPage === 1}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
          
          <div className="flex space-x-1">
            {Array.from({ length: Math.ceil(nearbyLabs.length / 2) }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setNearbyLabsPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  nearbyLabsPage === page
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {page}
              </button>
            ))}
              </div>
              
          <button 
            onClick={() => setNearbyLabsPage(prev => Math.min(prev + 1, Math.ceil(nearbyLabs.length / 2)))}
            disabled={nearbyLabsPage === Math.ceil(nearbyLabs.length / 2)}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
              </button>
            </div>
      </div>
    </div>
  );
  
  const renderRecentRequests = () => {
    return (
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Recent Requests</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Your latest research submissions</p>
          </div>
          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm flex items-center space-x-1 transition-all duration-300 ease-in-out hover:scale-105">
            <span>View All</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full shadow-sm">5 of 9 requests</span>
          <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1 shadow-sm">
            <button className="p-2 rounded-md bg-blue-600 text-white shadow-md shadow-blue-500/25 transition-all duration-300 hover:scale-105">
              <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
              </div>
            </button>
            <button className="p-2 rounded-md text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-600 transition-all duration-300 ease-in-out hover:scale-105">
              <div className="w-4 h-4 flex flex-col space-y-0.5">
                <div className="bg-current h-0.5 rounded-full"></div>
                <div className="bg-current h-0.5 rounded-full"></div>
                <div className="bg-current h-0.5 rounded-full"></div>
              </div>
            </button>
          </div>
        </div>
        
        {/* Accordion Style Request List */}
        <div className="space-y-3">
          {recentRequests.slice((recentRequestsPage - 1) * 3, recentRequestsPage * 3).map(request => (
            <div 
              key={request.id} 
              className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-lg shadow-md shadow-slate-100/50 dark:shadow-slate-900/50 hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 hover:-translate-y-0.5 transition-all duration-300 ease-in-out overflow-hidden group"
            >
              {/* Request Header - Always visible */}
              <div 
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all duration-300 ease-in-out group-hover:bg-slate-50/50 dark:group-hover:bg-slate-700/20"
                onClick={() => setExpandedRequest(expandedRequest === request.id ? null : request.id)}
              >
                <div className="flex items-center space-x-4">
                  {/* Status Indicator */}
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 group-hover:scale-110 ${
                    request.status === 'completed' 
                      ? 'bg-green-500 shadow-md shadow-green-500/25' 
                      : 'bg-amber-500 shadow-md shadow-amber-500/25'
                  }`}></div>
                  
                  {/* Request Type & Lab */}
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{request.title}</h3>
                    <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                      <FileText className="w-3 h-3 mr-1" />
                      <span>{request.labName}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  {/* Status Badge */}
                  <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    request.status === 'completed' 
                      ? 'bg-green-100/80 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                      : 'bg-amber-100/80 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                  }`}>
                    {request.status === 'completed' ? 'Completed' : 'Pending'}
                  </div>
                  
                  {/* Date */}
                  <div className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">
                    {request.submittedDate}
                  </div>
                  
                  {/* Expand/Collapse Icon */}
                  <div className={`transform transition-all duration-300 ease-in-out group-hover:scale-110 ${expandedRequest === request.id ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300" />
                  </div>
                </div>
              </div>
              
              {/* Expanded Content */}
              {expandedRequest === request.id && (
                <div className="p-4 pt-0 border-t border-white/20 dark:border-slate-700/50 bg-white/20 dark:bg-slate-700/20 backdrop-blur-sm">
                  <div className="p-4 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{request.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-white/60 dark:bg-slate-700/50 backdrop-blur-sm rounded-lg p-3 flex flex-col border border-white/30 dark:border-slate-600/30">
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Submission Date</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200">{request.submittedDate}</div>
                      </div>
                      <div className="bg-white/60 dark:bg-slate-700/50 backdrop-blur-sm rounded-lg p-3 flex flex-col border border-white/30 dark:border-slate-600/30">
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Timeframe</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200">
                          {request.estimatedCompletion}
                        </div>
                      </div>
                      <div className="bg-white/60 dark:bg-slate-700/50 backdrop-blur-sm rounded-lg p-3 flex flex-col border border-white/30 dark:border-slate-600/30">
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Request ID</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200">REQ-{request.id.toString().padStart(4, '0')}</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <div className="flex space-x-3">
                        <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105 transition-all duration-300 ease-in-out text-sm font-medium transform">
                          <span>View Details</span>
                        </button>
                        <button className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-600 hover:shadow-md hover:scale-105 transition-all duration-300 ease-in-out flex items-center transform">
                          <Settings className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-90" />
                          <span>Edit</span>
                        </button>
                      </div>
                      {request.status === 'pending' && (
                        <button className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/30 hover:shadow-md hover:shadow-red-500/25 hover:scale-105 transition-all duration-300 ease-in-out transform">
                          Cancel Request
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Pagination for Recent Requests */}
        <div className="flex justify-center mt-6">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setRecentRequestsPage(prev => Math.max(prev - 1, 1))}
              disabled={recentRequestsPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            
            <div className="flex space-x-1">
              {Array.from({ length: Math.ceil(recentRequests.length / 3) }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setRecentRequestsPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    recentRequestsPage === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setRecentRequestsPage(prev => Math.min(prev + 1, Math.ceil(recentRequests.length / 3)))}
              disabled={recentRequestsPage === Math.ceil(recentRequests.length / 3)}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  // Stats Cards component that appears on all tabs
  const renderStatsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
          </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {/* Hero Section */}
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
              <span>Welcome back,</span><span style={{ paddingLeft: '16px' }}>Dr. Richardson</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              Your research ecosystem at a glance
            </p>
        </div>

          {/* Metrics Section */}
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Overview</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Key metrics and performance indicators</p>
          </div>
            </div>
            {renderStatsCards()}
        </div>
      </div>
      
        {/* Active Projects and Recent Activity - Side by Side */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] h-fit">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Active Projects</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Currently running research initiatives</p>
          </div>
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm flex items-center space-x-1 transition-all duration-300 ease-in-out hover:scale-105 group">
              <span>View All</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
        </div>
          
          {/* View Mode Toggle */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              4 of 6 projects
            </span>
            <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1 shadow-sm">
              <button
                onClick={() => setActiveProjectsViewMode('grid')}
                className={`p-2 rounded-md transition-all duration-300 ease-in-out hover:scale-105 ${
                  activeProjectsViewMode === 'grid'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-600'
                }`}
              >
                <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                  <div className="bg-current rounded-sm transition-all duration-300"></div>
                  <div className="bg-current rounded-sm transition-all duration-300"></div>
                  <div className="bg-current rounded-sm transition-all duration-300"></div>
                  <div className="bg-current rounded-sm transition-all duration-300"></div>
          </div>
              </button>
              <button
                onClick={() => setActiveProjectsViewMode('list')}
                className={`p-2 rounded-md transition-all duration-300 ease-in-out hover:scale-105 ${
                  activeProjectsViewMode === 'list'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-600'
                }`}
              >
                <div className="w-4 h-4 flex flex-col space-y-0.5">
                  <div className="bg-current h-0.5 rounded-full transition-all duration-300"></div>
                  <div className="bg-current h-0.5 rounded-full transition-all duration-300"></div>
                  <div className="bg-current h-0.5 rounded-full transition-all duration-300"></div>
                </div>
              </button>
        </div>
      </div>
      
          {activeProjectsViewMode === 'grid' ? (
            <>
              <div className="grid grid-cols-2 gap-6">
                {activeProjects.slice((activeProjectsPage - 1) * 4, activeProjectsPage * 4).map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    {...project} 
                    onInviteClick={() => console.log('Invite clicked for project', project.id)}
                    onCollaborateClick={() => console.log('Collaborate clicked for project', project.id)}
                  />
                ))}
              </div>
              
              {/* Pagination for Active Projects */}
              <div className="flex justify-center mt-6">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setActiveProjectsPage(prev => Math.max(prev - 1, 1))}
                    disabled={activeProjectsPage === 1}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                  </button>
                  
                  <div className="flex space-x-1">
                    {Array.from({ length: Math.ceil(activeProjects.length / 4) }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => setActiveProjectsPage(page)}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                          activeProjectsPage === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setActiveProjectsPage(prev => Math.min(prev + 1, Math.ceil(activeProjects.length / 4)))}
                    disabled={activeProjectsPage === Math.ceil(activeProjects.length / 4)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-4">
                {activeProjects.slice((activeProjectsPage - 1) * 4, activeProjectsPage * 4).map((project) => (
                <div
                  key={project.id}
                  className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl hover:translate-y-[-2px] transition-all duration-300 ease-in-out group cursor-pointer"
                >
        <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                          {project.title}
                        </h3>
                        <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                          project.status === 'active' 
                            ? 'bg-green-50/80 text-green-600' 
                            : project.status === 'completed'
                            ? 'bg-blue-50/80 text-blue-600'
                            : 'bg-orange-50/80 text-orange-600'
                        }`}>
                          <span>{project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
          </div>
        </div>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center space-x-6 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{project.collaborators} collaborators</span>
          </div>
                        <div className="flex items-center space-x-1">
                          <span>{project.progress}% complete</span>
        </div>
                        <div className="flex items-center space-x-1">
                          <span>Due {project.deadline}</span>
      </div>
          </div>
        </div>
                    <div className="flex space-x-2 ml-6">
                      <button
                        onClick={() => console.log('Collaborate clicked for project', project.id)}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 text-sm font-medium shadow-lg hover:shadow-xl hover:scale-105"
                      >
                        Collaborate
                      </button>
          </div>
        </div>
      </div>
                ))}
    </div>
              
              {/* Pagination for List View */}
              <div className="flex justify-center mt-6">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setActiveProjectsPage(prev => Math.max(prev - 1, 1))}
                    disabled={activeProjectsPage === 1}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                  </button>
                  
                  <div className="flex space-x-1">
                    {Array.from({ length: Math.ceil(activeProjects.length / 4) }, (_, i) => i + 1).map(page => (
          <button
                        key={page}
                        onClick={() => setActiveProjectsPage(page)}
                        className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                          activeProjectsPage === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                        }`}
                      >
                        {page}
          </button>
                    ))}
                  </div>
                  
          <button
                    onClick={() => setActiveProjectsPage(prev => Math.min(prev + 1, Math.ceil(activeProjects.length / 4)))}
                    disabled={activeProjectsPage === Math.ceil(activeProjects.length / 4)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
          </button>
                </div>
              </div>
            </>
          )}
        </div>

          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] h-fit">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Recent Activity</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Latest updates and notifications</p>
              </div>
              <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1 shadow-sm">
          <button
                  onClick={() => setActivityViewMode('feed')}
                  className={`px-3 py-1.5 rounded-md transition-all duration-300 ease-in-out text-sm font-medium transform hover:scale-105 ${
                    activityViewMode === 'feed'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-600'
                  }`}
                >
                  Feed
          </button>
          <button
                  onClick={() => setActivityViewMode('compact')}
                  className={`px-3 py-1.5 rounded-md transition-all duration-300 ease-in-out text-sm font-medium transform hover:scale-105 ${
                    activityViewMode === 'compact'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-600'
                  }`}
                >
                  Compact
          </button>
        </div>
      </div>
      
            <ActivityFeed viewMode={activityViewMode} />
          </div>
        </div>

        {/* Recent Requests and Nearby Labs - Side by Side */}
        <div className="grid grid-cols-2 gap-6">
          {renderRecentRequests()}
          {renderNearbyLabs()}
        </div>
      </div>
    </div>
  );
}

export default ResearcherDashboard;
