import React, { useState } from 'react';
import {
  Bell,
  Shield,
  Lock,
  Settings as SettingsIcon,
  HardDrive,
  CreditCard,
  Mail,
  Users,
  MessageSquare,
  Calendar,
  Clock,
  Globe,
  Download,
  Trash2,
  AlertTriangle,
  Eye,
  Key,
  Smartphone
} from 'lucide-react';

function Settings() {
  const [activeTab, setActiveTab] = useState('notifications');
  const [settings, setSettings] = useState({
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
  });

  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: SettingsIcon },
    { id: 'data-storage', label: 'Data & Storage', icon: HardDrive },
    { id: 'billing', label: 'Billing', icon: CreditCard }
  ];

  const handleToggle = (settingKey) => {
    setSettings(prev => ({
      ...prev,
      [settingKey]: !prev[settingKey]
    }));
    setShowUnsavedWarning(true);
  };

  const handleDropdownChange = (settingKey, value) => {
    setSettings(prev => ({
      ...prev,
      [settingKey]: value
    }));
    setShowUnsavedWarning(true);
  };

  const ToggleSwitch = ({ checked, onChange, disabled = false }) => (
    <button
      onClick={onChange}
      disabled={disabled}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 ${
        checked
          ? 'bg-blue-600'
          : 'bg-gray-200 dark:bg-gray-700'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  const renderNotifications = () => (
    <div className="space-y-8">
      {showUnsavedWarning && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            <span className="text-sm text-yellow-800 dark:text-yellow-200">You have unsaved changes</span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setShowUnsavedWarning(false)}
              className="text-sm text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-300"
            >
              Reset
            </button>
            <button className="bg-yellow-600 hover:bg-yellow-700 text-white text-sm px-4 py-1.5 rounded-lg font-medium">
              Save Changes
            </button>
          </div>
        </div>
      )}

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Email Notifications</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Control what emails you receive from the platform</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Project Updates</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Get notified about project progress and milestones</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.projectUpdates}
              onChange={() => handleToggle('projectUpdates')}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Team Invitations</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Receive emails when invited to join projects</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.teamInvitations}
              onChange={() => handleToggle('teamInvitations')}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <MessageSquare className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Lab Responses</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Get notified when laboratories respond to your requests</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.labResponses}
              onChange={() => handleToggle('labResponses')}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Weekly Digest</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Summary of your research activity and updates</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.weeklyDigest}
              onChange={() => handleToggle('weeklyDigest')}
            />
          </div>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Push Notifications</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Real-time notifications in your browser</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Desktop Notifications</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Show notifications on your desktop</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.desktopNotifications}
              onChange={() => handleToggle('desktopNotifications')}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Task Reminders</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Remind me about upcoming deadlines and tasks</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.taskReminders}
              onChange={() => handleToggle('taskReminders')}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacy = () => (
    <div className="space-y-8">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Profile Visibility</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Control who can see your profile information</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Eye className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Profile Visibility</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Who can see your basic profile information</p>
              </div>
            </div>
            <select 
              value={settings.profileVisibility}
              onChange={(e) => handleDropdownChange('profileVisibility', e.target.value)}
              className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="organization">Organization</option>
              <option value="team-members">Team Members</option>
              <option value="private">Private</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Project Visibility</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Who can see your project involvement</p>
              </div>
            </div>
            <select 
              value={settings.projectVisibility}
              onChange={(e) => handleDropdownChange('projectVisibility', e.target.value)}
              className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="team-members">Team Members</option>
              <option value="organization">Organization</option>
              <option value="private">Private</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Communication Preferences</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Control how others can contact you</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <MessageSquare className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Direct Messages</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Allow others to send you direct messages</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.directMessages}
              onChange={() => handleToggle('directMessages')}
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Project Invitations</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Allow others to invite you to projects</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.projectInvitations}
              onChange={() => handleToggle('projectInvitations')}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-8">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Account Security</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Protect your account with additional security measures</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Smartphone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Add an extra layer of security to your account</p>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg font-medium">
              Enable 2FA
            </button>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Session Timeout</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Automatically log out after inactivity</p>
              </div>
            </div>
            <select className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white">
              <option value="24-hours">24 hours</option>
              <option value="12-hours">12 hours</option>
              <option value="6-hours">6 hours</option>
              <option value="1-hour">1 hour</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Login Notifications</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Get notified of new login attempts</p>
              </div>
            </div>
            <ToggleSwitch 
              checked={settings.loginNotifications}
              onChange={() => handleToggle('loginNotifications')}
            />
          </div>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">API & Integrations</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Manage external access to your account</p>
        
        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
          <div className="flex items-center space-x-3">
            <Key className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">API Access</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Allow third-party applications to access your data</p>
            </div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg font-medium">
            Manage Keys
          </button>
        </div>
      </div>
    </div>
  );

  const renderPreferences = () => (
    <div className="space-y-8">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Appearance</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Customize how the platform looks and feels</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <SettingsIcon className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Theme</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Choose your preferred color scheme</p>
              </div>
            </div>
            <select 
              value={settings.theme}
              onChange={(e) => handleDropdownChange('theme', e.target.value)}
              className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Globe className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Language</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Select your preferred language</p>
              </div>
            </div>
            <select 
              value={settings.language}
              onChange={(e) => handleDropdownChange('language', e.target.value)}
              className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white"
            >
              <option value="english">English</option>
              <option value="spanish">Spanish</option>
              <option value="french">French</option>
              <option value="german">German</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Regional Settings</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Configure date, time, and currency formats</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Timezone</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Your local timezone for scheduling</p>
              </div>
            </div>
            <select 
              value={settings.timezone}
              onChange={(e) => handleDropdownChange('timezone', e.target.value)}
              className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white"
            >
              <option value="eastern-time">Eastern Time</option>
              <option value="central-time">Central Time</option>
              <option value="mountain-time">Mountain Time</option>
              <option value="pacific-time">Pacific Time</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Date Format</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">How dates are displayed</p>
              </div>
            </div>
            <select 
              value={settings.dateFormat}
              onChange={(e) => handleDropdownChange('dateFormat', e.target.value)}
              className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white"
            >
              <option value="mm-dd-yyyy">MM/DD/YYYY</option>
              <option value="dd-mm-yyyy">DD/MM/YYYY</option>
              <option value="yyyy-mm-dd">YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDataStorage = () => (
    <div className="space-y-8">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Data Export</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Download your data and research history</p>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Download className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Export Profile Data</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Download your profile information and settings</p>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg font-medium">
              Download
            </button>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <div className="flex items-center space-x-3">
              <Download className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Export Project Data</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Download all your project data and collaborations</p>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg font-medium">
              Download
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Data Management</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Manage your stored data and storage usage</p>
        
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <HardDrive className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Storage Usage</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">2.4 GB of 10 GB used</p>
                </div>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">24%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '24%' }}></div>
            </div>
          </div>

          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              <h4 className="font-medium text-red-800 dark:text-red-200">Danger Zone</h4>
            </div>
            <p className="text-sm text-red-700 dark:text-red-300 mb-4">
              These actions are permanent and cannot be undone. Please proceed with caution.
            </p>
            <button className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-lg font-medium flex items-center space-x-2">
              <Trash2 className="w-4 h-4" />
              <span>Delete All Data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBilling = () => (
    <div className="space-y-8">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Subscription</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Manage your AxisOne subscription and billing</p>
        
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-100">Professional Plan</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">Full access to all research collaboration features</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">Next billing: March 15, 2025 • $49/month</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-900 dark:text-blue-100">$49</div>
              <div className="text-sm text-blue-600 dark:text-blue-400">per month</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Payment Method</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Manage your payment information</p>
        
        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
          <div className="flex items-center space-x-3">
            <CreditCard className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">•••• •••• •••• 4242</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Expires 12/2027</p>
            </div>
          </div>
          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium">
            Update
          </button>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Billing History</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">View your past invoices and payments</p>
        
        <div className="space-y-4">
          {[
            { date: 'Feb 15, 2025', plan: 'Professional Plan', amount: '$49.00', status: 'Paid' },
            { date: 'Jan 15, 2025', plan: 'Professional Plan', amount: '$49.00', status: 'Paid' },
            { date: 'Dec 15, 2024', plan: 'Professional Plan', amount: '$49.00', status: 'Paid' }
          ].map((invoice, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{invoice.date}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{invoice.plan}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-900 dark:text-white">{invoice.amount}</span>
                <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded-full">
                  {invoice.status}
                </span>
                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'notifications':
        return renderNotifications();
      case 'privacy':
        return renderPrivacy();
      case 'security':
        return renderSecurity();
      case 'preferences':
        return renderPreferences();
      case 'data-storage':
        return renderDataStorage();
      case 'billing':
        return renderBilling();
      default:
        return renderNotifications();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50/30 to-blue-50/20 dark:from-gray-900/30 dark:to-gray-800/20">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your account preferences and platform settings</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-xl p-1 mb-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-300">
          <nav className="flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/30'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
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
    </div>
  );
}

export default Settings;
