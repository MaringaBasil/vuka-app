import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Users,
  Upload,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  FileText,
  Shield,
  Award,
  Info,
  X,
  Check
} from 'lucide-react';

const OrganizationRegisterScreen = ({ onBack, showToast, darkMode }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Form data state
  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    orgName: '',
    orgType: '',
    category: '',
    description: '',

    // Step 2: Contact Information
    email: '',
    phone: '',
    website: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',

    // Step 3: Legal & Verification
    registrationNumber: '',
    taxNumber: '',
    foundedYear: '',
    npoCertificate: null,

    // Step 4: Additional Information
    mission: '',
    targetAudience: '',
    servicesOffered: [],
    socialMedia: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: ''
    },

    // Terms
    agreeToTerms: false,
    agreeToVerification: false
  });

  const totalSteps = 4;

  const orgTypes = [
    { value: 'npo', label: 'Non-Profit Organization (NPO)' },
    { value: 'ngo', label: 'Non-Governmental Organization (NGO)' },
    { value: 'charity', label: 'Charity' },
    { value: 'foundation', label: 'Foundation' },
    { value: 'community', label: 'Community Group' },
    { value: 'social-enterprise', label: 'Social Enterprise' }
  ];

  const categories = [
    { value: 'education', label: 'Education', icon: '📚' },
    { value: 'health', label: 'Healthcare', icon: '⚕️' },
    { value: 'environment', label: 'Environment', icon: '🌍' },
    { value: 'poverty', label: 'Poverty Relief', icon: '🤝' },
    { value: 'children', label: 'Children & Youth', icon: '👶' },
    { value: 'elderly', label: 'Elderly Care', icon: '👴' },
    { value: 'animals', label: 'Animal Welfare', icon: '🐾' },
    { value: 'arts', label: 'Arts & Culture', icon: '🎨' },
    { value: 'sports', label: 'Sports & Recreation', icon: '⚽' },
    { value: 'disaster', label: 'Disaster Relief', icon: '🚨' },
    { value: 'housing', label: 'Housing', icon: '🏠' },
    { value: 'food', label: 'Food Security', icon: '🍲' }
  ];

  const provinces = [
    'Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape',
    'Free State', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape'
  ];

  const servicesOptions = [
    'Volunteer Programs',
    'Donations',
    'Educational Workshops',
    'Community Events',
    'Support Groups',
    'Counseling Services',
    'Job Training',
    'Food Distribution',
    'Healthcare Services',
    'Legal Aid',
    'Housing Assistance',
    'Youth Programs'
  ];

  // Validation functions
  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.orgName.trim()) newErrors.orgName = 'Organization name is required';
      if (!formData.orgType) newErrors.orgType = 'Organization type is required';
      if (!formData.category) newErrors.category = 'Category is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (formData.description.length < 50) newErrors.description = 'Description must be at least 50 characters';
    }

    if (step === 2) {
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }

      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^[0-9\s\-\+\(\)]{10,}$/.test(formData.phone)) {
        newErrors.phone = 'Invalid phone number';
      }

      if (formData.website && !/^https?:\/\/.+/.test(formData.website)) {
        newErrors.website = 'Website must start with http:// or https://';
      }

      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.province) newErrors.province = 'Province is required';
    }

    if (step === 3) {
      if (!formData.registrationNumber.trim()) {
        newErrors.registrationNumber = 'Registration number is required';
      }

      if (!formData.foundedYear) {
        newErrors.foundedYear = 'Founded year is required';
      } else {
        const year = parseInt(formData.foundedYear);
        if (year < 1900 || year > new Date().getFullYear()) {
          newErrors.foundedYear = 'Invalid year';
        }
      }
    }

    if (step === 4) {
      if (!formData.mission.trim()) newErrors.mission = 'Mission statement is required';
      if (formData.mission.length < 50) newErrors.mission = 'Mission must be at least 50 characters';
      if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
      if (!formData.agreeToVerification) newErrors.agreeToVerification = 'You must agree to verification';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSocialMediaChange = (platform, value) => {
    setFormData(prev => ({
      ...prev,
      socialMedia: { ...prev.socialMedia, [platform]: value }
    }));
  };

  const handleServiceToggle = (service) => {
    setFormData(prev => ({
      ...prev,
      servicesOffered: prev.servicesOffered.includes(service)
        ? prev.servicesOffered.filter(s => s !== service)
        : [...prev.servicesOffered, service]
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('File size must be less than 5MB', 'error');
        return;
      }
      setFormData(prev => ({ ...prev, npoCertificate: file }));
      showToast('Certificate uploaded successfully', 'success');
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showToast('Please fix the errors before continuing', 'error');
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(currentStep)) {
      showToast('Please fix the errors before submitting', 'error');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      showToast('Registration submitted successfully! We will review your application.', 'success');
      setLoading(false);

      // Reset form or navigate
      setTimeout(() => {
        if (onBack) onBack();
      }, 2000);
    }, 2000);
  };

  // Render form steps
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Organization Name *
              </label>
              <input
                type="text"
                value={formData.orgName}
                onChange={(e) => handleInputChange('orgName', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.orgName
                    ? 'border-red-500 focus:border-red-500'
                    : darkMode
                    ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                    : 'bg-white border-gray-300 focus:border-emerald-500'
                } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                placeholder="e.g., Hope Foundation"
              />
              {errors.orgName && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.orgName}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Organization Type *
              </label>
              <select
                value={formData.orgType}
                onChange={(e) => handleInputChange('orgType', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.orgType
                    ? 'border-red-500 focus:border-red-500'
                    : darkMode
                    ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                    : 'bg-white border-gray-300 focus:border-emerald-500'
                } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
              >
                <option value="">Select organization type...</option>
                {orgTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
              {errors.orgType && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.orgType}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Primary Category *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleInputChange('category', cat.value)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.category === cat.value
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                        : darkMode
                        ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{cat.icon}</div>
                    <div className={`text-xs font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                      {cat.label}
                    </div>
                  </button>
                ))}
              </div>
              {errors.category && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.category}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Organization Description * (min. 50 characters)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={5}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all resize-none ${
                  errors.description
                    ? 'border-red-500 focus:border-red-500'
                    : darkMode
                    ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                    : 'bg-white border-gray-300 focus:border-emerald-500'
                } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                placeholder="Describe your organization's purpose, activities, and impact..."
              />
              <div className="flex justify-between items-center">
                {errors.description ? (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.description}
                  </p>
                ) : (
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {formData.description.length} / 50 characters
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border-2 transition-all ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : darkMode
                        ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                        : 'bg-white border-gray-300 focus:border-emerald-500'
                    } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                    placeholder="contact@organization.org"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border-2 transition-all ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500'
                        : darkMode
                        ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                        : 'bg-white border-gray-300 focus:border-emerald-500'
                    } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                    placeholder="+27 11 123 4567"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Website (Optional)
              </label>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border-2 transition-all ${
                    errors.website
                      ? 'border-red-500 focus:border-red-500'
                      : darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="https://www.organization.org"
                />
              </div>
              {errors.website && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.website}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Physical Address *
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <textarea
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  rows={2}
                  className={`w-full pl-12 pr-4 py-3 rounded-xl border-2 transition-all resize-none ${
                    errors.address
                      ? 'border-red-500 focus:border-red-500'
                      : darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="Street address"
                />
              </div>
              {errors.address && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.address}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  City *
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                    errors.city
                      ? 'border-red-500 focus:border-red-500'
                      : darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="Johannesburg"
                />
                {errors.city && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Province *
                </label>
                <select
                  value={formData.province}
                  onChange={(e) => handleInputChange('province', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                    errors.province
                      ? 'border-red-500 focus:border-red-500'
                      : darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                >
                  <option value="">Select province...</option>
                  {provinces.map(province => (
                    <option key={province} value={province}>
                      {province}
                    </option>
                  ))}
                </select>
                {errors.province && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.province}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Postal Code
                </label>
                <input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => handleInputChange('postalCode', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="2000"
                />
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className={`p-4 rounded-xl ${darkMode ? 'bg-blue-900/20 border border-blue-800' : 'bg-blue-50 border border-blue-200'}`}>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className={`font-semibold mb-1 ${darkMode ? 'text-blue-300' : 'text-blue-900'}`}>
                    Verification Required
                  </h4>
                  <p className={`text-sm ${darkMode ? 'text-blue-400' : 'text-blue-700'}`}>
                    This information is required to verify your organization's legitimacy and provide you with verified status on the platform.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Registration Number *
                </label>
                <input
                  type="text"
                  value={formData.registrationNumber}
                  onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                    errors.registrationNumber
                      ? 'border-red-500 focus:border-red-500'
                      : darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="NPO/NGO Registration Number"
                />
                {errors.registrationNumber && (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.registrationNumber}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Tax Number (Optional)
                </label>
                <input
                  type="text"
                  value={formData.taxNumber}
                  onChange={(e) => handleInputChange('taxNumber', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="Tax/VAT Number"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Year Founded *
              </label>
              <input
                type="number"
                value={formData.foundedYear}
                onChange={(e) => handleInputChange('foundedYear', e.target.value)}
                min="1900"
                max={new Date().getFullYear()}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  errors.foundedYear
                    ? 'border-red-500 focus:border-red-500'
                    : darkMode
                    ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                    : 'bg-white border-gray-300 focus:border-emerald-500'
                } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                placeholder="2020"
              />
              {errors.foundedYear && (
                <p className="text-red-500 text-sm flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {errors.foundedYear}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                NPO/NGO Certificate (Optional)
              </label>
              <div
                className={`relative border-2 border-dashed rounded-xl p-8 transition-all ${
                  darkMode
                    ? 'border-gray-700 bg-gray-800/50 hover:border-emerald-500'
                    : 'border-gray-300 bg-gray-50 hover:border-emerald-500'
                }`}
              >
                <input
                  type="file"
                  id="certificate"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="text-center">
                  <Upload className={`w-12 h-12 mx-auto mb-3 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  {formData.npoCertificate ? (
                    <div>
                      <p className={`font-semibold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        {formData.npoCertificate.name}
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Click to change
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        Click to upload or drag and drop
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        PDF, JPG or PNG (max. 5MB)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Mission Statement * (min. 50 characters)
              </label>
              <textarea
                value={formData.mission}
                onChange={(e) => handleInputChange('mission', e.target.value)}
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all resize-none ${
                  errors.mission
                    ? 'border-red-500 focus:border-red-500'
                    : darkMode
                    ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                    : 'bg-white border-gray-300 focus:border-emerald-500'
                } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                placeholder="Describe your organization's mission and vision..."
              />
              <div className="flex justify-between items-center">
                {errors.mission ? (
                  <p className="text-red-500 text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.mission}
                  </p>
                ) : (
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {formData.mission.length} / 50 characters
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Target Audience
              </label>
              <input
                type="text"
                value={formData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                    : 'bg-white border-gray-300 focus:border-emerald-500'
                } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                placeholder="e.g., Underprivileged children, Low-income families"
              />
            </div>

            <div className="space-y-2">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Services Offered (Select all that apply)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {servicesOptions.map(service => (
                  <button
                    key={service}
                    type="button"
                    onClick={() => handleServiceToggle(service)}
                    className={`p-3 rounded-xl border-2 transition-all text-left ${
                      formData.servicesOffered.includes(service)
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                        : darkMode
                        ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                        formData.servicesOffered.includes(service)
                          ? 'border-emerald-500 bg-emerald-500'
                          : darkMode
                          ? 'border-gray-600'
                          : 'border-gray-300'
                      }`}>
                        {formData.servicesOffered.includes(service) && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                        {service}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className={`block text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Social Media (Optional)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={formData.socialMedia.facebook}
                  onChange={(e) => handleSocialMediaChange('facebook', e.target.value)}
                  className={`px-4 py-3 rounded-xl border-2 transition-all ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="Facebook URL"
                />
                <input
                  type="text"
                  value={formData.socialMedia.twitter}
                  onChange={(e) => handleSocialMediaChange('twitter', e.target.value)}
                  className={`px-4 py-3 rounded-xl border-2 transition-all ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="Twitter URL"
                />
                <input
                  type="text"
                  value={formData.socialMedia.instagram}
                  onChange={(e) => handleSocialMediaChange('instagram', e.target.value)}
                  className={`px-4 py-3 rounded-xl border-2 transition-all ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="Instagram URL"
                />
                <input
                  type="text"
                  value={formData.socialMedia.linkedin}
                  onChange={(e) => handleSocialMediaChange('linkedin', e.target.value)}
                  className={`px-4 py-3 rounded-xl border-2 transition-all ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-emerald-500'
                      : 'bg-white border-gray-300 focus:border-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  placeholder="LinkedIn URL"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500"
                  />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    I agree to the <span className="text-emerald-500 font-semibold">Terms of Service</span> and <span className="text-emerald-500 font-semibold">Privacy Policy</span>
                  </span>
                </label>
                {errors.agreeToTerms && (
                  <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                    <AlertCircle className="w-4 h-4" />
                    {errors.agreeToTerms}
                  </p>
                )}
              </div>

              <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreeToVerification}
                    onChange={(e) => handleInputChange('agreeToVerification', e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500"
                  />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    I consent to verification of the information provided and understand that false information may result in account suspension
                  </span>
                </label>
                {errors.agreeToVerification && (
                  <p className="text-red-500 text-sm flex items-center gap-1 mt-2">
                    <AlertCircle className="w-4 h-4" />
                    {errors.agreeToVerification}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950' : 'bg-gray-50'} pb-20`}>
      {/* Header */}
      <div className={`sticky top-0 z-40 ${darkMode ? 'bg-gray-900 border-b border-gray-800' : 'bg-white border-b border-gray-200'} shadow-sm`}>
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                darkMode
                  ? 'text-gray-300 hover:bg-gray-800'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>

            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-emerald-500" />
              <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Register Organization
              </h1>
            </div>

            <div className="w-24" /> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map((step) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step < currentStep
                      ? 'bg-emerald-500 text-white'
                      : step === currentStep
                      ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/20'
                      : darkMode
                      ? 'bg-gray-800 text-gray-500'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {step < currentStep ? <CheckCircle className="w-6 h-6" /> : step}
                </div>
                <span className={`text-xs mt-2 font-medium ${
                  step === currentStep
                    ? 'text-emerald-500'
                    : darkMode
                    ? 'text-gray-500'
                    : 'text-gray-400'
                }`}>
                  {step === 1 ? 'Basic' : step === 2 ? 'Contact' : step === 3 ? 'Verification' : 'Additional'}
                </span>
              </div>
              {step < 4 && (
                <div className={`flex-1 h-1 mx-2 rounded transition-all ${
                  step < currentStep
                    ? 'bg-emerald-500'
                    : darkMode
                    ? 'bg-gray-800'
                    : 'bg-gray-200'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-4xl mx-auto px-4">
        <div className={`rounded-2xl p-6 lg:p-8 shadow-xl ${
          darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white'
        }`}>
          <div className="mb-8">
            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {currentStep === 1 && 'Basic Information'}
              {currentStep === 2 && 'Contact Details'}
              {currentStep === 3 && 'Legal & Verification'}
              {currentStep === 4 && 'Additional Information'}
            </h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {currentStep === 1 && 'Tell us about your organization'}
              {currentStep === 2 && 'How can people reach your organization?'}
              {currentStep === 3 && 'Verify your organization\'s legitimacy'}
              {currentStep === 4 && 'Complete your organization profile'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {renderStepContent()}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                    darkMode
                      ? 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <ArrowLeft className="w-5 h-5" />
                  Previous
                </button>
              ) : (
                <div />
              )}

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Next
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Submit Registration
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Help Section */}
        <div className={`mt-6 p-6 rounded-2xl ${darkMode ? 'bg-gray-900/50 border border-gray-800' : 'bg-white/50 border border-gray-200'}`}>
          <div className="flex items-start gap-3">
            <Info className={`w-5 h-5 mt-0.5 flex-shrink-0 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
            <div>
              <h4 className={`font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                Need Help?
              </h4>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                If you encounter any issues during registration, please contact our support team at{' '}
                <a href="mailto:support@vuka.org" className="text-emerald-500 font-semibold hover:underline">
                  support@vuka.org
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationRegisterScreen;

