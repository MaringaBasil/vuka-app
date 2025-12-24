import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Store,
  MapPin,
  Filter,
  Search,
  SlidersHorizontal,
  Sparkles,
  Calendar,
  Clock,
  TrendingUp,
  AlertCircle,
  Package
} from 'lucide-react';
import FoodGiveawayCard from '../cards/FoodGiveawayCard';
import EmptyState from '../common/EmptyState';

/**
 * FoodGiveawayScreen - Shows food giveaways from local shops in the community
 */
const FoodGiveawayScreen = ({ darkMode, showToast }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all'); // all, available, urgent
  const [sortBy, setSortBy] = useState('nearest'); // nearest, time, available
  const [bookmarkedGiveaways, setBookmarkedGiveaways] = useState(new Set());

  // Mock data - In production, this would come from an API
  const MOCK_GIVEAWAYS = [
    {
      id: 1,
      shopName: 'Woolworths Sandton',
      location: 'Sandton City',
      distance: '1.2 km',
      foodType: 'Fresh Bread & Pastries',
      description: 'Day-old bread, pastries, and baked goods. Still fresh and delicious!',
      available: 50,
      claimed: 23,
      pickupTime: 'Today, 6:00 PM - 7:00 PM',
      urgent: true,
      tags: ['Bakery', 'Bread', 'Pastries'],
      shopImage: null,
      requirements: 'Bring your own bag. First come, first served.',
      contactInfo: '011-123-4567',
      validUntil: 'Today, 7:00 PM',
      recentClaims: 5
    },
    {
      id: 2,
      shopName: 'Pick n Pay Alexandra',
      location: 'Alexandra Township',
      distance: '3.5 km',
      foodType: 'Fresh Fruits & Vegetables',
      description: 'Slightly imperfect produce, perfect for meals. Apples, bananas, tomatoes, and more.',
      available: 100,
      claimed: 45,
      pickupTime: 'Tomorrow, 4:00 PM - 6:00 PM',
      urgent: false,
      tags: ['Produce', 'Fresh', 'Healthy'],
      shopImage: null,
      requirements: 'Available for families in need. Please bring ID.',
      contactInfo: '011-234-5678',
      validUntil: 'Tomorrow, 6:00 PM',
      recentClaims: 12
    },
    {
      id: 3,
      shopName: 'Checkers Diepsloot',
      location: 'Diepsloot Extension 1',
      distance: '2.8 km',
      foodType: 'Prepared Meals & Deli Items',
      description: 'Ready-to-eat meals and deli items from today. Heat and serve.',
      available: 30,
      claimed: 28,
      pickupTime: 'Today, 7:30 PM - 8:00 PM',
      urgent: true,
      tags: ['Prepared Food', 'Ready to Eat', 'Deli'],
      shopImage: null,
      requirements: 'Must be collected today. Containers provided.',
      contactInfo: '011-345-6789',
      validUntil: 'Today, 8:00 PM',
      recentClaims: 8
    },
    {
      id: 4,
      shopName: 'Spar Soweto',
      location: 'Orlando East',
      distance: '5.1 km',
      foodType: 'Canned Goods & Dry Foods',
      description: 'Non-perishable items near expiry date. Great for pantry stocking.',
      available: 75,
      claimed: 20,
      pickupTime: 'This Weekend',
      urgent: false,
      tags: ['Canned', 'Non-Perishable', 'Pantry Items'],
      shopImage: null,
      requirements: 'Available all weekend. Limit 10 items per family.',
      contactInfo: '011-456-7890',
      validUntil: 'Sunday, 6:00 PM',
      recentClaims: 3
    },
    {
      id: 5,
      shopName: 'Shoprite Fourways',
      location: 'Fourways Mall',
      distance: '4.2 km',
      foodType: 'Dairy & Frozen Items',
      description: 'Dairy products and frozen goods near sell-by date. Must have cooler bag.',
      available: 40,
      claimed: 15,
      pickupTime: 'Today, 5:00 PM - 6:30 PM',
      urgent: false,
      tags: ['Dairy', 'Frozen', 'Perishable'],
      shopImage: null,
      requirements: 'Bring cooler bag. Must use within 2 days.',
      contactInfo: '011-567-8901',
      validUntil: 'Today, 6:30 PM',
      recentClaims: 4
    },
    {
      id: 6,
      shopName: 'Food Lovers Market Randburg',
      location: 'Randburg',
      distance: '6.3 km',
      foodType: 'Mixed Grocery Box',
      description: 'Surprise box with various items - fruits, veggies, canned goods, and more!',
      available: 25,
      claimed: 10,
      pickupTime: 'Tomorrow, 10:00 AM - 12:00 PM',
      urgent: false,
      tags: ['Mixed', 'Variety', 'Surprise Box'],
      shopImage: null,
      requirements: 'One box per family. Contains 10-15 items.',
      contactInfo: '011-678-9012',
      validUntil: 'Tomorrow, 12:00 PM',
      recentClaims: 2
    }
  ];

  // Filter and sort giveaways
  const filteredGiveaways = useMemo(() => {
    let filtered = MOCK_GIVEAWAYS;

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(g =>
        g.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.foodType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply filter
    if (selectedFilter === 'available') {
      filtered = filtered.filter(g => g.claimed < g.available);
    } else if (selectedFilter === 'urgent') {
      filtered = filtered.filter(g => g.urgent);
    }

    // Apply sort
    if (sortBy === 'nearest') {
      filtered = [...filtered].sort((a, b) =>
        parseFloat(a.distance) - parseFloat(b.distance)
      );
    } else if (sortBy === 'available') {
      filtered = [...filtered].sort((a, b) =>
        (b.available - b.claimed) - (a.available - a.claimed)
      );
    }

    return filtered;
  }, [searchQuery, selectedFilter, sortBy]);

  const handleClaim = (giveaway) => {
    showToast(`Claiming ${giveaway.foodType} from ${giveaway.shopName}. Check your notifications for details!`, 'success');
  };

  const handleBookmark = (id) => {
    setBookmarkedGiveaways(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
        showToast('Removed from bookmarks', 'info');
      } else {
        newSet.add(id);
        showToast('Added to bookmarks', 'success');
      }
      return newSet;
    });
  };

  const handleShare = (giveaway) => {
    showToast(`Sharing ${giveaway.foodType} from ${giveaway.shopName}`, 'info');
  };

  // Quick stats
  const totalAvailable = MOCK_GIVEAWAYS.reduce((sum, g) => sum + (g.available - g.claimed), 0);
  const urgentCount = MOCK_GIVEAWAYS.filter(g => g.urgent && g.claimed < g.available).length;
  const shopsParticipating = MOCK_GIVEAWAYS.length;

  return (
    <div className={`min-h-screen pb-24 ${darkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-20 ${darkMode ? 'bg-slate-900/95' : 'bg-white/95'} backdrop-blur-lg border-b ${darkMode ? 'border-slate-800' : 'border-gray-200'}`}>
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          {/* Title */}
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl shadow-lg">
              <Store className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Community Food Share
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Free food from local shops in your area
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-emerald-50'}`}>
              <div className="flex items-center gap-2 mb-1">
                <Package className={`w-4 h-4 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <span className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Available</span>
              </div>
              <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {totalAvailable}+
              </div>
            </div>

            <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-red-50'}`}>
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className={`w-4 h-4 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
                <span className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Urgent</span>
              </div>
              <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {urgentCount}
              </div>
            </div>

            <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-blue-50'}`}>
              <div className="flex items-center gap-2 mb-1">
                <Store className={`w-4 h-4 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                <span className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Shops</span>
              </div>
              <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {shopsParticipating}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
            <input
              type="text"
              placeholder="Search by shop, location, or food type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`
                w-full pl-10 pr-4 py-3 rounded-xl border-2
                ${darkMode
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-gray-500'
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
                }
                focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all
              `}
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: 'all', label: 'All Food', icon: Package },
              { id: 'available', label: 'Available Now', icon: Clock },
              { id: 'urgent', label: 'Urgent', icon: AlertCircle }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all
                  ${selectedFilter === filter.id
                    ? 'bg-emerald-500 text-white shadow-lg'
                    : darkMode
                      ? 'bg-slate-800 text-gray-400 hover:bg-slate-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }
                `}
              >
                <filter.icon className="w-4 h-4" />
                {filter.label}
              </button>
            ))}
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-2 mt-3">
            <SlidersHorizontal className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
            <span className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Sort by:</span>
            {[
              { id: 'nearest', label: 'Nearest' },
              { id: 'time', label: 'Pickup Time' },
              { id: 'available', label: 'Most Available' }
            ].map(option => (
              <button
                key={option.id}
                onClick={() => setSortBy(option.id)}
                className={`
                  px-3 py-1 rounded-lg text-xs font-medium transition-all
                  ${sortBy === option.id
                    ? darkMode ? 'bg-slate-700 text-white' : 'bg-gray-200 text-gray-900'
                    : darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-800'
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`
            p-4 rounded-xl mb-6 flex items-start gap-3
            ${darkMode ? 'bg-blue-900/20 border border-blue-800' : 'bg-blue-50 border border-blue-200'}
          `}
        >
          <Sparkles className={`w-5 h-5 mt-0.5 ${darkMode ? 'text-blue-400' : 'text-blue-600'} flex-shrink-0`} />
          <div>
            <h3 className={`font-semibold text-sm mb-1 ${darkMode ? 'text-blue-300' : 'text-blue-900'}`}>
              How it works
            </h3>
            <p className={`text-xs ${darkMode ? 'text-blue-400' : 'text-blue-700'}`}>
              Local shops donate surplus food to help the community. Claim items, bring your bag, and pick up at the designated time. First come, first served!
            </p>
          </div>
        </motion.div>

        {/* Results Count */}
        <div className={`text-sm font-medium mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {filteredGiveaways.length === 0 ? (
            'No giveaways found'
          ) : (
            `${filteredGiveaways.length} giveaway${filteredGiveaways.length !== 1 ? 's' : ''} available`
          )}
        </div>

        {/* Giveaway Cards */}
        <AnimatePresence>
          {filteredGiveaways.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredGiveaways.map(giveaway => (
                <FoodGiveawayCard
                  key={giveaway.id}
                  giveaway={giveaway}
                  onClaim={handleClaim}
                  onBookmark={handleBookmark}
                  onShare={handleShare}
                  isBookmarked={bookmarkedGiveaways.has(giveaway.id)}
                  darkMode={darkMode}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Store}
              title="No food giveaways found"
              message="Try adjusting your filters or search query"
              darkMode={darkMode}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FoodGiveawayScreen;

