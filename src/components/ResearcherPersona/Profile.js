import React, { useState } from 'react';
import {
  User,
  Activity,
  Settings,
  Edit2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar,
  Building,
  Users,
  TrendingUp,
  Award,
  Star,
  CheckCircle,
  Shield,
  Camera,
  Save,
  Eye,
  EyeOff,
  Bell,
  Lock,
  Briefcase,
  GraduationCap
} from 'lucide-react';

function Profile() {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    // Profile Information
    fullName: 'Dr. Richardson',
    email: 'richardson@stanford.edu',
    phone: '+1 (650) 555-0123',
    jobTitle: 'Principal Researcher',
    organization: 'Stanford Research Institute',
    organizationSize: '201-500 employees',
    organizationAddress: 'SVKQ+55C, Ayodhya Kunj - B, Ratakhami',
    location: 'Stanford, CA',
    website: 'https://profiles.stanford.edu/richardson',
    memberSince: 'January 2020',
    researchInterests: 'Cardiology',
    preferredLanguage: 'English',
    
    // About & Bio
    about: 'Leading researcher in molecular biology and protein structure analysis with over 15 years of experience. Passionate about advancing scientific discovery through collaborative research and innovative methodologies.',
    expertise: ['Molecular Biology', 'Protein Analysis', 'Bioinformatics', 'Research Management'],
    
    // Security Settings
    newPassword: '',
    confirmPassword: '',
    
    // Notification Preferences
    emailNotifications: true,
    labMatchAlerts: true,
    weeklySummary: false,
    marketingCommunications: false
  });

  // Profile Stats
  const profileStats = {
    projects: 24,
    collaborations: 127,
    publications: 89,
    citations: 2400
  };

  // Research Stats
  const researchStats = {
    totalRequests: 5,
    pendingProjects: 5,
    completedProjects: 0,
    partnerLabs: 0,
    successRate: '0%'
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    console.log('Saving profile data:', profileData);
    // Handle save logic here
  };

  const renderProfileTab = () => (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-32 relative"></div>
        <div className="px-6 md:px-8 pb-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 -mt-16 relative">
            {/* Avatar */}
            <div className="relative flex-shrink-0 z-10">
              <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white dark:border-slate-800 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group cursor-pointer">
                DR
              </div>
              <button className="absolute bottom-2 right-2 w-10 h-10 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 border border-slate-200 dark:border-slate-600 group-hover:bg-blue-50 dark:group-hover:bg-slate-600">
                <Camera className="w-5 h-5 text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex-1 w-full lg:w-auto text-center lg:text-left lg:mt-8">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 w-full">
                <div className="flex-1 space-y-2">
                  <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight">{profileData.fullName}</h1>
                  <p className="text-xl text-slate-600 dark:text-slate-300 font-medium">{profileData.jobTitle}</p>
                  <p className="text-lg text-slate-500 dark:text-slate-400">{profileData.organization}</p>
                </div>
                <div className="flex-shrink-0 lg:mt-2">
                  <button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 mx-auto lg:mx-0 shadow-lg hover:shadow-xl">
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:shadow-2xl hover:scale-105 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-700 border border-transparent transition-all duration-300 h-[120px] flex flex-col justify-center cursor-pointer group">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-all duration-300">
                <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{profileStats.projects}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">Projects</div>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:shadow-2xl hover:scale-105 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-200 dark:hover:border-green-700 border border-transparent transition-all duration-300 h-[120px] flex flex-col justify-center cursor-pointer group">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:bg-green-200 dark:group-hover:bg-green-800/50 transition-all duration-300">
                <Users className="w-6 h-6 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">{profileStats.collaborations}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">Collaborations</div>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:shadow-2xl hover:scale-105 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-200 dark:hover:border-purple-700 border border-transparent transition-all duration-300 h-[120px] flex flex-col justify-center cursor-pointer group">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:bg-purple-200 dark:group-hover:bg-purple-800/50 transition-all duration-300">
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">{profileStats.publications}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">Publications</div>
            </div>
            <div className="text-center p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:shadow-2xl hover:scale-105 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:border-amber-200 dark:hover:border-amber-700 border border-transparent transition-all duration-300 h-[120px] flex flex-col justify-center cursor-pointer group">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:bg-amber-200 dark:group-hover:bg-amber-800/50 transition-all duration-300">
                <Star className="w-6 h-6 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">{profileStats.citations}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">Citations</div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-8 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 group">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">About</h2>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
          {profileData.about}
        </p>
        
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Expertise</h3>
        <div className="flex flex-wrap gap-2">
          {profileData.expertise.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-8 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 group">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Email</div>
              <div className="font-medium text-slate-900 dark:text-white">{profileData.email}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
              <Building className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Organization</div>
              <div className="font-medium text-slate-900 dark:text-white">{profileData.organization}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Phone</div>
              <div className="font-medium text-slate-900 dark:text-white">{profileData.phone}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Location</div>
              <div className="font-medium text-slate-900 dark:text-white">{profileData.location}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Website</div>
              <div className="font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">{profileData.website}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Member Since</div>
              <div className="font-medium text-slate-900 dark:text-white">{profileData.memberSince}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Icons */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-8 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 group">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Verification & Trust</h2>
        <div className="flex flex-wrap gap-4">
          <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-full shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center transition-transform hover:scale-105">
            <div className="text-green-500 flex items-center text-sm font-medium">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Verified Researcher</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-full shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center transition-transform hover:scale-105">
            <div className="text-blue-500 flex items-center text-sm font-medium">
              <Shield className="w-5 h-5 mr-2" />
              <span>Secure Profile</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-full shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center transition-transform hover:scale-105">
            <div className="text-purple-500 flex items-center text-sm font-medium">
              <GraduationCap className="w-5 h-5 mr-2" />
              <span>Academic Verified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActivityTab = () => (
    <div className="space-y-6">
      {/* Research Stats */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Research Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="bg-slate-50 dark:bg-slate-700/30 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{researchStats.totalRequests}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Total Requests</div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/30 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-1">{researchStats.pendingProjects}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Pending Projects</div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/30 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">{researchStats.completedProjects}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Completed Projects</div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/30 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">{researchStats.partnerLabs}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Partner Labs</div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-700/30 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">{researchStats.successRate}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Success Rate</div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-slate-900 dark:text-white">Profile Updated</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Updated research interests and contact information</div>
              <div className="text-xs text-slate-400 dark:text-slate-500 mt-1">2 hours ago</div>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-slate-900 dark:text-white">Account Verified</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Your academic credentials have been verified</div>
              <div className="text-xs text-slate-400 dark:text-slate-500 mt-1">1 day ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="space-y-8">
      {/* Profile Settings */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Profile Settings</h2>
              <p className="text-slate-600 dark:text-slate-300 mt-1">Manage your account information and security settings</p>
            </div>
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={profileData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="Enter your email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Job Title
                </label>
                <input
                  type="text"
                  value={profileData.jobTitle}
                  onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="Enter your job title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Organization Phone
                </label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="+ 555-123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={profileData.organization}
                  onChange={(e) => handleInputChange('organization', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="Test Company"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Organization Address
                </label>
                <input
                  type="text"
                  value={profileData.organizationAddress}
                  onChange={(e) => handleInputChange('organizationAddress', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder="SVKQ+55C, Ayodhya Kunj - B, Ratakhami"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Organization Size
                </label>
                <select
                  value={profileData.organizationSize}
                  onChange={(e) => handleInputChange('organizationSize', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="1-50 employees">1-50 employees</option>
                  <option value="51-200 employees">51-200 employees</option>
                  <option value="201-500 employees">201-500 employees</option>
                  <option value="501-1000 employees">501-1000 employees</option>
                  <option value="1000+ employees">1000+ employees</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Preferred Language
                </label>
                <select
                  value={profileData.preferredLanguage}
                  onChange={(e) => handleInputChange('preferredLanguage', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                  <option value="Chinese">Chinese</option>
                </select>
              </div>
            </div>
            
            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Research Interests (Comma-separated)
              </label>
              <input
                type="text"
                value={profileData.researchInterests}
                onChange={(e) => handleInputChange('researchInterests', e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="Cardiology"
              />
            </div>
          </div>

          {/* Security Settings */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Security Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={profileData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className="w-full px-4 py-3 pr-12 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    placeholder="At least 8 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={profileData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="w-full px-4 py-3 pr-12 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    placeholder="Re-type new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
            
            {/* Password Security Tips */}
            <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
              <h4 className="font-medium text-slate-900 dark:text-white mb-2">Password Security Tips</h4>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Use at least 8 characters
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Include uppercase and lowercase letters
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Add numbers and special characters
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Avoid common words or personal information
                </li>
              </ul>
            </div>
          </div>

          {/* Notification Preferences */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Notification Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">Email Notifications</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Receive updates about your research requests</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profileData.emailNotifications}
                    onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">Lab Match Alerts</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Get notified when new labs match your criteria</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profileData.labMatchAlerts}
                    onChange={(e) => handleInputChange('labMatchAlerts', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">Weekly Summary</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Receive a weekly summary of your activity</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profileData.weeklySummary}
                    onChange={(e) => handleInputChange('weeklySummary', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">Marketing Communications</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">Receive updates about new features and promotions</div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profileData.marketingCommunications}
                    onChange={(e) => handleInputChange('marketingCommunications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab();
      case 'activity':
        return renderActivityTab();
      case 'settings':
        return renderSettingsTab();
      default:
        return renderProfileTab();
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">Profile</h1>
        <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">
          Manage your profile information and preferences
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="border-b border-slate-200 dark:border-slate-700">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                      : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fadeIn">
        {renderTabContent()}
      </div>
    </div>
  );
}

export default Profile;
