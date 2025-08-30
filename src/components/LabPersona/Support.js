import React, { useState } from 'react';
import {
  Ticket,
  Plus,
  Book,
  MessageSquare,
  Phone,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  FileText,
  X,
  ChevronDown,
  ChevronRight,
  Upload,
  Send,
  Zap,
  Target,
  Users,
  DollarSign,
  Settings,
  User,
  MessageCircle,
  Phone as PhoneIcon
} from 'lucide-react';

function Support() {
  const [activeTab, setActiveTab] = useState('myTickets');
  const [showTicketDetail, setShowTicketDetail] = useState(null);
  const [ticketsPage, setTicketsPage] = useState(1);
  const [newTicket, setNewTicket] = useState({
    category: '',
    priority: 'medium',
    subject: '',
    description: '',
    relatedProject: '',
    attachments: []
  });

  const tabs = [
    { id: 'myTickets', label: 'My Tickets', icon: Ticket },
    { id: 'newTicket', label: 'New Ticket', icon: Plus },
    { id: 'knowledgeBase', label: 'Knowledge Base', icon: Book }
  ];

  // Mock data for metrics
  const metrics = [
    {
      title: 'Total Tickets',
      value: '5',
      subtitle: 'All time',
      icon: FileText,
      color: 'blue'
    },
    {
      title: 'Open Tickets',
      value: '3',
      subtitle: 'Need attention',
      icon: AlertCircle,
      color: 'orange'
    },
    {
      title: 'Resolved',
      value: '1',
      subtitle: 'This month',
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Avg Response',
      value: '< 2 hours',
      subtitle: 'Response time',
      icon: Clock,
      color: 'purple'
    }
  ];

  // Mock ticket data
  const tickets = [
    {
      id: 'TKT-2025-001',
      title: 'Unable to upload large dataset files',
      status: 'In Progress',
      priority: 'HIGH',
      category: 'Technical',
      created: '2 hours ago',
      updated: '30 minutes ago',
      assignedTo: 'Sarah from Support',
      relatedProject: 'Neural Network Analysis',
      responses: 2,
      description: "I'm trying to upload a 50MB CSV file for my genomics project but it keeps failing at 80% completion. The error message says 'upload timeout' but I have a stable internet connection.",
      conversation: [
        {
          user: 'Dr. Richardson',
          message: "I'm trying to upload a 50MB CSV file for my genomics project but it keeps failing at 80% completion.",
          time: '2 hours ago',
          isSupport: false
        },
        {
          user: 'Sarah from Support',
          message: 'Hi Dr. Richardson! I can see the upload timeout issue. This is typically caused by our current 30MB file size limit. Let me help you with a workaround - you can either compress the file or split it into smaller chunks. I\'ll also escalate this to increase the limit for research data files.',
          time: '30 minutes ago',
          isSupport: true
        }
      ]
    },
    {
      id: 'TKT-2025-002',
      title: 'Billing question about project costs',
      status: 'Waiting',
      priority: 'MEDIUM',
      category: 'Billing',
      created: '1 day ago',
      updated: '6 hours ago',
      assignedTo: 'Mike from Billing',
      responses: 2,
      description: "I need clarification on how project costs are calculated when working with multiple laboratories. The invoice shows different rates than what was quoted initially."
    },
    {
      id: 'TKT-2025-003',
      title: 'Lab partner not responding to messages',
      status: 'Open',
      priority: 'URGENT',
      category: 'Project',
      created: '3 days ago',
      updated: '3 days ago',
      assignedTo: null,
      relatedProject: 'Protein Analysis Study',
      responses: 1,
      description: "The laboratory assigned to my protein analysis project hasn't responded to my messages for 3 days. The project deadline is approaching and I need status updates."
    },
    {
      id: 'TKT-2025-004',
      title: 'Feature request: Bulk project export',
      status: 'Resolved',
      priority: 'LOW',
      category: 'Feature',
      created: '1 week ago',
      updated: '2 days ago',
      assignedTo: 'Product Team',
      responses: 2,
      description: "It would be helpful to have a feature to export multiple project reports at once rather than downloading them individually."
    },
    {
      id: 'TKT-2025-005',
      title: 'Account access issues after password reset',
      status: 'Closed',
      priority: 'HIGH',
      category: 'Account',
      created: '2 weeks ago',
      updated: '1 week ago',
      assignedTo: 'Technical Support',
      responses: 3,
      description: "After resetting my password, I can log in but some features seem to be missing from my dashboard. My project list appears empty even though I have active projects."
    }
  ];

  const knowledgeBaseCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      articles: 12,
      icon: Zap,
      color: 'blue'
    },
    {
      id: 'project-management',
      title: 'Project Management', 
      articles: 18,
      icon: Target,
      color: 'green'
    },
    {
      id: 'lab-collaboration',
      title: 'Lab Collaboration',
      articles: 15,
      icon: Users,
      color: 'purple'
    },
    {
      id: 'billing-payments',
      title: 'Billing & Payments',
      articles: 8,
      icon: DollarSign,
      color: 'orange'
    },
    {
      id: 'technical-issues',
      title: 'Technical Issues',
      articles: 22,
      icon: Settings,
      color: 'red'
    },
    {
      id: 'account-settings',
      title: 'Account Settings',
      articles: 10,
      icon: User,
      color: 'indigo'
    }
  ];

  const MetricCard = ({ title, value, subtitle, icon: Icon, color }) => {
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

    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[160px] sm:h-[180px] flex flex-col">
        <div className="flex items-center justify-between">
          <div className={`w-10 h-10 sm:w-12 sm:h-12 ${iconBgClasses[color]} rounded-xl flex items-center justify-center shadow-inner`}>
            <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${colorClasses[color]} group-hover:scale-110 transition-transform duration-300`} />
          </div>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-3 sm:mt-4 mb-1 font-sans tracking-tight">{value}</h3>
        <div className="flex items-center justify-between mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium text-xs sm:text-sm">{title}</p>
          <p className="text-slate-500 dark:text-slate-400 text-xs">{subtitle}</p>
        </div>
      </div>
    );
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
      case 'URGENT':
        return 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400';
      case 'MEDIUM':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400';
      case 'LOW':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
      case 'In Progress':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400';
      case 'Waiting':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400';
      case 'Resolved':
        return 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400';
      case 'Closed':
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400';
    }
  };

  const handleNewTicketSubmit = (e) => {
    e.preventDefault();
    // Handle ticket submission logic here
    console.log('New ticket:', newTicket);
    // Redirect to My Tickets tab after successful submission
    setActiveTab('myTickets');
    // Reset form
    setNewTicket({
      category: '',
      priority: 'medium',
      subject: '',
      description: '',
      relatedProject: '',
      attachments: []
    });
  };

  const renderMyTickets = () => (
    <div className="space-y-6">
        {/* Support Overview Metrics */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Support Overview</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">Your support ticket metrics and status</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {metrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>
        </div>

        {/* Ticket List */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 sm:mb-6 gap-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
              <input
                type="text"
                placeholder="Search tickets..."
                className="px-3 sm:px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-xs sm:text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
              <select className="px-3 sm:px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-xs sm:text-sm text-gray-900 dark:text-white">
                <option value="">All Status</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <select className="px-3 sm:px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-xs sm:text-sm text-gray-900 dark:text-white">
                <option value="">All Priorities</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <select className="px-3 sm:px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-xs sm:text-sm text-gray-900 dark:text-white">
                <option value="">All Categories</option>
                <option value="technical">Technical</option>
                <option value="billing">Billing</option>
                <option value="project">Project</option>
              </select>
            </div>
            <button
              onClick={() => setActiveTab('newTicket')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>New Ticket</span>
            </button>
          </div>

        <div className="space-y-4">
          {tickets.slice((ticketsPage - 1) * 3, ticketsPage * 3).map((ticket) => (
            <div
              key={ticket.id}
              onClick={() => setShowTicketDetail(ticket)}
                className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-xl p-4 sm:p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-0">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                      <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-sm sm:text-base">
                        {ticket.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)} self-start sm:self-auto`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-3">
                      <span>{ticket.id}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Created: {ticket.created}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Updated: {ticket.updated}</span>
                      {ticket.assignedTo && (
                        <>
                          <span className="hidden sm:inline">•</span>
                          <span>Assigned to: {ticket.assignedTo}</span>
                        </>
                      )}
                    </div>
                    {ticket.relatedProject && (
                      <div className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 mb-2">
                        Project: {ticket.relatedProject}
                      </div>
                    )}
                  </div>
                  <div className="flex sm:flex-col items-start sm:items-end gap-2 sm:gap-2">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </span>
                    <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                      <MessageSquare className="w-3 h-3 mr-1" />
                      <span>{ticket.responses} responses</span>
                    </div>
                  </div>
                </div>
              </div>
          ))}
        </div>

        {/* Pagination Status and Controls */}
        <div className="flex items-center justify-between mt-6">
          <span className="text-sm font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">
            Showing {((ticketsPage - 1) * 3) + 1}-{Math.min(ticketsPage * 3, tickets.length)} of {tickets.length} tickets
          </span>
        </div>

        {/* Pagination for Tickets */}
        <div className="flex justify-center mt-4">
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setTicketsPage(prev => Math.max(prev - 1, 1))}
              disabled={ticketsPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            
            <div className="flex space-x-1">
              {Array.from({ length: Math.ceil(tickets.length / 3) }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setTicketsPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    ticketsPage === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setTicketsPage(prev => Math.min(prev + 1, Math.ceil(tickets.length / 3)))}
              disabled={ticketsPage === Math.ceil(tickets.length / 3)}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNewTicket = () => (
    <div className="space-y-6">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Create Support Ticket</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Get help from our support team</p>
        </div>

        <form onSubmit={handleNewTicketSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={newTicket.category}
                onChange={(e) => setNewTicket({...newTicket, category: e.target.value})}
                className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
                required
              >
                <option value="">Select category</option>
                <option value="technical">Technical</option>
                <option value="billing">Billing</option>
                <option value="project">Project</option>
                <option value="account">Account</option>
                <option value="feature">Feature Request</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Priority <span className="text-red-500">*</span>
              </label>
              <select
                value={newTicket.priority}
                onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
                className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
              >
                <option value="low">Low</option>
                <option value="medium">Medium - Standard issue</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newTicket.subject}
              onChange={(e) => setNewTicket({...newTicket, subject: e.target.value})}
              placeholder="Brief description of your issue"
              className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={newTicket.description}
              onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
              placeholder="Please provide detailed information about your issue, including steps to reproduce if applicable..."
              className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-32 resize-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
              Related Project (Optional)
            </label>
            <select
              value={newTicket.relatedProject}
              onChange={(e) => setNewTicket({...newTicket, relatedProject: e.target.value})}
              className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
            >
              <option value="">Select project (if applicable)</option>
              <option value="neural-network">Neural Network Analysis</option>
              <option value="microbiome">Microbiome Research</option>
              <option value="protein-analysis">Protein Analysis Study</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
              Attachments
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
              <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-600 dark:text-slate-400 mb-2">Drop files here or click to browse</p>
              <button
                type="button"
                className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Choose Files
              </button>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                setActiveTab('myTickets');
                setNewTicket({
                  category: '',
                  priority: 'medium',
                  subject: '',
                  description: '',
                  relatedProject: '',
                  attachments: []
                });
              }}
              className="px-6 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center space-x-2 transition-all duration-300 hover:scale-105"
            >
              <Send className="w-4 h-4" />
              <span>Submit Ticket</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderKnowledgeBase = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
        <div className="mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Knowledge Base</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">Find answers to common questions</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {knowledgeBaseCategories.map((category) => {
            const Icon = category.icon;
            const colorClasses = {
              blue: 'text-blue-600 dark:text-blue-400 bg-blue-100/80 dark:bg-blue-900/30',
              green: 'text-green-600 dark:text-green-400 bg-green-100/80 dark:bg-green-900/30',
              purple: 'text-purple-600 dark:text-purple-400 bg-purple-100/80 dark:bg-purple-900/30',
              orange: 'text-orange-600 dark:text-orange-400 bg-orange-100/80 dark:bg-orange-900/30',
              red: 'text-red-600 dark:text-red-400 bg-red-100/80 dark:bg-red-900/30',
              indigo: 'text-indigo-600 dark:text-indigo-400 bg-indigo-100/80 dark:bg-indigo-900/30',
            };

            return (
                <div
                  key={category.id}
                  className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 sm:p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 ${colorClasses[category.color]} rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-sm sm:text-base">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {category.articles} articles
                  </p>
                </div>
            );
          })}
        </div>

        {/* Personal Assistance Section */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 sm:p-6">
          <div className="flex items-center space-x-2 mb-3">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-blue-800 dark:text-blue-200 text-sm sm:text-base">Need Personal Assistance?</h3>
          </div>
          <p className="text-blue-700 dark:text-blue-300 mb-4 text-xs sm:text-sm">
            Can't find what you're looking for? Our support team is available 24/7 to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-105">
              <MessageCircle className="w-4 h-4" />
              <span>Start Live Chat</span>
            </button>
            <button className="bg-white dark:bg-slate-700 border border-blue-300 dark:border-blue-600 text-blue-600 dark:text-blue-400 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center space-x-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 hover:scale-105">
              <PhoneIcon className="w-4 h-4" />
              <span className="hidden sm:inline">+1 (555) 123-4567</span>
              <span className="sm:hidden">Call Support</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );


  const TicketDetailModal = ({ ticket }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden flex">
        {/* Left side - Conversation */}
        <div className="flex-1 flex flex-col">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{ticket.title}</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-500 dark:text-slate-400">{ticket.id}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                    {ticket.status}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowTicketDetail(null)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Conversation */}
          <div className="flex-1 p-6 overflow-y-auto">
            {ticket.conversation ? (
              <div className="space-y-6">
                {ticket.conversation.map((message, index) => (
                  <div key={index} className={`flex ${message.isSupport ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-3xl ${message.isSupport ? 'order-2' : 'order-1'}`}>
                      <div className={`p-4 rounded-2xl ${
                        message.isSupport
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                          : 'bg-blue-600 text-white'
                      }`}>
                        <p className="text-sm leading-relaxed">{message.message}</p>
                      </div>
                      <div className={`flex items-center mt-2 text-xs text-slate-500 dark:text-slate-400 ${
                        message.isSupport ? 'justify-start' : 'justify-end'
                      }`}>
                        <span>{message.user} • {message.time}</span>
                      </div>
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      message.isSupport
                        ? 'bg-green-500 text-white order-1 mr-3'
                        : 'bg-blue-600 text-white order-2 ml-3'
                    }`}>
                      {message.isSupport ? 'ST' : 'DR'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="text-slate-500 dark:text-slate-400">No conversation yet</p>
              </div>
            )}
          </div>

          {/* Reply Input */}
          <div className="p-6 border-t border-slate-200 dark:border-slate-700">
            <div className="flex space-x-3">
              <input
                type="text"
                placeholder="Type your response..."
                className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right side - Ticket Details */}
        <div className="w-80 bg-slate-50 dark:bg-slate-900/50 border-l border-slate-200 dark:border-slate-700 p-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Ticket Details</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Priority</label>
              <div className={`inline-flex items-center mt-1 px-2 py-1 rounded text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                {ticket.priority}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Category</label>
              <p className="text-sm text-slate-900 dark:text-white mt-1">{ticket.category}</p>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Created</label>
              <p className="text-sm text-slate-900 dark:text-white mt-1">{ticket.created}</p>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Last Updated</label>
              <p className="text-sm text-slate-900 dark:text-white mt-1">{ticket.updated}</p>
            </div>

            {ticket.assignedTo && (
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Assigned To</label>
                <p className="text-sm text-slate-900 dark:text-white mt-1">{ticket.assignedTo}</p>
              </div>
            )}

            {ticket.relatedProject && (
              <div>
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Related Project</label>
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">{ticket.relatedProject}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'myTickets':
        return renderMyTickets();
      case 'newTicket':
        return renderNewTicket();
      case 'knowledgeBase':
        return renderKnowledgeBase();
      default:
        return renderMyTickets();
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6 lg:py-8">
      <div className="px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">Support Center</h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Get help with your research platform experience</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-1 mb-6 sm:mb-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
          <nav className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center sm:justify-start space-x-2 px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/30'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {renderTabContent()}
        </div>
      </div>

      {/* Modals */}
      {showTicketDetail && <TicketDetailModal ticket={showTicketDetail} />}
    </div>
  );
}

export default Support;
