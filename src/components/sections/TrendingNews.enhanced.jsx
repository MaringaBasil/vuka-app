// Enhanced Trending News Component with Live Updates and Interactions
import React, { useState, useEffect } from 'react';
import { TrendingUp, Flame, Heart, Share2, Bookmark, ExternalLink, Eye, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const TrendingNews = ({ darkMode = false, onNewsClick = () => {}, likedNews = new Set(), setLikedNews }) => {
  const [newsItems, setNewsItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const shouldReduceMotion = useReducedMotion();
  const [hoveredItem, setHoveredItem] = useState(null);

  // Mock trending news data
  useEffect(() => {
    const mockNews = [
      {
        id: 1,
        title: '500 Volunteers Unite for Beach Cleanup',
        category: 'environment',
        image: '🌊',
        views: 2847,
        likes: 342,
        time: '2h ago',
        trending: true,
        impact: 'high',
        description: 'Largest beach cleanup event in city history removes 3 tons of waste',
      },
      {
        id: 2,
        title: 'Youth Program Reaches 10,000 Students',
        category: 'education',
        image: '📚',
        views: 1923,
        likes: 256,
        time: '4h ago',
        trending: true,
        impact: 'medium',
        description: 'Community education initiative celebrates major milestone',
      },
      {
        id: 3,
        title: 'New Food Bank Opens in Downtown',
        category: 'community',
        image: '🍞',
        views: 1564,
        likes: 189,
        time: '6h ago',
        trending: false,
        impact: 'high',
        description: 'Will serve 500 families weekly with fresh produce and essentials',
      },
      {
        id: 4,
        title: 'Tech Skills Training Empowers Seniors',
        category: 'education',
        image: '💻',
        views: 987,
        likes: 134,
        time: '8h ago',
        trending: false,
        impact: 'medium',
        description: 'Free digital literacy program helps seniors stay connected',
      },
      {
        id: 5,
        title: 'Community Garden Harvest Feeds 200',
        category: 'environment',
        image: '🌱',
        views: 856,
        likes: 98,
        time: '10h ago',
        trending: false,
        impact: 'medium',
        description: 'Urban farming initiative celebrates first successful harvest',
      },
    ];

    setNewsItems(mockNews);

    // Simulate live updates
    const interval = setInterval(() => {
      setNewsItems(prev => prev.map(item => ({
        ...item,
        views: item.views + Math.floor(Math.random() * 20),
        likes: item.likes + Math.floor(Math.random() * 5),
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'all', label: 'All', icon: TrendingUp },
    { id: 'environment', label: 'Environment', icon: '🌍' },
    { id: 'education', label: 'Education', icon: '📚' },
    { id: 'community', label: 'Community', icon: '🤝' },
  ];

  const filteredNews = selectedCategory === 'all'
    ? newsItems
    : newsItems.filter(item => item.category === selectedCategory);

  const handleLike = (e, newsId) => {
    e.stopPropagation();
    const newLiked = new Set(likedNews);
    if (newLiked.has(newsId)) {
      newLiked.delete(newsId);
      setNewsItems(prev => prev.map(item =>
        item.id === newsId ? { ...item, likes: Math.max(0, item.likes - 1) } : item
      ));
    } else {
      newLiked.add(newsId);
      setNewsItems(prev => prev.map(item =>
        item.id === newsId ? { ...item, likes: item.likes + 1 } : item
      ));
    }
    if (setLikedNews) setLikedNews(newLiked);
  };

  const handleShare = (e, news) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: news.title,
        text: news.description,
      });
    }
  };

  return (
    <motion.div
      className={`rounded-2xl p-5 relative overflow-hidden ${
        darkMode
          ? 'bg-gradient-to-br from-gray-800/90 to-gray-900/90 border border-gray-700/50'
          : 'bg-gradient-to-br from-white to-purple-50/30 border border-purple-100/50'
      } shadow-xl backdrop-blur-sm`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-orange-500/5 animate-gradient-shift pointer-events-none" />

      {/* Header */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.div
              className={`w-10 h-10 rounded-xl ${darkMode ? 'bg-purple-600/20' : 'bg-purple-100'} flex items-center justify-center`}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <TrendingUp className={`w-5 h-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
            </motion.div>
            <div>
              <h4 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Trending News
                <Flame className="w-4 h-4 text-orange-500 animate-bounce" />
              </h4>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {filteredNews.length} stories • Updated live
              </p>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                selectedCategory === category.id
                  ? darkMode
                    ? 'bg-purple-600 text-white shadow-lg scale-105'
                    : 'bg-purple-500 text-white shadow-lg scale-105'
                  : darkMode
                    ? 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                    : 'bg-white/60 text-gray-600 hover:bg-white'
              }`}
            >
              {typeof category.icon === 'string' ? (
                <span className="text-sm">{category.icon}</span>
              ) : (
                <category.icon className="w-3.5 h-3.5" />
              )}
              {category.label}
            </button>
          ))}
        </div>

        {/* News Items */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto scrollbar-thin">
          <AnimatePresence mode="popLayout">
            {filteredNews.map((news, index) => (
              <motion.div
                key={news.id}
                layout
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => onNewsClick(news)}
                onMouseEnter={() => setHoveredItem(news.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`group relative rounded-xl p-4 cursor-pointer transition-all ${
                  darkMode
                    ? 'bg-gray-700/30 hover:bg-gray-700/50'
                    : 'bg-white/50 hover:bg-white hover:shadow-lg'
                } ${hoveredItem === news.id ? 'scale-[1.02]' : ''}`}
                whileHover={shouldReduceMotion ? {} : { x: 4 }}
              >
                {/* Trending Badge */}
                {news.trending && (
                  <motion.div
                    className="absolute top-2 right-2 px-2 py-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center gap-1"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Flame className="w-3 h-3 text-white" />
                    <span className="text-[10px] font-bold text-white">HOT</span>
                  </motion.div>
                )}

                <div className="flex gap-4">
                  {/* Image/Icon */}
                  <motion.div
                    className={`w-20 h-20 rounded-xl flex items-center justify-center text-4xl flex-shrink-0 ${
                      darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-purple-50 to-pink-50'
                    }`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {news.image}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h5 className={`font-bold text-sm mb-1 line-clamp-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {news.title}
                    </h5>
                    <p className={`text-xs mb-2 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {news.description}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-3 text-xs">
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <Eye className="w-3 h-3" />
                        {news.views.toLocaleString()}
                      </span>
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <Heart className={`w-3 h-3 ${likedNews.has(news.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        {news.likes}
                      </span>
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <Clock className="w-3 h-3" />
                        {news.time}
                      </span>
                      {news.impact && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          news.impact === 'high'
                            ? 'bg-red-500/20 text-red-600 dark:text-red-400'
                            : 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400'
                        }`}>
                          {news.impact} impact
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <motion.div
                      className={`flex items-center gap-2 mt-3 ${
                        hoveredItem === news.id ? 'opacity-100' : 'opacity-0'
                      } transition-opacity`}
                    >
                      <motion.button
                        onClick={(e) => handleLike(e, news.id)}
                        className={`p-1.5 rounded-lg transition-all ${
                          likedNews.has(news.id)
                            ? 'bg-red-500 text-white'
                            : darkMode
                              ? 'bg-gray-700 hover:bg-gray-600'
                              : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Heart className={`w-3.5 h-3.5 ${likedNews.has(news.id) ? 'fill-current' : ''}`} />
                      </motion.button>
                      <motion.button
                        onClick={(e) => handleShare(e, news)}
                        className={`p-1.5 rounded-lg transition-all ${
                          darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </motion.button>
                      <motion.button
                        className={`p-1.5 rounded-lg transition-all ${
                          darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </motion.button>
                      <motion.button
                        className={`ml-auto p-1.5 rounded-lg transition-all ${
                          darkMode ? 'bg-purple-600 text-white' : 'bg-purple-500 text-white'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </motion.button>
                    </motion.div>
                  </div>
                </div>

                {/* Hover Arrow */}
                <motion.div
                  className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${
                    darkMode ? 'text-purple-400' : 'text-purple-600'
                  } ${hoveredItem === news.id ? 'opacity-100' : 'opacity-0'}`}
                  animate={hoveredItem === news.id ? { x: [0, 5, 0] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Button */}
        <motion.button
          className={`w-full mt-4 py-3 rounded-xl font-semibold text-sm transition-all ${
            darkMode
              ? 'bg-purple-600/20 text-purple-400 hover:bg-purple-600/30'
              : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
          } flex items-center justify-center gap-2`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Sparkles className="w-4 h-4" />
          View All Trending Stories
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default TrendingNews;

