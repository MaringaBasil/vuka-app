import React, { useState, useMemo, useEffect } from 'react';
import { TrendingUp, Gift, Rocket, Star, Grid, List, SlidersHorizontal, MapPin, Calendar, Users, Award, Sparkles, X } from 'lucide-react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import QuickActions from '../sections/QuickActions';
import TaskCard from '../cards/TaskCard';
import NewsCard from '../cards/NewsCard';
import DonationCard from '../cards/DonationCard';
import FilterPanel from '../modals/FilterPanel';
import AdvancedFilters from '../modals/AdvancedFilters';
import StatsCounter from '../common/StatsCounter';
import EmptyState from '../common/EmptyState';
import QuickStatsBar from '../sections/QuickStatsBar';
import FoodShareSection from '../sections/FoodShareSection';
import { MOCK_TASKS, MOCK_NEWS, MOCK_ORGS, CATEGORIES } from '../../constants';

// Enhanced live activity panel
import LiveActivity from '../sections/LiveActivity.enhanced';

const HomeScreen = ({
  activeSubTab,
  setActiveSubTab,
  filterCategory,
  setFilterCategory,
  setSelectedTask,
  showDonateModal,
  setShowDonateModal,
  likedNews,
  setLikedNews,
  bookmarkedTasks,
  setBookmarkedTasks,
  userProfile,
  setUserProfile,
  showToast,
  darkMode,
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({});
  const [localSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('recommended'); // 'recommended', 'date', 'popular', 'distance'
  const [showScrollTop, setShowScrollTop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Track scroll for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tasks = MOCK_TASKS;
  const news = MOCK_NEWS;
  const orgs = MOCK_ORGS;

  const filteredTasks = useMemo(() => {
    let filtered = tasks
      .filter(task => filterCategory === 'all' || task.category.toLowerCase() === filterCategory)
      .filter(task => !localSearchQuery || task.title.toLowerCase().includes(localSearchQuery.toLowerCase()) || task.location.toLowerCase().includes(localSearchQuery.toLowerCase()));

    // Apply sorting
    switch(sortBy) {
      case 'date':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'popular':
        filtered.sort((a, b) => (b.participants || 0) - (a.participants || 0));
        break;
      case 'distance':
        // Simulate distance sorting (in real app, would use geolocation)
        filtered.sort((a, b) => a.location.localeCompare(b.location));
        break;
      default: // recommended
        break;
    }

    return filtered;
  }, [tasks, filterCategory, localSearchQuery, sortBy]);

  const handleQuickAction = (actionId) => {
    switch(actionId) {
      case 'nearby':
        showToast('Showing nearby opportunities');
        setFilterCategory('all');
        break;
      case 'today':
        showToast('Showing tasks available today');
        break;
      case 'popular':
        showToast('Showing most popular tasks');
        break;
      case 'saved':
        showToast('Showing your bookmarked tasks');
        break;
      default:
        break;
    }
  };

  const handleApplyFilters = (filters) => {
    setAppliedFilters(filters);
    showToast('Filters applied successfully!');
  };

  return (
    <div className={
      `min-h-screen w-full flex ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white' : 'bg-gradient-to-br from-rose-50/30 via-pink-50/30 to-white/80 text-gray-900'} transition-all font-sans`
    }>
      {/* Main Content (full-width; App-level sidebar handles navigation) */}
      <div className="flex flex-1">
        <main className="flex-1 px-2 sm:px-4 md:px-8 lg:px-12 py-6 space-y-5">
           {/* Quick Stats Bar */}
           <QuickStatsBar darkMode={darkMode} />

           {/* Trending Topics / Quick Filters */}
           <motion.div
             className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide"
             initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
             animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
           >
             <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 whitespace-nowrap flex items-center gap-1">
               <Sparkles className="w-4 h-4" />
               Trending:
             </span>
             {[
               { icon: MapPin, label: 'Near Me', onClick: () => handleQuickAction('nearby') },
               { icon: Calendar, label: 'This Weekend', onClick: () => handleQuickAction('today') },
               { icon: Users, label: 'Team Events', onClick: () => setFilterCategory('community') },
               { icon: Award, label: 'High Impact', onClick: () => handleQuickAction('popular') }
             ].map((item, index) => (
               <motion.button
                 key={item.label}
                 onClick={item.onClick}
                 className="flex items-center gap-1.5 px-3 py-1.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:text-emerald-700 dark:hover:text-emerald-300 transition-all shadow-sm hover:shadow border border-gray-200/50 dark:border-slate-700/50 whitespace-nowrap"
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 initial={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                 animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                 transition={{ delay: 0.4 + index * 0.1 }}
               >
                 <item.icon className="w-3.5 h-3.5" />
                 {item.label}
               </motion.button>
             ))}
           </motion.div>
           {/* Main Content: Discover/Feed/Donate */}
           <div className="lg:grid lg:grid-cols-12 lg:gap-4 xl:gap-6">
             {/* Main Grid */}
             <div className="lg:col-span-8 xl:col-span-9 space-y-4">
               {/* Quick Actions - Mobile Only */}
               <div className="lg:hidden animate-slide-up">
                <QuickActions darkMode={darkMode} onActionClick={handleQuickAction} />
               </div>
               {/* Stats Counter - Mobile Only */}
               <div className="lg:hidden">
                <StatsCounter darkMode={darkMode} />
               </div>
               {/* Enhanced Toolbar */}
               {activeSubTab === 'discover' && (
                 <div className="space-y-4">
                   {/* View Controls & Sort */}
                   <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-emerald-100/20">
                     <div className="flex items-center gap-2">
                       {/* View Mode Toggle */}
                       <div className="flex gap-1 bg-gray-100 dark:bg-slate-700 rounded-lg p-1">
                         <button
                           onClick={() => setViewMode('grid')}
                           className={`p-2 rounded transition-all ${
                             viewMode === 'grid'
                               ? 'bg-white dark:bg-slate-600 text-emerald-600 shadow-sm'
                               : 'text-gray-500 hover:text-emerald-600'
                           }`}
                           aria-label="Grid view"
                         >
                           <Grid className="w-4 h-4" />
                         </button>
                         <button
                           onClick={() => setViewMode('list')}
                           className={`p-2 rounded transition-all ${
                             viewMode === 'list'
                               ? 'bg-white dark:bg-slate-600 text-emerald-600 shadow-sm'
                               : 'text-gray-500 hover:text-emerald-600'
                           }`}
                           aria-label="List view"
                         >
                           <List className="w-4 h-4" />
                         </button>
                       </div>

                       {/* Sort Dropdown */}
                       <select
                         value={sortBy}
                         onChange={(e) => setSortBy(e.target.value)}
                         className="px-3 py-2 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
                       >
                         <option value="recommended">Recommended</option>
                         <option value="date">Latest</option>
                         <option value="popular">Most Popular</option>
                         <option value="distance">Nearest</option>
                       </select>
                     </div>

                     {/* Filter Button & Count */}
                     <div className="flex items-center gap-2">
                       <button
                         onClick={() => setShowAdvancedFilters(true)}
                         className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-lg font-medium text-sm hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-all border border-emerald-200 dark:border-emerald-800"
                       >
                         <SlidersHorizontal className="w-4 h-4" />
                         <span>Filters</span>
                         {Object.keys(appliedFilters).length > 0 && (
                           <span className="px-2 py-0.5 bg-emerald-600 text-white rounded-full text-xs font-bold">
                             {Object.keys(appliedFilters).length}
                           </span>
                         )}
                       </button>

                       {/* Results Count */}
                       <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                         {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
                       </div>
                     </div>
                   </div>

                   {/* Category Filters */}
                   <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                     {CATEGORIES.map((category, index) => (
                       <button
                         key={category.id}
                         onClick={() => setFilterCategory(category.id)}
                         className={`px-4 py-2 rounded-full font-semibold text-sm transition shadow hover:shadow-lg hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-emerald-400 whitespace-nowrap ${
                           filterCategory === category.id
                             ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-white scale-105 shadow-emerald-500/20'
                             : 'bg-white text-emerald-700 hover:bg-gray-100 border border-emerald-100'
                         }`}
                         aria-label={`Filter by ${category.label}`}
                       >
                         {category.label}
                       </button>
                     ))}
                   </div>

                   {/* Active Filters Display */}
                   {Object.keys(appliedFilters).length > 0 && (
                     <motion.div
                       initial={{ opacity: 0, y: -10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className="flex flex-wrap gap-2 items-center"
                     >
                       <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Active filters:</span>
                       {Object.entries(appliedFilters).map(([key, value]) => (
                         <motion.div
                           key={key}
                           initial={{ scale: 0 }}
                           animate={{ scale: 1 }}
                           exit={{ scale: 0 }}
                           className="flex items-center gap-1 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-sm"
                         >
                           <span className="font-medium">{key}:</span>
                           <span>{Array.isArray(value) ? value.join(', ') : value}</span>
                           <button
                             onClick={() => {
                               const newFilters = { ...appliedFilters };
                               delete newFilters[key];
                               setAppliedFilters(newFilters);
                             }}
                             className="ml-1 hover:bg-emerald-200 dark:hover:bg-emerald-800 rounded-full p-0.5"
                           >
                             <X className="w-3 h-3" />
                           </button>
                         </motion.div>
                       ))}
                       <button
                         onClick={() => setAppliedFilters({})}
                         className="text-sm text-emerald-600 hover:text-emerald-700 font-medium underline"
                       >
                         Clear all
                       </button>
                     </motion.div>
                   )}
                   {/* Task Cards Grid/List */}
                   <AnimatePresence mode="wait">
                     <motion.div
                       key={viewMode}
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       exit={{ opacity: 0 }}
                       transition={{ duration: 0.2 }}
                       className={activeSubTab === 'discover' ? 'block' : 'hidden'}
                     >
                       <div className={
                         viewMode === 'grid'
                           ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                           : 'space-y-3'
                       }>
                         {filteredTasks.length > 0 ? (
                          filteredTasks.map((task, index) => (
                            <motion.div
                              key={task.id}
                              whileHover={shouldReduceMotion ? undefined : { scale: viewMode === 'grid' ? 1.01 : 1.005 }}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.35, delay: index * 0.05 }}
                            >
                              <TaskCard
                                task={task}
                                onClick={() => setSelectedTask(task)}
                                darkMode={darkMode}
                                showToast={showToast}
                                viewMode={viewMode}
                              />
                            </motion.div>
                           ))
                         ) : (
                           <div className="col-span-full">
                             <EmptyState
                               type="search"
                               title="No tasks found"
                               message="Try adjusting your filters or search query to discover more opportunities"
                               darkMode={darkMode}
                               action={{
                                 label: 'Clear Filters',
                                 onClick: () => {
                                   setFilterCategory('all');
                                   setAppliedFilters({});
                                   showToast('Filters cleared');
                                 }
                               }}
                             />
                           </div>
                         )}
                       </div>
                     </motion.div>
                   </AnimatePresence>
                 </div>
               )}
               {/* News Feed - Compact */}
               {activeSubTab === 'feed' && (
                 <div className="space-y-3">
                   {news.length > 0 ? (
                    news.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: index * 0.05 }}
                          whileHover={{ scale: 1.005 }}
                        >
                          <NewsCard
                            news={item}
                            darkMode={darkMode}
                            liked={likedNews.has(item.id)}
                            setLikedNews={setLikedNews}
                          />
                        </motion.div>
                       ))
                     ) : (
                       <EmptyState type="news" title="No news found" message="Check back later for updates" darkMode={darkMode} />
                     )}
                   </div>
                 )}
                 {/* Donate Feed - Compact */}
                 {activeSubTab === 'donate' && (
                   <div className="space-y-3">
                     {orgs.length > 0 ? (
                      orgs.map((org, index) => (
                        <motion.div
                          key={org.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: index * 0.05 }}
                          whileHover={{ scale: 1.005 }}
                        >
                          <DonationCard org={org} darkMode={darkMode} />
                        </motion.div>
                       ))
                     ) : (
                       <EmptyState type="donate" title="No organizations found" message="Check back later for more opportunities" darkMode={darkMode} />
                     )}
                   </div>
                 )}
               </div>
               {/* Right Panel: Enhanced Live Activity Only */}
               <aside className="lg:col-span-4 xl:col-span-3 space-y-5 hidden md:block">
                 <LiveActivity darkMode={darkMode} onEventClick={(e) => showToast(e.text)} />
               </aside>
             </div>
         </main>
       </div>
      {/* Filter Panel */}
       <FilterPanel
         isOpen={showFilters}
         onClose={() => setShowFilters(false)}
         darkMode={darkMode}
         onApplyFilters={handleApplyFilters}
         currentFilters={appliedFilters}
       />
       {/* Advanced Filters Modal */}
       {showAdvancedFilters && (
         <AdvancedFilters
           darkMode={darkMode}
           onApplyFilters={handleApplyFilters}
           onClose={() => setShowAdvancedFilters(false)}
         />
       )}

       {/* Scroll to Top Button */}
       <AnimatePresence>
         {showScrollTop && (
           <motion.button
             initial={{ opacity: 0, scale: 0 }}
             animate={{ opacity: 1, scale: 1 }}
             exit={{ opacity: 0, scale: 0 }}
             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
             className="fixed bottom-20 right-6 z-50 p-4 bg-gradient-to-r from-emerald-500 to-teal-400 text-white rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-400/50"
             aria-label="Scroll to top"
           >
             <TrendingUp className="w-5 h-5 rotate-[-90deg]" />
           </motion.button>
         )}
       </AnimatePresence>
     </div>
   );
 };

 export default HomeScreen;
