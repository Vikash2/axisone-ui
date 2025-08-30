import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Current view state
  currentView: 'dashboard',
  
  // Dark mode state
  darkMode: false,
  
  // Lab profile data
  labProfile: {
    name: 'Dr. Richardson',
    role: 'Lab Manager',
    organization: 'Stanford Research Institute',
    email: 'richardson@stanford.edu',
    avatar: 'DR',
    location: 'Stanford, CA'
  },
  
  // Dashboard metrics
  metrics: {
    totalRequests: 247,
    activeProjects: 18,
    labPartners: 127,
    successRate: '94%'
  },
  
  // Projects state
  projects: {
    activeProjects: [],
    completedProjects: [],
    currentPage: 1,
    viewMode: 'grid', // 'grid' or 'list'
    sortBy: 'recent',
    filterBy: 'all'
  },
  
  // Team state
  team: {
    members: [],
    currentPage: 1,
    searchTerm: '',
    statusFilter: 'all'
  },
  
  // Notifications state
  notifications: {
    items: [],
    unreadCount: 0,
    currentPage: 1,
    filterType: 'all'
  },
  
  // Settings state
  settings: {
    // Email Notifications
    projectUpdates: true,
    teamInvitations: true,
    labResponses: true,
    weeklyDigest: false,
    
    // Push Notifications
    desktopNotifications: true,
    taskReminders: true,
    
    // Privacy
    profileVisibility: 'organization',
    projectVisibility: 'team-members',
    directMessages: true,
    projectInvitations: true,
    
    // Security
    loginNotifications: true,
    
    // Preferences
    theme: 'system',
    language: 'english',
    timezone: 'eastern-time',
    dateFormat: 'mm-dd-yyyy'
  },
  
  // UI state
  ui: {
    sidebarCollapsed: false,
    showUserDropdown: false,
    showNotifications: false,
    loading: false,
    error: null
  }
};

export const labPersonaSlice = createSlice({
  name: 'labPersona',
  initialState,
  reducers: {
    // View management
    setCurrentView: (state, action) => {
      state.currentView = action.payload;
    },
    
    // Dark mode management
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    
    // Profile management
    updateLabProfile: (state, action) => {
      state.labProfile = { ...state.labProfile, ...action.payload };
    },
    
    // Metrics management
    updateMetrics: (state, action) => {
      state.metrics = { ...state.metrics, ...action.payload };
    },
    
    // Projects management
    setActiveProjects: (state, action) => {
      state.projects.activeProjects = action.payload;
    },
    setCompletedProjects: (state, action) => {
      state.projects.completedProjects = action.payload;
    },
    setProjectsPage: (state, action) => {
      state.projects.currentPage = action.payload;
    },
    setProjectsViewMode: (state, action) => {
      state.projects.viewMode = action.payload;
    },
    setProjectsSortBy: (state, action) => {
      state.projects.sortBy = action.payload;
    },
    setProjectsFilterBy: (state, action) => {
      state.projects.filterBy = action.payload;
    },
    addProject: (state, action) => {
      state.projects.activeProjects.push(action.payload);
    },
    updateProject: (state, action) => {
      const { id, updates } = action.payload;
      const projectIndex = state.projects.activeProjects.findIndex(p => p.id === id);
      if (projectIndex !== -1) {
        state.projects.activeProjects[projectIndex] = { 
          ...state.projects.activeProjects[projectIndex], 
          ...updates 
        };
      }
    },
    removeProject: (state, action) => {
      state.projects.activeProjects = state.projects.activeProjects.filter(
        p => p.id !== action.payload
      );
    },
    
    // Team management
    setTeamMembers: (state, action) => {
      state.team.members = action.payload;
    },
    setTeamPage: (state, action) => {
      state.team.currentPage = action.payload;
    },
    setTeamSearchTerm: (state, action) => {
      state.team.searchTerm = action.payload;
    },
    setTeamStatusFilter: (state, action) => {
      state.team.statusFilter = action.payload;
    },
    addTeamMember: (state, action) => {
      state.team.members.push(action.payload);
    },
    updateTeamMember: (state, action) => {
      const { id, updates } = action.payload;
      const memberIndex = state.team.members.findIndex(m => m.id === id);
      if (memberIndex !== -1) {
        state.team.members[memberIndex] = { 
          ...state.team.members[memberIndex], 
          ...updates 
        };
      }
    },
    removeTeamMember: (state, action) => {
      state.team.members = state.team.members.filter(m => m.id !== action.payload);
    },
    
    // Notifications management
    setNotifications: (state, action) => {
      state.notifications.items = action.payload;
      state.notifications.unreadCount = action.payload.filter(n => !n.read).length;
    },
    setNotificationsPage: (state, action) => {
      state.notifications.currentPage = action.payload;
    },
    setNotificationsFilter: (state, action) => {
      state.notifications.filterType = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.items.unshift(action.payload);
      if (!action.payload.read) {
        state.notifications.unreadCount += 1;
      }
    },
    markNotificationRead: (state, action) => {
      const notification = state.notifications.items.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        notification.read = true;
        state.notifications.unreadCount -= 1;
      }
    },
    markNotificationUnread: (state, action) => {
      const notification = state.notifications.items.find(n => n.id === action.payload);
      if (notification && notification.read) {
        notification.read = false;
        state.notifications.unreadCount += 1;
      }
    },
    markAllNotificationsRead: (state) => {
      state.notifications.items.forEach(notification => {
        notification.read = true;
      });
      state.notifications.unreadCount = 0;
    },
    deleteNotification: (state, action) => {
      const notification = state.notifications.items.find(n => n.id === action.payload);
      if (notification && !notification.read) {
        state.notifications.unreadCount -= 1;
      }
      state.notifications.items = state.notifications.items.filter(n => n.id !== action.payload);
    },
    clearAllNotifications: (state) => {
      state.notifications.items = [];
      state.notifications.unreadCount = 0;
    },
    
    // Settings management
    updateSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    toggleSetting: (state, action) => {
      const settingKey = action.payload;
      state.settings[settingKey] = !state.settings[settingKey];
    },
    
    // UI state management
    setSidebarCollapsed: (state, action) => {
      state.ui.sidebarCollapsed = action.payload;
    },
    toggleSidebar: (state) => {
      state.ui.sidebarCollapsed = !state.ui.sidebarCollapsed;
    },
    setShowUserDropdown: (state, action) => {
      state.ui.showUserDropdown = action.payload;
    },
    toggleUserDropdown: (state) => {
      state.ui.showUserDropdown = !state.ui.showUserDropdown;
    },
    setShowNotifications: (state, action) => {
      state.ui.showNotifications = action.payload;
    },
    toggleNotifications: (state) => {
      state.ui.showNotifications = !state.ui.showNotifications;
    },
    setLoading: (state, action) => {
      state.ui.loading = action.payload;
    },
    setError: (state, action) => {
      state.ui.error = action.payload;
    },
    clearError: (state) => {
      state.ui.error = null;
    },
    
    // Reset state
    resetLabPersonaState: (state) => {
      return initialState;
    }
  },
});

// Action creators are generated for each case reducer function
export const {
  // View management
  setCurrentView,
  
  // Dark mode management
  setDarkMode,
  toggleDarkMode,
  
  // Profile management
  updateLabProfile,
  
  // Metrics management
  updateMetrics,
  
  // Projects management
  setActiveProjects,
  setCompletedProjects,
  setProjectsPage,
  setProjectsViewMode,
  setProjectsSortBy,
  setProjectsFilterBy,
  addProject,
  updateProject,
  removeProject,
  
  // Team management
  setTeamMembers,
  setTeamPage,
  setTeamSearchTerm,
  setTeamStatusFilter,
  addTeamMember,
  updateTeamMember,
  removeTeamMember,
  
  // Notifications management
  setNotifications,
  setNotificationsPage,
  setNotificationsFilter,
  addNotification,
  markNotificationRead,
  markNotificationUnread,
  markAllNotificationsRead,
  deleteNotification,
  clearAllNotifications,
  
  // Settings management
  updateSettings,
  toggleSetting,
  
  // UI state management
  setSidebarCollapsed,
  toggleSidebar,
  setShowUserDropdown,
  toggleUserDropdown,
  setShowNotifications,
  toggleNotifications,
  setLoading,
  setError,
  clearError,
  
  // Reset state
  resetLabPersonaState
} = labPersonaSlice.actions;

export default labPersonaSlice.reducer;
