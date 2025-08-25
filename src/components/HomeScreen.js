import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Target, 
  FileText, 
  Zap, 
  Shield,
  ChevronRight,
  Play,
  MessageCircle,
  Send,
  Search,
  FlaskConical,
  BarChart3,
  Globe,
  Sparkles,
  Brain,
  Database,
  ArrowRight,
  CheckCircle,
  Star,
  Beaker,
  Dna,
  Activity,
  TrendingUp,
  Award,
  Clock,
  MapPin,
  Filter,
  Settings,
  Microscope,
  Lock,
  Network,
  BadgeCheck
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

function HomeScreen() {
  const [darkMode, setDarkMode] = useState(false); // Changed to light mode by default to match screenshot
  const [chatInput, setChatInput] = useState('');
  const [activeTab, setActiveTab] = useState('Protein Analysis');
  const [isAssistantTyping, setIsAssistantTyping] = useState(false);
  const [assistantResponse, setAssistantResponse] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Initialize dark mode based on user preference or system preference
  useEffect(() => {
    // First check if user has a preference in localStorage
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedDarkMode !== null) {
      // Use saved preference if available
      setDarkMode(savedDarkMode === 'true');
    } else {
      // Otherwise check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
      localStorage.setItem('darkMode', prefersDark);
    }
    
    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      // Only update if user hasn't set a manual preference
      if (localStorage.getItem('darkMode') === null) {
        setDarkMode(e.matches);
      }
    };
    
    // Add listener with modern API
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    }
    
    // Cleanup
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      }
    };
  }, []);
  
  // Update localStorage when dark mode changes
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // Toggle dark mode with smooth transition
  const toggleDarkMode = () => {
    // Add transition class for smooth theme change
    document.documentElement.classList.add('theme-transition');
    
    // Toggle dark mode
    setDarkMode(!darkMode);
    
    // Remove transition class after transition completes
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 300);
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (chatInput.trim() === '') return;
    
    // Show typing indicator
    setIsAssistantTyping(true);
    setAssistantResponse('');
    
    // Simulate AI response after a short delay
    setTimeout(() => {
      const responses = [
        "I've found 5 labs specializing in " + chatInput + ". The top match is BioGenetics Research with a 95% compatibility score.",
        "Based on your query, I recommend connecting with Advanced Molecular Labs. They have expertise in this exact area.",
        "There are 8 certified labs matching your criteria. Would you like me to arrange an introduction with the top 3?",
        "I've analyzed your request and found QuantumBio Institute as an ideal match. They have state-of-the-art equipment for this research."
      ];
      
      // Pick a random response
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      // Type out the response character by character
      let i = 0;
      const typingInterval = setInterval(() => {
        setAssistantResponse(randomResponse.substring(0, i));
        i++;
        if (i > randomResponse.length) {
          clearInterval(typingInterval);
          setIsAssistantTyping(false);
        }
      }, 20);
      
    }, 800);
    
    setChatInput('');
  };
  
  const testimonials = [
    {
      id: 1,
      text: "AxisOne transformed how we collaborate. What used to take weeks now happens in days.",
      author: "Dr. Sarah Chen",
      position: "Principal Researcher, Stanford",
      initials: "SC",
      bgColor: "bg-blue-500"
    },
    {
      id: 2,
      text: "The platform's AI matching saved us months of searching for the right expertise.",
      author: "Dr. Michael Rodriguez",
      position: "Lab Director, MIT",
      initials: "MR",
      bgColor: "bg-indigo-500"
    },
    {
      id: 3,
      text: "Seamless integration with our existing workflows. Highly recommended!",
      author: "Dr. Emily Watson",
      position: "Research Scientist, Harvard",
      initials: "EW",
      bgColor: "bg-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50/50 via-white to-blue-50/30 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-800/30 transition-colors duration-300 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-blue-300/30 dark:border-blue-500/30 rounded-full animate-spin-slow"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 dark:from-indigo-500/20 dark:to-purple-500/20 rounded-lg rotate-45 animate-bounce-slow"></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 border border-green-300/40 dark:border-green-500/40 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-gradient-to-br from-pink-400/20 to-red-400/20 dark:from-pink-500/20 dark:to-red-500/20 rounded-full animate-ping"></div>
        
        {/* Interactive Hexagon Grid */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 dark:opacity-15">
          {[...Array(8)].map((_, row) => 
            [...Array(12)].map((_, col) => (
              <div
                key={`hex-${row}-${col}`}
                className="absolute w-16 h-16 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 dark:from-blue-500/20 dark:to-indigo-500/20 clip-path-hexagon animate-pulse-slow"
                style={{
                  left: `${col * 14}%`,
                  top: `${row * 12}%`,
                  animationDelay: `${(row + col) * 0.3}s`,
                  animationDuration: '4s'
                }}
              />
            ))
          )}
        </div>
        
        {/* DNA Helix Animation */}
        <div className="absolute top-1/2 left-0 w-full h-64 opacity-20 dark:opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 dark:bg-blue-300 rounded-full animate-float"
              style={{
                left: `${(i * 5) % 100}%`,
                top: `${20 + Math.sin(i * 0.3) * 30}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '4s'
              }}
            />
          ))}
        </div>
        
        {/* Molecular Connections */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={`molecule-${i}`}
              className="absolute w-1 h-1 bg-indigo-400/60 dark:bg-indigo-300/60 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="animatedGrid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.1" className="animate-pulse">
                  <animate attributeName="stroke-opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite"/>
                </path>
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#animatedGrid)" />
          </svg>
        </div>
        
        {/* Floating Tech Icons */}
        <div className="absolute top-1/4 left-1/3 w-8 h-8 text-blue-400/30 dark:text-blue-300/30 animate-float-fast">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div className="absolute bottom-1/3 right-1/4 w-6 h-6 text-indigo-400/30 dark:text-indigo-300/30 animate-float-fast" style={{animationDelay: '1s'}}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </div>
      </div>
      
      {/* Gradient Orbs with Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/20 via-indigo-400/20 to-purple-400/20 dark:from-blue-500/20 dark:via-indigo-500/20 dark:to-purple-500/20 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-gradient-to-br from-green-400/20 via-teal-400/20 to-cyan-400/20 dark:from-green-500/20 dark:via-teal-500/20 dark:to-cyan-500/20 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-gradient-to-br from-pink-400/20 via-rose-400/20 to-red-400/20 dark:from-pink-500/20 dark:via-rose-500/20 dark:to-red-500/20 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Floating Particles with Physics-like Movement */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <div 
            key={`particle-${i}`} 
            className="absolute rounded-full bg-gradient-to-br from-blue-400/30 to-indigo-400/30 dark:from-blue-300/40 dark:to-indigo-300/40 animate-float"
            style={{
              width: `${3 + Math.random() * 8}px`,
              height: `${3 + Math.random() * 8}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${8 + Math.random() * 12}s`,
              animationDelay: `${Math.random() * 5}s`,
              animationTimingFunction: 'ease-in-out'
            }}
          />
        ))}
      </div>
      
      {/* Navigation Header */}
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Hero Section with Apple-inspired Glassmorphism */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-800/30">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60 dark:opacity-40"
          >
            <source src={'/network.mp4'} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Video overlay gradient - lighter for better video visibility */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-blue-50/60 to-indigo-50/70 dark:from-gray-900/70 dark:via-gray-800/60 dark:to-gray-700/70"></div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 z-10">
          <div className="absolute top-0 left-0 w-full h-full">
            {/* Animated gradient circles - reduced intensity for video background */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/5 via-indigo-400/5 to-purple-400/5 dark:from-blue-500/10 dark:via-indigo-500/10 dark:to-purple-500/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-cyan-400/5 via-blue-400/5 to-indigo-400/5 dark:from-cyan-500/10 dark:via-blue-500/10 dark:to-indigo-500/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-gradient-to-br from-fuchsia-400/5 via-purple-400/5 to-pink-400/5 dark:from-fuchsia-500/10 dark:via-purple-500/10 dark:to-pink-500/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
          </div>
          
          {/* Subtle grid pattern - reduced for video background */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6IiBzdHJva2U9InJnYmEoMTQ0LCAxNDQsIDI1NSwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIuNSIvPjxwYXRoIGQ9Ik0wIDMwaDMwdjMwSDB6IiBzdHJva2U9InJnYmEoMTQ0LCAxNDQsIDI1NSwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIuNSIvPjwvZz48L3N2Zz4=')] opacity-10 dark:opacity-5"></div>
          
          {/* Floating particles - reduced for video background */}
          {[...Array(20)].map((_, i) => (
            <div 
              key={`hero-particle-${i}`} 
              className="absolute rounded-full bg-white/10 dark:bg-white/5 animate-float"
              style={{
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDuration: `${10 + Math.random() * 20}s`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content - Left Side with enhanced typography */}
            <div className="space-y-8 relative">
              {/* Subtle glow effect behind the title */}
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-400/10 dark:bg-blue-500/20 rounded-full filter blur-3xl"></div>
              
              <div className="relative">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight drop-shadow-sm dark:drop-shadow-lg">
                Connect Research with
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 drop-shadow-none"> World-Class Labs</span>
              </h1>
              
                <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed max-w-2xl mt-6 drop-shadow-sm backdrop-blur-sm bg-white/20 dark:bg-gray-900/20 p-4 rounded-lg border border-white/30 dark:border-gray-700/30">
                Discover laboratories, collaborate with experts, and accelerate breakthroughs.
              </p>
              </div>

              {/* Apple-style buttons with subtle hover effects */}
              <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                <Link to="/researcher-dashboard" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 backdrop-blur-sm inline-flex items-center">
                  <span>Get Started</span>
                </Link>
                <button className="px-6 py-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm text-slate-900 dark:text-white rounded-xl font-medium border border-white/20 dark:border-slate-700/50 hover:bg-white dark:hover:bg-slate-700 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105">
                  <span>Join Network</span>
                </button>
              </div>
            </div>

            {/* AI Assistant Section - Right Side with glassmorphism */}
            <div className="relative">
              {/* Glow effect behind the card */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-400/20 dark:bg-indigo-500/30 rounded-full filter blur-3xl"></div>
              
              {/* Apple-inspired glassmorphic card */}
              <div className="relative backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 overflow-hidden transition-all duration-300">
                <div className="bg-gradient-to-br from-blue-50/90 to-indigo-50/90 dark:from-gray-800/95 dark:to-gray-900/95 backdrop-blur-sm px-5 py-4 border-b border-white/20 dark:border-gray-700/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-blue-400 dark:to-indigo-500 rounded-lg flex items-center justify-center shadow-md">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-slate-900 dark:text-white">AI Research Assistant</h3>
                      <p className="text-sm text-slate-600 dark:text-blue-200/80">Find the perfect lab for your research</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-5 dark:bg-gray-900/50">
                  {/* Interactive AI Assistant interface */}
                  <div className="relative bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 dark:from-blue-500 dark:via-blue-400 dark:to-indigo-500 text-white px-6 py-5 rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer">
                    {/* Animated background elements */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48Y2lyY2xlIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjIpIiBjeD0iMTAiIGN5PSIxMCIgcj0iMyIvPjwvZz48L3N2Zz4=')] opacity-20 mix-blend-overlay"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-400/20 to-indigo-400/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                    
                    <div className="flex items-center space-x-4 relative z-10">
                      <div className="w-12 h-12 bg-white/30 dark:bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner-glass group-hover:scale-110 transition-transform duration-300">
                        <Sparkles className="w-6 h-6 text-white animate-pulse-slow" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center">
                          <span className="text-lg font-medium">Get Intelligent Research Assistance</span>
                          <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                        <p className="text-sm text-white/90 mt-1">Advanced AI to match your research needs with perfect labs</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Chat interface with modern minimal design */}
                  <div className="mt-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-5 rounded-xl border border-white/30 dark:border-gray-700/30 shadow-glass dark:shadow-glass-dark">
                    {/* Progress dots */}
                    <div className="flex items-center justify-center mb-5">
                      <div className="flex space-x-2">
                        {[...Array(4)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'bg-blue-600 dark:bg-blue-400 scale-110' : 'bg-slate-300 dark:bg-slate-600'}`}
                          />
                        ))}
                      </div>
                    </div>
                    
                    {/* Question prompt */}
                    <div className="text-base text-slate-800 dark:text-blue-100 mb-5 font-medium">
                      What type of research analysis do you need?
                    </div>
                    
                    {/* Analysis options with modern hover effects */}
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {[
                        "Protein Structure Analysis",
                        "DNA/RNA Sequencing",
                        "Cell Culture Studies",
                        "Mass Spectrometry"
                      ].map((option, i) => (
                        <div 
                          key={i}
                          className="bg-white dark:bg-slate-700 p-3 rounded-lg text-sm text-center text-slate-800 dark:text-blue-100 border border-slate-200/50 dark:border-indigo-800/30 shadow-sm hover:shadow-md hover:bg-blue-50 dark:hover:bg-indigo-900/50 transition-all duration-300 cursor-pointer hover:scale-102 hover:border-blue-200 dark:hover:border-indigo-700"
                        >
                          {option}
                      </div>
                      ))}
                    </div>
                    
                    {/* Chat input with modern design */}
                    <div className="relative mt-6">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Ask about your research needs..."
                        className="w-full px-5 py-3.5 pr-14 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm border border-gray-200/70 dark:border-gray-600/30 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300/60 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-blue-400/50 shadow-sm transition-all duration-300"
                      />
                      <button 
                        onClick={handleChatSubmit}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 rounded-lg flex items-center justify-center shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                      >
                        <Send className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    
                    {/* Show typing indicator or response - simplified without bubble transition */}
                    {(isAssistantTyping || assistantResponse) && (
                      <div className="mt-5 p-4 bg-blue-50/90 dark:bg-blue-900/30 backdrop-blur-md rounded-xl border border-blue-100/50 dark:border-blue-800/30 shadow-sm">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 rounded-full flex items-center justify-center mt-0.5 shadow-md">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            {isAssistantTyping && !assistantResponse ? (
                              <div className="flex space-x-2 items-center h-5 pl-1">
                                <div className="h-4 w-16 bg-blue-200/50 dark:bg-blue-400/30 rounded-full animate-pulse"></div>
                              </div>
                            ) : (
                              <p className="text-sm text-slate-700 dark:text-blue-100 leading-relaxed">{assistantResponse}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with consistent glassmorphic cards */}
      <section className="py-20 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900/50 dark:to-gray-800/30 -z-10"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6IiBzdHJva2U9InJnYmEoMTQ0LCAxNDQsIDI1NSwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIuNSIvPjxwYXRoIGQ9Ik0wIDMwaDMwdjMwSDB6IiBzdHJva2U9InJnYmEoMTQ0LCAxNDQsIDI1NSwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIuNSIvPjwvZz48L3N2Zz4=')] opacity-30 dark:opacity-10 -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Stats Cards with consistent glassmorphic design */}
            {[
              {
                icon: <Network className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
                bgColor: "bg-blue-100 dark:bg-blue-900/30",
                title: "500+",
                subtitle: "Global Labs",
                description: "Certified worldwide"
              },
              {
                icon: <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
                bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
                title: "AI",
                subtitle: "Smart Matching",
                description: "Instant connections"
              },
              {
                icon: <BadgeCheck className="w-6 h-6 text-green-600 dark:text-green-400" />,
                bgColor: "bg-green-100 dark:bg-green-900/30",
                title: "100%",
                subtitle: "Secure",
                description: "Enterprise-grade"
              }
            ].map((stat, index) => (
              <div 
                key={index}
                className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 rounded-2xl p-8 shadow-glass dark:shadow-glass-dark border border-white/20 dark:border-gray-700/50 flex flex-col items-center text-center transform hover:scale-105 transition-all duration-300"
              >
                <div className={`w-14 h-14 ${stat.bgColor} rounded-full flex items-center justify-center mb-5 shadow-md`}>
                  {stat.icon}
              </div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stat.title}</h3>
                <p className="text-base font-medium text-slate-700 dark:text-slate-300">{stat.subtitle}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{stat.description}</p>
            </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Choose Your Path Section with glassmorphic cards */}
      <section className="py-24 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 z-0">
          {/* Gradient orbs */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/5 via-indigo-400/5 to-purple-400/5 dark:from-blue-500/10 dark:via-indigo-500/10 dark:to-purple-500/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-br from-green-400/5 via-teal-400/5 to-cyan-400/5 dark:from-green-500/10 dark:via-teal-500/10 dark:to-cyan-500/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Choose Your Path
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Select your role to get started
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Role Cards with consistent glassmorphic design */}
            {[
              {
                icon: <Microscope className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
                bgColor: "bg-blue-100 dark:bg-blue-900/30",
                title: "Researcher",
                description: "Submit research requests and find lab partners",
                buttonText: "Get Started",
                buttonColor: "from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              },
              {
                icon: <FlaskConical className="w-8 h-8 text-green-600 dark:text-green-400" />,
                bgColor: "bg-green-100 dark:bg-green-900/30",
                title: "Lab Owner",
                description: "Connect your lab with global researchers",
                buttonText: "Register Lab",
                buttonColor: "from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
              },
              {
                icon: <Shield className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
                bgColor: "bg-purple-100 dark:bg-purple-900/30",
                title: "Compliance Officer",
                description: "Ensure compliance and quality standards",
                buttonText: "Access Tools",
                buttonColor: "from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700"
              }
            ].map((role, index) => (
              <div 
                key={index}
                className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 rounded-2xl p-8 shadow-glass dark:shadow-glass-dark border border-white/20 dark:border-gray-700/50 transition-all duration-300 hover:shadow-glass-strong hover:scale-105 flex flex-col"
              >
                <div className="flex justify-center mb-8">
                  <div className={`w-20 h-20 ${role.bgColor} rounded-full flex items-center justify-center shadow-lg`}>
                    {role.icon}
                </div>
              </div>
              
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 text-center">
                  {role.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-400 mb-8 text-center">
                  {role.description}
                </p>
                
                <div className="mt-auto">
                  <button className={`w-full px-5 py-3 bg-gradient-to-r ${role.buttonColor} text-white rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 group`}>
                    <span>{role.buttonText}</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section with consistent glassmorphic design */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-800/30">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6IiBzdHJva2U9InJnYmEoMTQ0LCAxNDQsIDI1NSwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIuNSIvPjxwYXRoIGQ9Ik0wIDMwaDMwdjMwSDB6IiBzdHJva2U9InJnYmEoMTQ0LCAxNDQsIDI1NSwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIuNSIvPjwvZz48L3N2Zz4=')] opacity-30 dark:opacity-10 -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose AxisOne?
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Built for researchers, by researchers. Our platform combines cutting-edge technology with deep scientific understanding.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature Cards with consistent glassmorphic design */}
            {[
              {
                icon: <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
                bgColor: "bg-blue-100 dark:bg-blue-900/30",
                title: "Global Laboratory Network",
                description: "Connect with 500+ certified laboratories worldwide."
              },
              {
                icon: <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
                bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
                title: "AI-Powered Matching",
                description: "Smart algorithms match your research needs instantly."
              },
              {
                icon: <Lock className="w-6 h-6 text-green-600 dark:text-green-400" />,
                bgColor: "bg-green-100 dark:bg-green-900/30",
                title: "Secure Collaboration",
                description: "Enterprise-grade security for your research data."
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 rounded-2xl p-6 shadow-glass dark:shadow-glass-dark border border-white/20 dark:border-gray-700/50 transition-all duration-300 hover:shadow-glass-strong hover:-translate-y-1"
              >
                <div className="flex items-center mb-5">
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-full flex items-center justify-center mr-4 shadow-md`}>
                    {feature.icon}
                </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
              </div>
                <p className="text-slate-600 dark:text-slate-400 ml-16">
                  {feature.description}
              </p>
            </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section with consistent glassmorphic design */}
      <section className="py-24 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 z-0">
          {/* Gradient orbs */}
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-br from-blue-400/5 via-indigo-400/5 to-purple-400/5 dark:from-blue-500/10 dark:via-indigo-500/10 dark:to-purple-500/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-pink-400/5 via-rose-400/5 to-red-400/5 dark:from-pink-500/10 dark:via-rose-500/10 dark:to-red-500/10 rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Trusted by Leading Researchers
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Join thousands of researchers who are accelerating discovery with AxisOne
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 rounded-2xl p-8 shadow-glass dark:shadow-glass-dark border border-white/20 dark:border-gray-700/50 transition-all duration-300 hover:shadow-glass-strong"
              >
                <div className="flex items-start mb-5">
                  <div className={`w-12 h-12 ${testimonial.bgColor} rounded-full flex items-center justify-center text-white font-medium text-sm mr-4 shadow-md`}>
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white text-lg">{testimonial.author}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.position}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                
                <p className="text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-10">
            <div className="flex space-x-3">
              {[0, 1, 2].map((dot) => (
                <button 
                  key={dot}
                  onClick={() => setActiveTestimonial(dot)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${activeTestimonial === dot ? 'bg-blue-600 scale-125' : 'bg-slate-300 dark:bg-slate-600'}`}
                  aria-label={`Go to testimonial ${dot + 1}`}
                />
              ))}
            </div>
          </div>
          
          <div className="flex justify-center mt-16">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-3 group hover:scale-105">
              <span>Start Your Research Journey</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default HomeScreen;