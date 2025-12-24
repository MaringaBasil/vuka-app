import React, { useState, useEffect } from 'react';
import { Search, X, TrendingUp, Clock, MapPin, Building2 } from 'lucide-react';
import { MOCK_TASKS, MOCK_NEWS, MOCK_ORGS } from '../../constants';

const UnifiedSearch = ({ darkMode, onResultClick, isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ tasks: [], news: [], organizations: [] });
  const [activeTab, setActiveTab] = useState('all');
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      const searchLower = query.toLowerCase();

      const tasks = MOCK_TASKS.filter(
        task =>
          task.title.toLowerCase().includes(searchLower) ||
          task.description.toLowerCase().includes(searchLower) ||
          task.category.toLowerCase().includes(searchLower)
      ).slice(0, 5);

      const news = MOCK_NEWS.filter(
        item =>
          item.title.toLowerCase().includes(searchLower) ||
          item.content.toLowerCase().includes(searchLower)
      ).slice(0, 5);

      const organizations = MOCK_ORGS.filter(
        org =>
          org.name.toLowerCase().includes(searchLower) ||
          org.description.toLowerCase().includes(searchLower)
      ).slice(0, 5);

      setResults({ tasks, news, organizations });
    } else {
      setResults({ tasks: [], news: [], organizations: [] });
    }
  }, [query]);

  const handleSearch = (searchQuery) => {
    if (searchQuery.trim()) {
      const updated = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const totalResults = results.tasks.length + results.news.length + results.organizations.length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="min-h-screen px-4 pt-20 pb-8">
        <div className={`max-w-4xl mx-auto ${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl shadow-2xl overflow-hidden`}>
          {/* Search Header */}
          <div className="p-6 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch(query);
                    if (e.key === 'Escape') onClose();
                  }}
                  placeholder="Search opportunities, organizations, news..."
                  autoFocus
                  className={`w-full pl-12 pr-4 py-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-lg ${
                    darkMode ? 'bg-gray-800 text-white' : 'bg-gray-50 text-gray-900'
                  }`}
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              <button
                onClick={onClose}
                className={`px-6 py-4 rounded-xl font-semibold transition-all ${
                  darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Cancel
              </button>
            </div>

            {/* Tabs */}
            {query && (
              <div className="flex gap-2 mt-4">
                {[
                  { id: 'all', label: `All (${totalResults})` },
                  { id: 'tasks', label: `Opportunities (${results.tasks.length})` },
                  { id: 'organizations', label: `Organizations (${results.organizations.length})` },
                  { id: 'news', label: `News (${results.news.length})` }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                        : darkMode
                        ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {!query && recentSearches.length > 0 && (
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Recent Searches
                  </h3>
                  <button
                    onClick={clearRecentSearches}
                    className="text-sm text-emerald-500 hover:text-emerald-600"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => setQuery(search)}
                      className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${
                        darkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <Clock className="w-4 h-4 text-gray-400" />
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {query && totalResults === 0 && (
              <div className="p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <p className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  No results found
                </p>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Try different keywords or check your spelling
                </p>
              </div>
            )}

            {query && (activeTab === 'all' || activeTab === 'tasks') && results.tasks.length > 0 && (
              <div className="p-6 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}">
                <h3 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <MapPin className="w-4 h-4" />
                  Opportunities
                </h3>
                <div className="space-y-3">
                  {results.tasks.map(task => (
                    <button
                      key={task.id}
                      onClick={() => {
                        onResultClick('task', task);
                        handleSearch(query);
                        onClose();
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all ${
                        darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-3xl">{task.icon}</div>
                        <div className="flex-1">
                          <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {task.title}
                          </h4>
                          <p className={`text-sm line-clamp-1 mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {task.description}
                          </p>
                          <div className="flex items-center gap-4 text-xs">
                            <span className={`px-2 py-1 rounded-full ${
                              darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-50 text-emerald-700'
                            }`}>
                              {task.category}
                            </span>
                            <span className={darkMode ? 'text-gray-500' : 'text-gray-600'}>
                              {task.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {query && (activeTab === 'all' || activeTab === 'organizations') && results.organizations.length > 0 && (
              <div className="p-6 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}">
                <h3 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <Building2 className="w-4 h-4" />
                  Organizations
                </h3>
                <div className="space-y-3">
                  {results.organizations.map(org => (
                    <button
                      key={org.id}
                      onClick={() => {
                        onResultClick('organization', org);
                        handleSearch(query);
                        onClose();
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all ${
                        darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-3xl">{org.icon}</div>
                        <div className="flex-1">
                          <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {org.name}
                          </h4>
                          <p className={`text-sm line-clamp-1 mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {org.description}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              darkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-blue-700'
                            }`}>
                              {org.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {query && (activeTab === 'all' || activeTab === 'news') && results.news.length > 0 && (
              <div className="p-6">
                <h3 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <TrendingUp className="w-4 h-4" />
                  News & Updates
                </h3>
                <div className="space-y-3">
                  {results.news.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onResultClick('news', item);
                        handleSearch(query);
                        onClose();
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all ${
                        darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
                      }`}
                    >
                      <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {item.title}
                      </h4>
                      <p className={`text-sm line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.content}
                      </p>
                      <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        {item.time}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnifiedSearch;

