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
  ChevronDown
} from 'lucide-react';

function ResearcherDashboard({ darkMode }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedRequest, setExpandedRequest] = useState(null);
  
  // Mock data for the dashboard
  const userData = {
    name: 'Dr. Richardson',
    role: 'Principal Researcher',
    metrics: {
      totalRequests: 247,
      activeProjects: 18,
      labPartners: 127,
      successRate: 94
    }
  };
  
  const activeProjects = [
    {
      id: 1,
      name: 'Neural Network Analysis',
      status: 'active',
      progress: 78,
      description: 'Deep learning models for protein structure prediction',
      budget: '$125,000',
      dueDate: 'Mar 2025',
      team: 12
    },
    {
      id: 2,
      name: 'Microbiome Research',
      status: 'active',
      progress: 62,
      description: 'Investigating how gut microbiome composition affects health',
      budget: '$89,000',
      dueDate: 'Aug 2025',
      team: 9
    },
    {
      id: 3,
      name: 'AI-Driven Discovery',
      status: 'pending',
      progress: 15,
      description: 'Machine learning models for predicting molecular interactions',
      budget: '$200,000',
      dueDate: 'Dec 2025',
      team: 15
    }
  ];
  
  const nearbyLabs = [
    {
      id: 1,
      name: 'Mayo Clinic Pathology',
      location: 'Rochester, MN',
      distance: '2.3 km',
      specialties: ['Genomics', 'Pathology'],
      activity: '156 active',
      responseTime: '< 2 hours'
    },
    {
      id: 2,
      name: 'Stanford Genomics Center',
      location: 'Stanford, CA',
      distance: '3,200 km',
      specialties: ['Genomics', 'Bioinformatics'],
      activity: '89 active',
      responseTime: '< 1 hour'
    },
    {
      id: 3,
      name: 'MIT Proteomics Core',
      location: 'Cambridge, MA',
      distance: '4,850 km',
      specialties: ['Mass Spectrometry', 'Proteomics'],
      activity: '42 active',
      responseTime: '< 3 hours'
    }
  ];
  
  const recentActivity = [
    {
      id: 1,
      type: 'analysis',
      title: 'NGS Analysis Completed',
      description: 'Genomic sequencing results are now available for download',
      time: '2 hours ago',
      user: {
        name: 'Dr. Sarah Chen',
        initials: 'SC'
      }
    },
    {
      id: 2,
      type: 'comment',
      title: 'New Comment on Protein Expression',
      description: 'Lab technician added notes about purification process',
      time: '4 hours ago',
      user: {
        name: 'Lab Tech Mike',
        initials: 'MT'
      }
    },
    {
      id: 3,
      type: 'request',
      title: 'New Request Submitted',
      description: 'Histopathology analysis request sent to Stanford Lab',
      time: '6 hours ago'
    },
    {
      id: 4,
      type: 'team',
      title: 'Team Member Added',
      description: 'Dr. Emily Watson joined Neural Network Analysis project',
      time: '1 day ago'
    }
  ];
  
  const recentRequests = [
    {
      id: 1,
      type: 'Genome Sequencing',
      status: 'completed',
      description: 'Whole genome sequencing for rare disease diagnosis',
      lab: 'Mayo Clinic Pathology',
      date: 'January 15, 2025'
    },
    {
      id: 2,
      type: 'Protein Crystallography',
      status: 'pending',
      description: 'X-ray crystallography for enzyme structure determination',
      lab: 'Stanford Genomics Institute',
      date: 'January 12, 2025',
      timeframe: '3-5 days'
    },
    {
      id: 3,
      type: 'Cell Culture Analysis',
      status: 'pending',
      description: 'Comprehensive transcriptomic analysis of cell cultures',
      lab: 'UCSF Precision Medicine',
      date: 'January 10, 2025',
      timeframe: '7-10 days'
    }
  ];
  
  // Tab content rendering functions
  const renderOverview = () => (
    <div className="space-y-8">
      {/* Recent Activity */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700/50 p-6 transition-all duration-300 hover:shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Activity</h2>
            <p className="text-slate-600 dark:text-slate-300">Latest updates and notifications</p>
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors duration-200">Feed</button>
            <button className="px-4 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors duration-200">Compact</button>
          </div>
        </div>
        
        <div className="space-y-6">
          {recentActivity.map(activity => (
            <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors duration-200">
              <div className="mt-1">
                {activity.type === 'analysis' && (
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                )}
                {activity.type === 'comment' && (
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                    {activity.user?.initials}
                  </div>
                )}
                {activity.type === 'request' && (
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                )}
                {activity.type === 'team' && (
                  <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-slate-900 dark:text-white">{activity.title}</h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{activity.description}</p>
                {activity.user && activity.type === 'comment' && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activity.user.name}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
  
  const renderActiveProjects = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Active Projects</h2>
          <p className="text-slate-600 dark:text-slate-300">Currently running research initiatives</p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">6 of 12 projects</span>
          <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
            <button className="w-9 h-9 bg-blue-600 text-white rounded-md flex items-center justify-center shadow-md">
              <Grid className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 text-slate-700 dark:text-slate-200 rounded-md flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeProjects.map(project => (
          <div 
            key={project.id} 
            className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-100 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] h-[320px] flex flex-col"
          >
            {/* Card Header with Gradient */}
            <div className={`h-3 w-full ${project.status === 'active' ? 'bg-gradient-to-r from-green-400 to-blue-500' : 'bg-gradient-to-r from-amber-400 to-orange-500'}`}></div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{project.name}</h3>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  project.status === 'active' 
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                    : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                }`}>
                  {project.status === 'active' ? 'Active' : 'Pending'}
                </div>
              </div>
              
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-5 line-clamp-2">{project.description}</p>
              
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Progress</span>
                  <span className="text-slate-900 dark:text-white font-medium">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      project.status === 'active'
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-500'
                        : 'bg-gradient-to-r from-amber-500 to-orange-500'
                    }`}
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2 text-xs mt-auto">
                <div className="bg-slate-50 dark:bg-slate-700/50 p-2 rounded-lg flex flex-col items-center">
                  <div className="text-slate-500 dark:text-slate-400 mb-1">Team</div>
                  <div className="flex items-center font-medium text-slate-700 dark:text-slate-200">
                    <Users className="w-3.5 h-3.5 mr-1" />
                    <span>{project.team}</span>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 p-2 rounded-lg flex flex-col items-center">
                  <div className="text-slate-500 dark:text-slate-400 mb-1">Budget</div>
                  <div className="font-medium text-slate-700 dark:text-slate-200">${project.budget}</div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 p-2 rounded-lg flex flex-col items-center">
                  <div className="text-slate-500 dark:text-slate-400 mb-1">Due</div>
                  <div className="font-medium text-slate-700 dark:text-slate-200">{project.dueDate}</div>
                </div>
              </div>
              
              <div className="mt-5 flex justify-between items-center">
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium flex items-center space-x-2 transition-colors shadow-sm">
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
    </div>
  );
  
  const renderNearbyLabs = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Nearby Labs</h2>
          <p className="text-slate-600 dark:text-slate-300">Discover laboratories in your network</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors font-medium text-sm">
          <span>Explore All</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nearbyLabs.map(lab => (
          <div 
            key={lab.id} 
            className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-md hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] h-[280px] flex flex-col"
          >
            <div className="h-28 bg-gradient-to-r from-blue-500 to-indigo-600 relative">
              {/* Lab ID Badge */}
              <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold shadow-md">
                {lab.id}
              </div>
              
              {/* Location Pin */}
              <div className="absolute bottom-0 left-4 transform translate-y-1/2 w-12 h-12 bg-white dark:bg-slate-800 rounded-xl shadow-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            
            <div className="p-5 pt-8 flex-1 flex flex-col">
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1">{lab.name}</h3>
              <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-4">
                <span>{lab.location}</span>
                <div className="w-1 h-1 bg-slate-300 dark:bg-slate-600 rounded-full mx-2"></div>
                <span className="text-blue-600 dark:text-blue-400 font-medium">{lab.distance}</span>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {lab.specialties.map((specialty, index) => (
                  <span 
                    key={index} 
                    className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium"
                  >
                    {specialty}
                  </span>
                ))}
                <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium">
                  +1
                </span>
              </div>
              
              <div className="mt-auto grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-2 flex items-center justify-center">
                  <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 mr-1.5" />
                  <span className="font-medium text-slate-700 dark:text-slate-200">{lab.responseTime}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-2 flex items-center justify-center">
                  <Activity className="w-3.5 h-3.5 text-green-600 dark:text-green-400 mr-1.5" />
                  <span className="font-medium text-slate-700 dark:text-slate-200">{lab.activity}</span>
                </div>
              </div>
              
              <button className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                Connect
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  
  const renderRecentRequests = () => {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">Recent Requests</h2>
            <p className="text-slate-600 dark:text-slate-300 font-medium">Your latest research submissions</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors font-medium text-sm">
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">6 of 9 requests</span>
          <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
            <button className="w-9 h-9 bg-blue-600 text-white rounded-md flex items-center justify-center shadow-md">
              <Grid className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 text-slate-700 dark:text-slate-200 rounded-md flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Accordion Style Request List */}
        <div className="space-y-3">
          {recentRequests.map(request => (
            <div 
              key={request.id} 
              className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-100 dark:border-slate-700 overflow-hidden transition-all duration-300"
            >
              {/* Request Header - Always visible */}
              <div 
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/30"
                onClick={() => setExpandedRequest(expandedRequest === request.id ? null : request.id)}
              >
                <div className="flex items-center space-x-4">
                  {/* Status Indicator */}
                  <div className={`w-3 h-3 rounded-full ${
                    request.status === 'completed' 
                      ? 'bg-green-500' 
                      : 'bg-amber-500'
                  }`}></div>
                  
                  {/* Request Type & Lab */}
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{request.type}</h3>
                    <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                      <FileText className="w-3 h-3 mr-1" />
                      <span>{request.lab}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  {/* Status Badge */}
                  <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    request.status === 'completed' 
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                      : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                  }`}>
                    {request.status === 'completed' ? 'Completed' : 'Pending'}
                  </div>
                  
                  {/* Date */}
                  <div className="text-xs text-slate-500 dark:text-slate-400 hidden md:block">
                    {request.date}
                  </div>
                  
                  {/* Expand/Collapse Icon */}
                  <div className={`transform transition-transform ${expandedRequest === request.id ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                  </div>
                </div>
              </div>
              
              {/* Expanded Content */}
              {expandedRequest === request.id && (
                <div className="p-4 pt-0 border-t border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-700/20">
                  <div className="p-4 rounded-lg">
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{request.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-white dark:bg-slate-700/50 rounded-lg p-3 flex flex-col">
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Submission Date</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200">{request.date}</div>
                      </div>
                      <div className="bg-white dark:bg-slate-700/50 rounded-lg p-3 flex flex-col">
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Timeframe</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200">
                          {request.timeframe || 'Completed'}
                        </div>
                      </div>
                      <div className="bg-white dark:bg-slate-700/50 rounded-lg p-3 flex flex-col">
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Request ID</div>
                        <div className="font-medium text-slate-700 dark:text-slate-200">REQ-{request.id.toString().padStart(4, '0')}</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <div className="flex space-x-3">
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center">
                          <span>View Details</span>
                        </button>
                        <button className="px-4 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors flex items-center">
                          <Settings className="w-4 h-4 mr-2" />
                          <span>Edit</span>
                        </button>
                      </div>
                      {request.status === 'pending' && (
                        <button className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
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
      </div>
    );
  };
  
  // Stats Cards component that appears on all tabs
  const renderStatsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Requests */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <Globe className="w-7 h-7 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+12%</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{userData.metrics.totalRequests}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Total Requests</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">This month</p>
          </div>
        </div>
      </div>
      
      {/* Active Projects */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-amber-500/20 to-orange-500/20 dark:from-amber-500/30 dark:to-orange-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <FileText className="w-7 h-7 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+8%</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{userData.metrics.activeProjects}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Active Projects</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">In progress</p>
          </div>
        </div>
      </div>
      
      {/* Lab Partners */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-teal-500/20 dark:from-green-500/30 dark:to-teal-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <Users className="w-7 h-7 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+25%</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{userData.metrics.labPartners}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Lab Partners</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Global network</p>
          </div>
        </div>
      </div>
      
      {/* Success Rate */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20 dark:from-purple-500/30 dark:to-fuchsia-500/30 rounded-xl flex items-center justify-center shadow-inner">
            <CheckCircle className="w-7 h-7 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="text-green-600 dark:text-green-400 text-sm font-medium bg-green-100/50 dark:bg-green-900/30 px-3 py-1 rounded-full">+2%</span>
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{userData.metrics.successRate}%</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Success Rate</p>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Project completion</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 py-1">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans py-1 tracking-tight">Welcome back, {userData.name}</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-2 font-medium">Your research ecosystem at a glance</p>
      </div>
      
      {/* Stats Cards - Always visible on all tabs */}
      {renderStatsCards()}
      
      {/* Tabs Navigation */}
      <div className="mb-8 relative">
        <div className="flex bg-white dark:bg-slate-800 rounded-xl p-1 overflow-x-auto shadow-md border border-slate-100 dark:border-slate-700">
          <button
            className={`py-3 px-6 rounded-lg transition-all duration-200 font-medium flex items-center space-x-2 ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            onClick={() => setActiveTab('overview')}
          >
            <Home className={`w-5 h-5 ${activeTab === 'overview' ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
            <span>Overview</span>
          </button>
          <button
            className={`py-3 px-6 rounded-lg transition-all duration-200 font-medium flex items-center space-x-2 ${
              activeTab === 'activeProjects'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            onClick={() => setActiveTab('activeProjects')}
          >
            <FileText className={`w-5 h-5 ${activeTab === 'activeProjects' ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
            <span>Active Projects</span>
          </button>
          <button
            className={`py-3 px-6 rounded-lg transition-all duration-200 font-medium flex items-center space-x-2 ${
              activeTab === 'nearbyLabs'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            onClick={() => setActiveTab('nearbyLabs')}
          >
            <MapPin className={`w-5 h-5 ${activeTab === 'nearbyLabs' ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
            <span>Nearby Labs</span>
          </button>
          <button
            className={`py-3 px-6 rounded-lg transition-all duration-200 font-medium flex items-center space-x-2 ${
              activeTab === 'recentRequests'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            onClick={() => setActiveTab('recentRequests')}
          >
            <Clock className={`w-5 h-5 ${activeTab === 'recentRequests' ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
            <span>Recent Requests</span>
          </button>
        </div>
      </div>
      
      {/* Tab Content */}
      <div>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'activeProjects' && renderActiveProjects()}
        {activeTab === 'nearbyLabs' && renderNearbyLabs()}
        {activeTab === 'recentRequests' && renderRecentRequests()}
      </div>
    </div>
  );
}

export default ResearcherDashboard;
