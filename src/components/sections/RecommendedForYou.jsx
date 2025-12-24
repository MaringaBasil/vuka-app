// filepath: c:\Users\qxz3g6k\Desktop\repos\vuka-app\src\components\sections\RecommendedForYou.jsx
import React, { useMemo, useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { MOCK_TASKS, MOCK_NEWS } from '../../constants';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const RecommendedForYou = ({ darkMode = false, onSelectTask = () => {}, onSelectNews = () => {}, userProfile = {}, setUserProfile = () => {} }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [previewTask, setPreviewTask] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  // Determine preferred categories from userProfile.preferences or infer from badges/bookmarks
  const preferredCategories = useMemo(() => {
    if (userProfile && Array.isArray(userProfile.preferences) && userProfile.preferences.length > 0) {
      return userProfile.preferences;
    }
    // Fallback: infer from badges or top-level activity (simple heuristic)
    const guesses = [];
    if (userProfile && userProfile.badges) {
      if (userProfile.badges.includes('💚')) guesses.push('environment');
      if (userProfile.badges.includes('🔥')) guesses.push('community');
    }
    return guesses.length ? guesses : ['community', 'environment'];
  }, [userProfile]);

  // Filter tasks by preferred categories first
  const recommendedTasks = useMemo(() => {
    const preferred = MOCK_TASKS.filter(t => preferredCategories.includes(t.category.toLowerCase())).slice(0, 3);
    const others = MOCK_TASKS.filter(t => !preferredCategories.includes(t.category.toLowerCase())).slice(0, 2);
    return [...preferred, ...others];
  }, [preferredCategories]);

  const recommendedNews = useMemo(() => MOCK_NEWS.slice(0, 3), []);

  const handleTaskClick = (task) => {
    // update user preference to prioritize this task's category
    const category = (task.category || '').toLowerCase();
    const prefs = Array.isArray(userProfile.preferences) ? [...userProfile.preferences] : [];
    if (category && !prefs.includes(category)) {
      const newPrefs = [category, ...prefs].slice(0, 5);
      try {
        setUserProfile({ ...userProfile, preferences: newPrefs });
        localStorage.setItem('userProfile', JSON.stringify({ ...userProfile, preferences: newPrefs }));
      } catch (err) {
        // ignore storage errors
      }
    }
    onSelectTask(task);
  };

  return (
    <aside className={`space-y-4 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
      <div className={`rounded-xl p-3 ${darkMode ? 'bg-card-dark/60 border border-background-dark' : 'bg-white/90 border border-gray-100'} shadow-md`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold">Recommended for you</h3>
          <button onClick={() => setCollapsed(c => !c)} className="flex items-center gap-1 text-xs text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200" aria-expanded={!collapsed} aria-controls="recommended-list">
            <span>{collapsed ? 'Expand' : 'Collapse'}</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {collapsed ? (
          <div className="text-xs text-gray-500">Personalized picks based on your activity</div>
        ) : (
          <div className="space-y-3" id="recommended-list">
            <AnimatePresence>
              {recommendedTasks.map((task, idx) => (
                <motion.button
                  key={task.id}
                  onClick={() => handleTaskClick(task)}
                  onMouseEnter={() => setPreviewTask(task)}
                  onMouseLeave={() => setPreviewTask(null)}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                  className="w-full text-left flex items-start gap-3 p-2 rounded-lg hover:bg-emerald-50/60 transition"
                >
                  <div className="w-10 h-10 rounded-md bg-emerald-100 flex items-center justify-center text-emerald-700 font-semibold text-sm">{task.title.charAt(0)}</div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{task.title}</div>
                    <div className="text-xs text-gray-500">{task.location} • {task.date || 'Flexible'}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </motion.button>
              ))}
            </AnimatePresence>

            {/* Preview Card for hover / focus */}
            <div aria-hidden={previewTask ? 'false' : 'true'}>
              {previewTask && (
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`mt-2 p-3 rounded-lg shadow-md bg-white/95 text-sm ${darkMode ? 'bg-card-dark/60' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold">{previewTask.title}</div>
                      <div className="text-xs text-gray-500">{previewTask.location} • {previewTask.date || 'Flexible'}</div>
                    </div>
                    <div className="text-xs text-gray-400">{previewTask.participants.joined}/{previewTask.participants.total}</div>
                  </div>
                  <div className="mt-2 text-xs text-gray-600">{previewTask.description ? previewTask.description.substring(0, 120) + (previewTask.description.length > 120 ? '...' : '') : 'No description available'}</div>
                </motion.div>
              )}
            </div>

            <div className="mt-2 text-xs text-center">
              <button className="text-emerald-600 font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-emerald-200" onClick={() => alert('Followed recommendations!')}>Follow these picks</button>
            </div>
          </div>
        )}
      </div>

      <div className={`rounded-xl p-3 ${darkMode ? 'bg-card-dark/50 border border-background-dark' : 'bg-white/90 border border-gray-100'} shadow-md`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold">Trending News</h3>
          <button className="text-xs text-emerald-600 hover:underline focus:outline-none focus:ring-2 focus:ring-emerald-200">More</button>
        </div>

        {collapsed ? (
          <div className="text-xs text-gray-500">{recommendedNews.length} trending articles</div>
        ) : (
          <div className="space-y-2">
            {recommendedNews.map(n => (
              <button key={n.id} onClick={() => onSelectNews(n)} className="w-full text-left p-2 rounded hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-emerald-200">
                <div className="text-sm font-semibold">{n.title}</div>
                <div className="text-xs text-gray-500">{n.source || 'Vuka'}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default RecommendedForYou;
