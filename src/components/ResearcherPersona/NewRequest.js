import React, { useState } from 'react';
import {
  FileText,
  Edit3,
  Upload,
  ChevronRight,
  ChevronLeft,
  Check,
  CheckCircle,
  Shield,
  Clock,
  DollarSign,
  Calendar,
  Plus,
  X,
  AlertCircle,
  FileUp,
  Microscope,
  FlaskConical,
  Dna,
  TestTube,
  Zap,
  BarChart3,
  Activity,
  Target,
  Award
} from 'lucide-react';

function NewRequest() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submissionMethod, setSubmissionMethod] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [formData, setFormData] = useState({
    // Research Overview
    projectTitle: '',
    researchType: '',
    projectDescription: '',
    
    // Project Requirements
    priorityLevel: 'standard',
    budgetRange: '',
    expectedTimeline: '',
    deliverables: [''],
    
    // Supporting Documents
    uploadedFiles: [],
    specialRequirements: '',
    
    // Manual Form Data
    researchArea: '',
    serviceType: '',
    projectTimeline: '',
    budgetRangeManual: '',
    certifications: [],
    supportingDocs: []
  });

  const steps = [
    { id: 0, title: 'Submission Method', icon: FileText },
    { id: 1, title: 'Research Overview', icon: Microscope },
    { id: 2, title: 'Project Requirements', icon: Target },
    { id: 3, title: 'Supporting Documents', icon: Upload }
  ];

  const manualSteps = [
    { id: 0, title: 'Submission Method', icon: FileText },
    { id: 1, title: 'Project Details', icon: FileText },
    { id: 2, title: 'Research Specifications', icon: Microscope },
    { id: 3, title: 'Timeline & Budget', icon: Calendar },
    { id: 4, title: 'Certifications', icon: Award },
    { id: 5, title: 'Supporting Documents', icon: Upload }
  ];

  const researchTypes = [
    { id: 'genomic', title: 'Genomic Sequencing', description: 'DNA/RNA analysis and sequencing', icon: Dna },
    { id: 'protein', title: 'Protein Analysis', description: 'Protein structure and function studies', icon: FlaskConical },
    { id: 'cell-culture', title: 'Cell Culture', description: 'Cell line development and analysis', icon: TestTube },
    { id: 'microscopy', title: 'Microscopy', description: 'Advanced imaging and visualization', icon: Microscope },
    { id: 'mass-spec', title: 'Mass Spectrometry', description: 'Molecular identification and quantification', icon: BarChart3 },
    { id: 'biochemical', title: 'Biochemical Assays', description: 'Enzyme and metabolic studies', icon: Activity },
    { id: 'histopathology', title: 'Histopathology', description: 'Tissue analysis and pathology', icon: Award },
    { id: 'other', title: 'Other', description: 'Custom research requirements', icon: Zap }
  ];

  const priorityOptions = [
    { id: 'standard', title: 'Standard', timeline: '2-4 weeks timeline', color: 'bg-slate-100 dark:bg-slate-700' },
    { id: 'priority', title: 'Priority', timeline: '1-2 weeks timeline', color: 'bg-blue-100 dark:bg-blue-900/30' },
    { id: 'urgent', title: 'Urgent', timeline: '3-7 days timeline', color: 'bg-red-100 dark:bg-red-900/30' }
  ];

  const certifications = [
    'CAP', 'CLIA', 'ISO 15189', 'ISO/IEC 17025', 'GLP', 'FDA', 'NABL', 'JCI', 'AABB',
    'WHO PQ', 'EPA', 'UKAS', 'COFRAC', 'DAKKS', 'ILAC MRA'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addDeliverable = () => {
    setFormData(prev => ({
      ...prev,
      deliverables: [...prev.deliverables, '']
    }));
  };

  const removeDeliverable = (index) => {
    setFormData(prev => ({
      ...prev,
      deliverables: prev.deliverables.filter((_, i) => i !== index)
    }));
  };

  const handleCertificationToggle = (cert) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications.includes(cert)
        ? prev.certifications.filter(c => c !== cert)
        : [...prev.certifications, cert]
    }));
  };

  // File upload handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const newFiles = Array.from(files).map(file => ({
      id: Date.now() + Math.random(),
      file: file,
      name: file.name,
      size: file.size,
      type: file.type,
      progress: 0
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    // Simulate upload progress
    newFiles.forEach(fileObj => {
      simulateUpload(fileObj.id);
    });
  };

  const simulateUpload = (fileId) => {
    const interval = setInterval(() => {
      setUploadedFiles(prev => 
        prev.map(file => {
          if (file.id === fileId) {
            const newProgress = Math.min(file.progress + 10, 100);
            return { ...file, progress: newProgress };
          }
          return file;
        })
      );
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setUploadedFiles(prev => 
        prev.map(file => 
          file.id === fileId ? { ...file, progress: 100 } : file
        )
      );
    }, 2000);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const nextStep = () => {
    const currentSteps = submissionMethod === 'manual' ? manualSteps : steps;
    if (currentStep < currentSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmissionMethodSelect = (method) => {
    setSubmissionMethod(method);
    if (method === 'upload') {
      // Skip to file upload step
      setCurrentStep(3);
    } else {
      // Go to manual form
      setCurrentStep(1);
    }
  };

  const renderProgressIndicator = () => {
    const currentSteps = submissionMethod === 'manual' ? manualSteps : steps;
    
    return (
      <div className="flex flex-col items-center justify-center mb-12">
        <div className="flex items-center space-x-4 mb-4">
          {currentSteps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;
            const isUpcoming = index > currentStep;

            return (
              <React.Fragment key={step.id}>
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : isCurrent 
                      ? 'bg-blue-600 border-blue-600 text-white animate-pulse'
                      : 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-400'
                }`}>
                  {isCompleted ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <span className="font-semibold">{index + 1}</span>
                  )}
                </div>
                {index < currentSteps.length - 1 && (
                  <div className={`h-1 w-20 transition-all duration-300 ${
                    isCompleted ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-600'
                  }`}></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        {/* Current Step Label */}
        {currentStep > 0 && (
          <div className="text-center">
            <p className="text-lg font-semibold text-slate-900 dark:text-white">
              {currentSteps[currentStep]?.title}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Step {currentStep} of {currentSteps.length - 1}
            </p>
          </div>
        )}
      </div>
    );
  };

  const renderSubmissionMethod = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Create New Research Request</h2>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-2">
          Submit your research requirements and connect with qualified
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          laboratories - Upload documents for AI-powered project extraction
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          or enter details manually
        </p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)]">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            How would you like to submit your research request?
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Upload Document Option */}
          <div 
            className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-8 text-center cursor-pointer shadow-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 ease-in-out border-2 border-transparent hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 group"
            onClick={() => handleSubmissionMethodSelect('upload')}
          >
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:shadow-xl group-hover:bg-blue-700 transition-all duration-300 ease-in-out">
              <FileText className="w-10 h-10 text-white transition-transform duration-300 group-hover:scale-110" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">Upload Document</h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300">
              Upload your research document (.txt, .docx, .pdf) and let AI extract project details.
            </p>
          </div>

          {/* Manual Entry Option */}
          <div 
            className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-8 text-center cursor-pointer shadow-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 ease-in-out border-2 border-transparent hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 group"
            onClick={() => handleSubmissionMethodSelect('manual')}
          >
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:shadow-xl group-hover:bg-blue-700 transition-all duration-300 ease-in-out">
              <Edit3 className="w-10 h-10 text-white transition-transform duration-300 group-hover:scale-110" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">Enter Details Manually</h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300">
              Fill in all project details manually in the form below.
            </p>
          </div>
        </div>


      </div>
    </div>
  );

  const renderResearchOverview = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Research Overview</h2>
        <p className="text-slate-600 dark:text-slate-300">Tell us about your research project</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        {/* Project Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Project Title *
          </label>
          <input
            type="text"
            value={formData.projectTitle}
            onChange={(e) => handleInputChange('projectTitle', e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            placeholder="Enter a descriptive title for your research project"
          />
        </div>

        {/* Research Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
            Research Type *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {researchTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = formData.researchType === type.id;
              return (
                <div
                  key={type.id}
                  className={`p-4 rounded-lg border-2 cursor-pointer shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 ease-in-out group ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-blue-200 dark:shadow-blue-900/50'
                      : 'border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/30 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/10'
                  }`}
                  onClick={() => handleInputChange('researchType', type.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                      isSelected 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300 group-hover:bg-blue-100 dark:group-hover:bg-blue-800/50 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                    }`}>
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{type.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300">{type.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Project Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Project Description *
          </label>
          <textarea
            value={formData.projectDescription}
            onChange={(e) => handleInputChange('projectDescription', e.target.value)}
            rows={6}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
            placeholder="Provide detailed information about your research objectives, methodology, and expected outcomes..."
          />
        </div>
      </div>
    </div>
  );

  const renderProjectRequirements = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Project Requirements</h2>
        <p className="text-slate-600 dark:text-slate-300">Define your timeline, budget, and deliverables</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        {/* Priority Level */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
            Priority Level *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {priorityOptions.map((option) => {
              const isSelected = formData.priorityLevel === option.id;
              return (
                <div
                  key={option.id}
                  className={`p-4 rounded-lg border-2 cursor-pointer shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 ease-in-out group ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-blue-200 dark:shadow-blue-900/50'
                      : 'border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500'
                  } ${option.color} hover:bg-opacity-80`}
                  onClick={() => handleInputChange('priorityLevel', option.id)}
                >
                  <div className="text-center">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{option.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300">{option.timeline}</p>
                  </div>
                  {isSelected && (
                    <div className="flex justify-center mt-2">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Budget and Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Budget Range
            </label>
            <select
              value={formData.budgetRange}
              onChange={(e) => handleInputChange('budgetRange', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Select budget range</option>
              <option value="under-5k">Under $5,000</option>
              <option value="5k-15k">$5,000 - $15,000</option>
              <option value="15k-50k">$15,000 - $50,000</option>
              <option value="50k-100k">$50,000 - $100,000</option>
              <option value="over-100k">Over $100,000</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Expected Timeline
            </label>
            <select
              value={formData.expectedTimeline}
              onChange={(e) => handleInputChange('expectedTimeline', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Select expected timeline</option>
              <option value="1-week">1 week</option>
              <option value="2-weeks">2 weeks</option>
              <option value="1-month">1 month</option>
              <option value="2-3-months">2-3 months</option>
              <option value="6-months">6 months</option>
              <option value="1-year">1 year or more</option>
            </select>
          </div>
        </div>

        {/* Expected Deliverables */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Expected Deliverables *
          </label>
          <div className="text-sm text-red-500 mb-4 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            At least one deliverable is required
          </div>
          <div className="space-y-3">
            {formData.deliverables.map((deliverable, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={deliverable}
                  onChange={(e) => handleArrayChange('deliverables', index, e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  placeholder={index === 0 ? "Annotated variant reports" : "Enter deliverable"}
                />
                {formData.deliverables.length > 1 && (
                  <button
                    onClick={() => removeDeliverable(index)}
                    className="px-3 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addDeliverable}
              className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Another Deliverable
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSupportingDocuments = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Supporting Documents</h2>
        <p className="text-slate-600 dark:text-slate-300">Upload any relevant files or protocols</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        {/* File Upload Area */}
        <div>
          <div 
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ease-in-out ${
              dragActive 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-[1.02]' 
                : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/10'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-upload').click()}
          >
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
              dragActive 
                ? 'bg-blue-600 text-white scale-110 shadow-xl' 
                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:scale-110 hover:bg-blue-200 dark:hover:bg-blue-800/50'
            }`}>
              <Upload className="w-8 h-8 transition-transform duration-300" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 transition-colors duration-300">
              {dragActive ? 'Drop files here!' : 'Drop files here or click to browse'}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-4 transition-colors duration-300">
              Support for PDF, Word, Excel, PowerPoint, and image files
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              Choose Files
            </button>
            <input
              id="file-upload"
              type="file"
              multiple
              onChange={handleFileInput}
              className="hidden"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.jpg,.jpeg,.png,.gif"
            />
          </div>

          {/* Uploaded Files List */}
          {uploadedFiles.length > 0 && (
            <div className="mt-6 space-y-3">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Uploaded Files</h4>
              {uploadedFiles.map((file) => (
                <div key={file.id} className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-4 border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white truncate max-w-xs">{file.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{formatFileSize(file.size)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${file.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {file.progress === 100 ? 'Upload complete' : `Uploading... ${file.progress}%`}
                    </span>
                    {file.progress === 100 && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Special Requirements */}
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Special Requirements or Notes
          </label>
          <textarea
            value={formData.specialRequirements}
            onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-500"
            placeholder="Any specific protocols, equipment requirements, or special handling instructions..."
          />
        </div>
      </div>
    </div>
  );

  // Manual form step renders
  const renderProjectDetails = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Project Details</h2>
        <p className="text-slate-600 dark:text-slate-300">Fill in your project title and description</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Project Title *
          </label>
          <input
            type="text"
            value={formData.projectTitle}
            onChange={(e) => handleInputChange('projectTitle', e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            placeholder="Enter a descriptive title for your research project"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Project Description *
          </label>
          <textarea
            value={formData.projectDescription}
            onChange={(e) => handleInputChange('projectDescription', e.target.value)}
            rows={6}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
            placeholder="Provide a detailed description of your research objectives, methodology, and expected outcomes..."
          />
        </div>
      </div>
    </div>
  );

  const renderResearchSpecifications = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Research Specifications</h2>
        <p className="text-slate-600 dark:text-slate-300">Select your research area and service type</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Research Area *
            </label>
            <select
              value={formData.researchArea}
              onChange={(e) => handleInputChange('researchArea', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Select research area</option>
              <option value="genomics">Genomics</option>
              <option value="proteomics">Proteomics</option>
              <option value="cell-biology">Cell Biology</option>
              <option value="biochemistry">Biochemistry</option>
              <option value="molecular-biology">Molecular Biology</option>
              <option value="microbiology">Microbiology</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Service Type *
            </label>
            <select
              value={formData.serviceType}
              onChange={(e) => handleInputChange('serviceType', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Select service type</option>
              <option value="analysis">Analysis Services</option>
              <option value="testing">Testing Services</option>
              <option value="consultation">Consultation</option>
              <option value="custom">Custom Research</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTimelineBudget = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Timeline & Budget</h2>
        <p className="text-slate-600 dark:text-slate-300">Define your project timeline and budget range</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Project Timeline *
            </label>
            <select
              value={formData.projectTimeline}
              onChange={(e) => handleInputChange('projectTimeline', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Select timeline</option>
              <option value="1-week">1 week</option>
              <option value="2-weeks">2 weeks</option>
              <option value="1-month">1 month</option>
              <option value="3-months">3 months</option>
              <option value="6-months">6 months</option>
              <option value="1-year">1 year</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Budget Range *
            </label>
            <select
              value={formData.budgetRangeManual}
              onChange={(e) => handleInputChange('budgetRangeManual', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Select budget range</option>
              <option value="under-5k">Under $5,000</option>
              <option value="5k-15k">$5,000 - $15,000</option>
              <option value="15k-50k">$15,000 - $50,000</option>
              <option value="50k-100k">$50,000 - $100,000</option>
              <option value="over-100k">Over $100,000</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCertifications = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Required Certifications</h2>
        <p className="text-slate-600 dark:text-slate-300">Select any specific certifications required for your project</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
            Select Certifications (Optional)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {certifications.map((cert) => (
              <label key={cert} className="flex items-center space-x-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={formData.certifications.includes(cert)}
                  onChange={() => handleCertificationToggle(cert)}
                  className="w-4 h-4 text-blue-600 bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded focus:ring-blue-500 dark:focus:ring-blue-600 focus:ring-2"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {cert}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderManualSupportingDocuments = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Supporting Documents</h2>
        <p className="text-slate-600 dark:text-slate-300">Upload any relevant files or protocols (Optional)</p>
      </div>

      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] space-y-8 transition-all duration-300 hover:scale-[1.01]">
        <div 
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ease-in-out ${
            dragActive 
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-[1.02]' 
              : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/10'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('manual-file-upload').click()}
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
            dragActive 
              ? 'bg-blue-600 text-white scale-110 shadow-xl' 
              : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:scale-110 hover:bg-blue-200 dark:hover:bg-blue-800/50'
          }`}>
            <Upload className="w-8 h-8 transition-transform duration-300" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 transition-colors duration-300">
            {dragActive ? 'Drop files here!' : 'Drop files here or click to browse'}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 mb-4 transition-colors duration-300">
            Support for PDF, Word, Excel, PowerPoint, and image files
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
            Choose Files
          </button>
          <input
            id="manual-file-upload"
            type="file"
            multiple
            onChange={handleFileInput}
            className="hidden"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.jpg,.jpeg,.png,.gif"
          />
        </div>

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Uploaded Files</h4>
            {uploadedFiles.map((file) => (
              <div key={file.id} className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-4 border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white truncate max-w-xs">{file.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(file.id)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {/* Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${file.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {file.progress === 100 ? 'Upload complete' : `Uploading... ${file.progress}%`}
                  </span>
                  {file.progress === 100 && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    if (submissionMethod === '' && currentStep === 0) {
      return renderSubmissionMethod();
    }
    
    if (submissionMethod === 'manual') {
      switch (currentStep) {
        case 1:
          return renderProjectDetails();
        case 2:
          return renderResearchSpecifications();
        case 3:
          return renderTimelineBudget();
        case 4:
          return renderCertifications();
        case 5:
          return renderManualSupportingDocuments();
        default:
          return renderSubmissionMethod();
      }
    }
    
    switch (currentStep) {
      case 1:
        return renderResearchOverview();
      case 2:
        return renderProjectRequirements();
      case 3:
        return renderSupportingDocuments();
      default:
        return renderSubmissionMethod();
    }
  };

  const renderNavigationButtons = () => {
    if (submissionMethod === '' && currentStep === 0) {
      return null;
    }

    const currentSteps = submissionMethod === 'manual' ? manualSteps : steps;
    const maxStep = currentSteps.length - 1;

    if (submissionMethod === 'manual') {
      return (
        <div className="flex justify-between items-center max-w-4xl mx-auto mt-12">
          <button
            onClick={currentStep === 1 ? () => {
              setSubmissionMethod('');
              setCurrentStep(0);
            } : prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            {currentStep === 1 ? 'Back to Options' : 'Previous'}
          </button>
          
          <div className="flex items-center gap-4">
            {currentStep < maxStep && (
              <button className="px-6 py-3 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
                Save as Draft
              </button>
            )}
            <button 
              onClick={currentStep === maxStep ? () => console.log('Submit') : nextStep}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              {currentStep === maxStep ? 'Find Labs' : 'Continue'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex justify-between items-center max-w-4xl mx-auto mt-12">
        <button
          onClick={currentStep === 1 ? () => {
            setSubmissionMethod('');
            setCurrentStep(0);
          } : prevStep}
          disabled={currentStep === 0}
          className="flex items-center gap-2 px-6 py-3 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          {currentStep === 1 ? 'Back to Options' : 'Previous'}
        </button>
        
        <button
          onClick={currentStep === maxStep ? () => console.log('Submit') : nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          {currentStep === maxStep ? 'Submit Request' : 'Continue'}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">New Research Request</h1>
        <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">
          Connect with world-class laboratories for your research needs
        </p>
      </div>

      {/* Progress Indicator */}
      {submissionMethod !== '' && renderProgressIndicator()}

      {/* Step Content */}
      <div className="animate-fadeIn">
        {renderCurrentStep()}
      </div>

      {/* Navigation Buttons */}
      {renderNavigationButtons()}


    </div>
  );
}

export default NewRequest;
