import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Activity,
  Users,
  Clock,
  Target,
  Award,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  ChevronDown,
  ArrowUp,
  ArrowDown,
  Zap,
  CheckCircle,
  AlertTriangle,
  PieChart,
  LineChart,
  Eye,
  Settings
} from 'lucide-react';

function LabAnalytics() {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalTests: 1247,
      completedTests: 1156,
      pendingTests: 91,
      averageProcessingTime: '2.4 hours',
      efficiency: 92.7,
      qualityScore: 98.2
    },
    trends: {
      testsCompleted: [
        { date: '2024-01-08', value: 45 },
        { date: '2024-01-09', value: 52 },
        { date: '2024-01-10', value: 48 },
        { date: '2024-01-11', value: 61 },
        { date: '2024-01-12', value: 58 },
        { date: '2024-01-13', value: 67 },
        { date: '2024-01-14', value: 72 }
      ],
      efficiency: [
        { date: '2024-01-08', value: 89.2 },
        { date: '2024-01-09', value: 91.5 },
        { date: '2024-01-10', value: 88.7 },
        { date: '2024-01-11', value: 93.1 },
        { date: '2024-01-12', value: 90.8 },
        { date: '2024-01-13', value: 94.2 },
        { date: '2024-01-14', value: 92.7 }
      ]
    },
    equipment: [
      { name: 'Mass Spectrometer', utilization: 87, status: 'active', tests: 234 },
      { name: 'PCR Machine', utilization: 92, status: 'active', tests: 189 },
      { name: 'Centrifuge', utilization: 78, status: 'maintenance', tests: 156 },
      { name: 'Microscope', utilization: 65, status: 'active', tests: 98 },
      { name: 'Sequencer', utilization: 94, status: 'active', tests: 267 }
    ],
    staff: [
      { name: 'Dr. Sarah Chen', tests: 89, efficiency: 96.2, specialization: 'Genomics' },
      { name: 'Dr. Michael Johnson', tests: 76, efficiency: 94.8, specialization: 'Proteomics' },
      { name: 'Dr. Emily Davis', tests: 82, efficiency: 92.1, specialization: 'Pathology' },
      { name: 'Dr. James Wilson', tests: 71, efficiency: 89.7, specialization: 'Biochemistry' }
    ],
    categories: [
      { name: 'Genomics', tests: 342, percentage: 27.4, trend: 'up' },
      { name: 'Proteomics', tests: 298, percentage: 23.9, trend: 'up' },
      { name: 'Pathology', tests: 267, percentage: 21.4, trend: 'down' },
      { name: 'Biochemistry', tests: 189, percentage: 15.2, trend: 'up' },
      { name: 'Microbiology', tests: 151, percentage: 12.1, trend: 'stable' }
    ]
  };

  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'maintenance':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      case 'offline':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <ArrowUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <ArrowDown className="w-4 h-4 text-red-500" />;
      default:
        return <div className="w-4 h-4 bg-gray-300 rounded-full"></div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6 lg:py-8">
      <div className="px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 lg:mb-4 tracking-tight">
            Lab Analytics
          </h1>
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-500 dark:text-gray-400 font-medium">
            Comprehensive insights and performance metrics for your laboratory operations
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 sm:gap-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 sm:px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>

              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="px-3 sm:px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-xs sm:text-sm text-slate-700 dark:text-white"
              >
                <option value="overview">Overview</option>
                <option value="equipment">Equipment</option>
                <option value="staff">Staff Performance</option>
                <option value="categories">Test Categories</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <button
                onClick={refreshData}
                disabled={isLoading}
                className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>

      {/* Key Metrics */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-6 sm:mb-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Key Performance Indicators</h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 font-medium">Real-time metrics for the selected time period</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {[
            { 
              title: 'Total Tests', 
              value: formatNumber(analyticsData.overview.totalTests), 
              icon: BarChart3, 
              color: 'blue',
              change: '+12.5%',
              trend: 'up'
            },
            { 
              title: 'Completed', 
              value: formatNumber(analyticsData.overview.completedTests), 
              icon: CheckCircle, 
              color: 'green',
              change: '+8.2%',
              trend: 'up'
            },
            { 
              title: 'Pending', 
              value: analyticsData.overview.pendingTests, 
              icon: Clock, 
              color: 'yellow',
              change: '-5.1%',
              trend: 'down'
            },
            { 
              title: 'Avg Processing', 
              value: analyticsData.overview.averageProcessingTime, 
              icon: Activity, 
              color: 'purple',
              change: '-15.3%',
              trend: 'down'
            },
            { 
              title: 'Efficiency', 
              value: `${analyticsData.overview.efficiency}%`, 
              icon: Target, 
              color: 'indigo',
              change: '+3.7%',
              trend: 'up'
            },
            { 
              title: 'Quality Score', 
              value: `${analyticsData.overview.qualityScore}%`, 
              icon: Award, 
              color: 'emerald',
              change: '+1.2%',
              trend: 'up'
            }
          ].map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-4 sm:p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 group cursor-pointer">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-${metric.color}-50 dark:bg-${metric.color}-900/30 group-hover:scale-110 transition-all duration-300`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 text-${metric.color}-600 dark:text-${metric.color}-400`} />
                  </div>
                  <div className={`flex items-center space-x-1 text-xs sm:text-sm font-bold px-2 py-1 rounded-full ${
                    metric.trend === 'up' 
                      ? 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30' 
                      : 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
                  }`}>
                    {getTrendIcon(metric.trend)}
                    <span>{metric.change}</span>
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2 tracking-tight">{metric.value}</div>
                <h3 className="text-sm sm:text-[15px] font-semibold text-gray-600 dark:text-gray-300">{metric.title}</h3>
              </div>
            );
          })}
        </div>
      </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8">
          {/* Tests Completed Trend */}
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">Tests Completed</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">Daily completion trends</p>
              </div>
              <LineChart className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
            </div>
          
            <div className="h-48 sm:h-56 lg:h-64 bg-gradient-to-t from-blue-50 to-transparent dark:from-blue-900/20 dark:to-transparent rounded-xl flex items-end justify-between p-3 sm:p-4 space-x-1 sm:space-x-2">
              {analyticsData.trends.testsCompleted.map((data, index) => (
                <div key={index} className="flex flex-col items-center space-y-1 sm:space-y-2 flex-1">
                  <div 
                    className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-700 hover:to-blue-500"
                    style={{ height: `${(data.value / 80) * 100}%`, minHeight: '20px' }}
                  ></div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {new Date(data.date).toLocaleDateString('en-US', { weekday: 'short' })}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{data.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Efficiency Trend */}
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">Lab Efficiency</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">Performance percentage over time</p>
              </div>
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
            </div>
            
            <div className="h-48 sm:h-56 lg:h-64 bg-gradient-to-t from-green-50 to-transparent dark:from-green-900/20 dark:to-transparent rounded-xl flex items-end justify-between p-3 sm:p-4 space-x-1 sm:space-x-2">
              {analyticsData.trends.efficiency.map((data, index) => (
                <div key={index} className="flex flex-col items-center space-y-1 sm:space-y-2 flex-1">
                  <div 
                    className="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t-lg transition-all duration-500 hover:from-green-700 hover:to-green-500"
                    style={{ height: `${data.value}%`, minHeight: '20px' }}
                  ></div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {new Date(data.date).toLocaleDateString('en-US', { weekday: 'short' })}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{data.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Equipment Utilization */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] mb-6 sm:mb-8">
          <div className="mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">Equipment Utilization</h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium text-sm sm:text-base">Current status and usage statistics for laboratory equipment</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {analyticsData.equipment.map((equipment, index) => (
              <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-4 sm:p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 group cursor-pointer">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-purple-50 dark:bg-purple-900/30 group-hover:scale-110 transition-all duration-300">
                    <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(equipment.status)}`}>
                    {equipment.status}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2">
                  {equipment.name}
                </h3>

                <div className="mb-3 sm:mb-4">
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                    <span className="text-gray-500 dark:text-gray-400">Utilization</span>
                    <span className="font-bold text-gray-900 dark:text-white">{equipment.utilization}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        equipment.utilization >= 90 ? 'bg-gradient-to-r from-red-500 to-red-600' :
                        equipment.utilization >= 70 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                        'bg-gradient-to-r from-green-500 to-green-600'
                      }`}
                      style={{ width: `${equipment.utilization}%` }}
                    ></div>
                  </div>
                </div>

                <div className="text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center justify-between">
                    <span>Tests completed:</span>
                    <span className="font-bold text-gray-900 dark:text-white">{equipment.tests}</span>
                  </div>
                </div>
              </div>
          ))}
        </div>
      </div>

        {/* Staff Performance & Test Categories */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Staff Performance */}
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
            <div className="mb-4 sm:mb-6">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-2">Staff Performance</h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">Individual performance metrics</p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {analyticsData.staff.map((staff, index) => (
                <div key={index} className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-xl p-3 sm:p-4 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{staff.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{staff.specialization}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">{staff.efficiency}%</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Efficiency</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Tests: {staff.tests}</span>
                    <div className="w-20 sm:w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                      <div 
                        className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                        style={{ width: `${staff.efficiency}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Test Categories */}
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
            <div className="mb-4 sm:mb-6">
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-2">Test Categories</h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">Distribution by test type</p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {analyticsData.categories.map((category, index) => (
                <div key={index} className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 rounded-xl p-3 sm:p-4 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-300">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{category.name}</h4>
                      {getTrendIcon(category.trend)}
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">{category.tests}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{category.percentage}%</div>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        index % 5 === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                        index % 5 === 1 ? 'bg-gradient-to-r from-green-500 to-green-600' :
                        index % 5 === 2 ? 'bg-gradient-to-r from-purple-500 to-purple-600' :
                        index % 5 === 3 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
                        'bg-gradient-to-r from-pink-500 to-pink-600'
                      }`}
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LabAnalytics;
