import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  Sparkles,
  Save,
  Edit3,
  Eye,
  FileText,
  MapPin,
  Calendar,
  Clock,
  Camera,
  Upload,
  Award,
  ChevronDown,
  ChevronUp,
  Users,
  Tag,
  Star,
  X,
  Send,
  Wand2,
  Info,
  Phone,
  Mail,
  User,
  Target
} from 'lucide-react';
import GlassCard from '../common/GlassCard';

const PostScreen = ({ showToast, darkMode }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Food',
    location: '',
    date: '',
    time: '',
    duration: '',
    maxParticipants: '',
    impact: 'medium',
    tags: [],
    imagePreview: null,
    rewards: '',
    requirements: '',
    contactEmail: '',
    contactPhone: '',
  });

  const [currentTag, setCurrentTag] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [savedDrafts, setSavedDrafts] = useState([]);
  const [showDrafts, setShowDrafts] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [charCount, setCharCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    location: true,
    additional: true,
    contact: true
  });
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [formProgress, setFormProgress] = useState(0);

  // Load drafts from localStorage
  useEffect(() => {
    const savedDraftsData = localStorage.getItem('vuka_post_drafts');
    if (savedDraftsData) {
      try {
        setSavedDrafts(JSON.parse(savedDraftsData));
      } catch (error) {
        console.error('Error loading drafts:', error);
      }
    }
  }, []);

  // Auto-save draft every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (formData.title || formData.description) {
        saveDraft(true); // Auto-save silently
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [formData]);

  // Update character count
  useEffect(() => {
    setCharCount(formData.description.length);
  }, [formData.description]);

  // Calculate form progress
  useEffect(() => {
    const fields = ['title', 'description', 'location', 'date', 'time', 'duration', 'maxParticipants'];
    const filledFields = fields.filter(field => formData[field] && formData[field].toString().trim());
    const progress = (filledFields.length / fields.length) * 100;
    setFormProgress(progress);
  }, [formData]);

  const categories = ['Food', 'Education', 'Environment', 'Healthcare', 'Sports', 'Other'];
  const impactLevels = ['low', 'medium', 'high'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTag = () => {
    if (currentTag && !formData.tags.includes(currentTag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, currentTag] }));
      setCurrentTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        showToast('Image size should be less than 5MB', 'error');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imagePreview: reader.result }));
      };
      reader.readAsDataURL(file);
      showToast('Image uploaded successfully! 📸', 'success');
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setFormData(prev => ({ ...prev, imagePreview: null }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (formData.title.length < 10) errors.title = 'Title must be at least 10 characters';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (formData.description.length < 50) errors.description = 'Description must be at least 50 characters';
    if (!formData.location.trim()) errors.location = 'Location is required';
    if (!formData.date) errors.date = 'Date is required';
    if (!formData.time) errors.time = 'Time is required';
    if (!formData.duration || formData.duration < 1) errors.duration = 'Duration must be at least 1 hour';
    if (!formData.maxParticipants || formData.maxParticipants < 1) errors.maxParticipants = 'At least 1 participant required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const saveDraft = (silent = false) => {
    const draft = {
      ...formData,
      savedAt: new Date().toISOString(),
      id: Date.now(),
    };
    const updatedDrafts = [draft, ...savedDrafts.slice(0, 4)]; // Keep last 5 drafts
    setSavedDrafts(updatedDrafts);
    localStorage.setItem('vuka_post_drafts', JSON.stringify(updatedDrafts));
    if (!silent) {
      showToast('Draft saved successfully! 💾', 'success');
    }
  };

  const loadDraft = (draft) => {
    setFormData(draft);
    setShowDrafts(false);
    showToast('Draft loaded! ✅', 'success');
  };

  const deleteDraft = (draftId) => {
    const updatedDrafts = savedDrafts.filter(d => d.id !== draftId);
    setSavedDrafts(updatedDrafts);
    localStorage.setItem('vuka_post_drafts', JSON.stringify(updatedDrafts));
    showToast('Draft deleted', 'info');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast('Please fix the errors before submitting', 'error');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setShowSuccessAnimation(true);
    showToast('🎉 Opportunity posted successfully! Your impact starts now.', 'success');

    setTimeout(() => {
      setShowSuccessAnimation(false);
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: 'Food',
        location: '',
        date: '',
        time: '',
        duration: '',
        maxParticipants: '',
        impact: 'medium',
        tags: [],
        imagePreview: null,
        rewards: '',
        requirements: '',
        contactEmail: '',
        contactPhone: '',
      });
      setImageFile(null);
    }, 3000);
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const inputClass = `w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
    darkMode
      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
      : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'
  }`;

  const labelClass = `block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`;

  return (
    <div className={`space-y-6 animate-fade-in relative min-h-screen py-8 px-2 sm:px-6 md:px-12 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white' : 'bg-gradient-to-br from-purple-50/30 via-violet-50/30 to-white/80 text-gray-900'}`}>
      {/* Success Animation Overlay */}
      <AnimatePresence>
        {showSuccessAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", duration: 0.8 }}
              className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-12 shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-center"
              >
                <CheckCircle className="w-24 h-24 text-white mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-white mb-2">Success!</h2>
                <p className="text-white/90 text-lg">Your opportunity has been posted</p>
                <motion.div
                  className="mt-4 flex justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0, y: 0 }}
                      animate={{ scale: [0, 1, 0], y: [0, -50, -100] }}
                      transition={{ delay: 0.7 + i * 0.1, duration: 1 }}
                      className="text-4xl"
                    >
                      ✨
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header - Enhanced */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              className="w-14 h-14 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl"
              animate={{
                boxShadow: [
                  '0 10px 30px rgba(16, 185, 129, 0.3)',
                  '0 10px 40px rgba(20, 184, 166, 0.5)',
                  '0 10px 30px rgba(16, 185, 129, 0.3)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-7 h-7 text-white" />
            </motion.div>
            <motion.div
              className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center"
              animate={{ y: [0, -3, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span className="text-xs">✨</span>
            </motion.div>
          </motion.div>
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className={`text-2xl lg:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent`}
            >
              Create Opportunity
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
            >
              Share your vision and inspire volunteers to make a difference
            </motion.p>
          </div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-3 flex-wrap"
        >
          {savedDrafts.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDrafts(!showDrafts)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg ${
                darkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Drafts</span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center"
              >
                {savedDrafts.length}
              </motion.span>
            </motion.button>
          )}

          <button
            onClick={() => setPreviewMode(!previewMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg ${
              previewMode
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : darkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            {previewMode ? <Edit3 className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span className="hidden sm:inline">{previewMode ? 'Edit' : 'Preview'}</span>
          </button>

          <button
            onClick={() => saveDraft(false)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:scale-105"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">Save Draft</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Drafts Panel */}
      {showDrafts && savedDrafts.length > 0 && (
        <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} animate-slide-down`}>
          <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            <Save className="w-5 h-5 text-blue-500" />
            Saved Drafts
          </h3>
          <div className="space-y-2">
            {savedDrafts.map((draft) => (
              <div
                key={draft.id}
                className={`flex items-center justify-between p-4 rounded-xl transition-all hover:scale-[1.02] ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex-1">
                  <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {draft.title || 'Untitled Draft'}
                  </h4>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Saved {new Date(draft.savedAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => loadDraft(draft)}
                    className="px-4 py-2 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition-colors"
                  >
                    Load
                  </button>
                  <button
                    onClick={() => deleteDraft(draft.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h2 className={`text-lg font-bold mb-4 flex items-center gap-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <FileText className="w-5 h-5 text-emerald-500" />
            Basic Information
          </h2>

          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className={labelClass}>Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Serve Lunch at Community Kitchen"
                required
                className={inputClass}
              />
            </div>

            {/* Description */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className={labelClass}>Description *</label>
                <span
                  className={`text-xs font-semibold ${
                    charCount < 50
                      ? 'text-red-500'
                      : charCount < 200
                      ? 'text-yellow-500'
                      : 'text-emerald-500'
                  }`}
                >
                  {charCount} / 500 {charCount >= 50 && '✓'}
                </span>
              </div>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what volunteers will be doing..."
                required
                rows={4}
                maxLength={500}
                className={inputClass}
              />
              {formErrors.description && (
                <p className="text-red-500 text-sm mt-1">{formErrors.description}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className={labelClass}>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className={inputClass}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Impact Level */}
            <div>
              <label className={labelClass}>Impact Level *</label>
              <div className="flex gap-3">
                {impactLevels.map(level => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, impact: level }))}
                    className={`flex-1 py-2 rounded-xl font-semibold transition-all ${
                      formData.impact === level
                        ? level === 'high'
                          ? 'bg-red-500 text-white'
                          : level === 'medium'
                          ? 'bg-orange-500 text-white'
                          : 'bg-green-500 text-white'
                        : darkMode
                        ? 'bg-gray-700 text-gray-300'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Location & Time */}
        <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h2 className={`text-lg font-bold mb-4 flex items-center gap-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            <MapPin className="w-5 h-5 text-emerald-500" />
            Location & Schedule
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Location */}
            <div>
              <label className={labelClass}>Location *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., Diepsloot"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Date */}
            <div>
              <label className={labelClass}>Date *</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Time */}
            <div>
              <label className={labelClass}>Time *</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Duration */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <label className={labelClass}>Duration (hours) *</label>
              <motion.input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g., 3"
                min="1"
                required
                className={inputClass}
                whileFocus={{ scale: 1.01, boxShadow: "0 0 0 3px rgba(16, 185, 129, 0.1)" }}
              />
            </motion.div>
          </div>
        </div>

        {/* Image Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard darkMode={darkMode} hover={true} className="overflow-hidden">
            <div className={`text-lg font-bold mb-4 flex items-center gap-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Camera className="w-5 h-5 text-purple-500" />
              Cover Image
              <span className={`text-xs font-normal ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>(Optional)</span>
            </div>

            <AnimatePresence mode="wait">
              {formData.imagePreview ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative rounded-xl overflow-hidden group"
                >
                  <img
                    src={formData.imagePreview}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <motion.button
                    type="button"
                    onClick={removeImage}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-colors z-10"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <span className="text-white font-semibold">Image uploaded successfully</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <label
                    className={`relative flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-xl cursor-pointer transition-all group ${
                      darkMode
                        ? 'border-gray-600 hover:border-purple-500 bg-gray-700/30 hover:bg-gray-700/50'
                        : 'border-gray-300 hover:border-purple-500 bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <motion.div
                      className="flex flex-col items-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
                      >
                        <Camera className="w-8 h-8 text-white" />
                      </motion.div>
                      <p className={`text-lg font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Upload Cover Image
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Click or drag image here (Max 5MB)
                      </p>
                      <motion.div
                        className="mt-4 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Upload className="w-4 h-4 inline mr-2" />
                        Choose File
                      </motion.div>
                    </motion.div>
                  </label>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>

        {/* Additional Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard darkMode={darkMode} hover={true} className="overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('additional')}
              className={`w-full text-lg font-bold mb-4 flex items-center justify-between gap-2 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: expandedSections.additional ? 0 : 360 }}
                  transition={{ duration: 0.3 }}
                >
                  <Award className="w-5 h-5 text-emerald-500" />
                </motion.div>
                Additional Details
              </div>
              <motion.div
                animate={{ rotate: expandedSections.additional ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-5 h-5" />
              </motion.div>
            </button>

          <AnimatePresence>
            {expandedSections.additional && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >

          <div className="space-y-4">
            {/* Max Participants */}
            <div>
              <label className={labelClass}>Maximum Participants *</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  name="maxParticipants"
                  value={formData.maxParticipants}
                  onChange={handleChange}
                  placeholder="e.g., 20"
                  min="1"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Tags/Skills */}
            <div>
              <label className={labelClass}>Skills/Tags</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder="Add a tag (e.g., Cooking)"
                  className={`flex-1 ${inputClass}`}
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-colors"
                >
                  <Tag className="w-5 h-5" />
                </button>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${
                        darkMode ? 'bg-teal-900 text-teal-300' : 'bg-teal-100 text-teal-700'
                      }`}
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-red-500 transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Rewards */}
            <div>
              <label className={labelClass}>
                <span className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  Rewards/Benefits (Optional)
                </span>
              </label>
              <input
                type="text"
                name="rewards"
                value={formData.rewards}
                onChange={handleChange}
                placeholder="e.g., Certificate, Community service hours, Lunch provided"
                className={inputClass}
              />
            </div>

            {/* Requirements */}
            <div>
              <label className={labelClass}>
                <span className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-500" />
                  Requirements (Optional)
                </span>
              </label>
              <input
                type="text"
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                placeholder="e.g., No experience needed, Must be 18+"
                className={inputClass}
              />
            </div>
          </div>
              </motion.div>
            )}
          </AnimatePresence>
          </GlassCard>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard darkMode={darkMode} hover={true} className="overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection('contact')}
              className={`w-full text-lg font-bold mb-4 flex items-center justify-between gap-2 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: expandedSections.contact ? 0 : 360 }}
                  transition={{ duration: 0.3 }}
                >
                  <Phone className="w-5 h-5 text-emerald-500" />
                </motion.div>
                Contact Information
              </div>
              <motion.div
                animate={{ rotate: expandedSections.contact ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-5 h-5" />
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedSections.contact && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                placeholder="contact@organization.org"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Contact Phone</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                placeholder="+27 XX XXX XXXX"
                className={inputClass}
              />
            </div>
          </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>

        {/* Quick Tips */}
        <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gradient-to-br from-emerald-900/20 to-teal-900/20 border border-emerald-500/20' : 'bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200'}`}>
          <h3 className={`font-bold mb-3 flex items-center gap-2 ${darkMode ? 'text-emerald-400' : 'text-emerald-700'}`}>
            <Sparkles className="w-5 h-5" />
            Quick Tips for a Great Post
          </h3>
          <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>Use a clear, descriptive title that highlights the activity</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>Describe the impact volunteers will make</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>Include specific location and time details</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>Add relevant tags to help volunteers find your opportunity</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>Upload an engaging cover image to attract more volunteers</span>
            </li>
          </ul>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Are you sure you want to reset the form?')) {
                setFormData({
                  title: '',
                  description: '',
                  category: 'Food',
                  location: '',
                  date: '',
                  time: '',
                  duration: '',
                  maxParticipants: '',
                  impact: 'medium',
                  tags: [],
                  imagePreview: null,
                  rewards: '',
                  requirements: '',
                  contactEmail: '',
                  contactPhone: '',
                });
                setImageFile(null);
                setFormErrors({});
              }
            }}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
              darkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
          >
            <X className="w-5 h-5" />
            Reset
          </button>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            className={`flex-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center justify-center gap-2 relative overflow-hidden group ${
              isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
            }`}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
            <AnimatePresence mode="wait">
              {isSubmitting ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="flex items-center gap-2 relative z-10"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Wand2 className="w-5 h-5" />
                  </motion.div>
                  <span>Creating Magic...</span>
                </motion.div>
              ) : (
                <motion.div
                  key="ready"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="flex items-center gap-2 relative z-10"
                >
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <span>Post Opportunity & Make Impact</span>
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </form>
    </div>
  );
};

export default PostScreen;
