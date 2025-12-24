import React from 'react';
import { motion } from 'framer-motion';
import { Store, ArrowRight, MapPin, Clock, AlertCircle, Sparkles } from 'lucide-react';

/**
 * FoodShareSection - Quick preview section for food giveaways on home screen
 */
const FoodShareSection = ({ darkMode, onViewAll, showToast }) => {
  // Featured giveaways (would come from API in production)
  const featuredGiveaways = [
    {
      id: 1,
      shopName: 'Woolworths Sandton',
      location: 'Sandton City',
      distance: '1.2 km',
      foodType: 'Fresh Bread & Pastries',
      available: 50,
      claimed: 23,
      pickupTime: 'Today, 6:00 PM',
      urgent: true
    },
    {
      id: 2,
      shopName: 'Pick n Pay Alexandra',
      location: 'Alexandra Township',
      distance: '3.5 km',
      foodType: 'Fresh Fruits & Vegetables',
      available: 100,
      claimed: 45,
      pickupTime: 'Tomorrow, 4:00 PM',
      urgent: false
    },
    {
      id: 3,
      shopName: 'Checkers Diepsloot',
      location: 'Diepsloot',
      distance: '2.8 km',
      foodType: 'Prepared Meals',
      available: 30,
      claimed: 28,
      pickupTime: 'Today, 7:30 PM',
      urgent: true
    }
  ];

  const handleQuickClaim = (giveaway) => {
    showToast?.(`Claiming ${giveaway.foodType} from ${giveaway.shopName}`, 'success');
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        rounded-2xl p-5 mb-6
        ${darkMode
          ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700'
          : 'bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200'
        }
        shadow-lg
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg">
            <Store className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Community Food Share
            </h2>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Free food from local shops
            </p>
          </div>
        </div>
        <button
          onClick={onViewAll}
          className={`
            flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold
            ${darkMode
              ? 'bg-slate-700 text-emerald-400 hover:bg-slate-600'
              : 'bg-white text-emerald-600 hover:bg-emerald-50'
            }
            transition-all shadow-sm hover:shadow
          `}
        >
          View All
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Info Banner */}
      <div className={`
        p-3 rounded-lg mb-4 flex items-start gap-2
        ${darkMode ? 'bg-blue-900/20 border border-blue-800/30' : 'bg-blue-100/50 border border-blue-200'}
      `}>
        <Sparkles className={`w-4 h-4 mt-0.5 flex-shrink-0 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
        <p className={`text-xs ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
          Local shops are giving away surplus food. Claim yours now!
        </p>
      </div>

      {/* Featured Giveaways */}
      <div className="space-y-3">
        {featuredGiveaways.map((giveaway, index) => {
          const availableItems = giveaway.available - giveaway.claimed;
          const isLowStock = availableItems <= 5;

          return (
            <motion.div
              key={giveaway.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                p-3 rounded-xl border-2 cursor-pointer transition-all hover:scale-[1.02]
                ${darkMode
                  ? 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                  : 'bg-white border-gray-200 hover:border-gray-300'
                }
                ${giveaway.urgent ? (darkMode ? 'ring-1 ring-red-500/30' : 'ring-1 ring-red-400/30') : ''}
              `}
              onClick={() => handleQuickClaim(giveaway)}
            >
              <div className="flex items-start gap-3">
                {/* Shop Icon */}
                <div className={`
                  w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0
                  ${giveaway.urgent
                    ? 'bg-red-100 dark:bg-red-900/30'
                    : 'bg-emerald-100 dark:bg-emerald-900/30'
                  }
                `}>
                  <Store className={`w-6 h-6 ${giveaway.urgent ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'} truncate`}>
                        {giveaway.shopName}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-1">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{giveaway.location}</span>
                        <span className="px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded text-[10px] font-medium">
                          {giveaway.distance}
                        </span>
                      </div>
                    </div>

                    {/* Urgent Badge */}
                    {giveaway.urgent && (
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full whitespace-nowrap">
                        <AlertCircle className="w-3 h-3" />
                        URGENT
                      </span>
                    )}
                  </div>

                  {/* Food Type */}
                  <p className={`text-xs font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {giveaway.foodType}
                  </p>

                  {/* Bottom Info */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400">
                      <Clock className="w-3 h-3" />
                      {giveaway.pickupTime}
                    </div>
                    <div className={`
                      px-2 py-0.5 rounded-lg text-[11px] font-bold
                      ${isLowStock
                        ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400'
                        : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                      }
                    `}>
                      {availableItems} left
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-gray-200'}`}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(giveaway.claimed / giveaway.available) * 100}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  className={`h-full ${isLowStock ? 'bg-orange-500' : 'bg-emerald-500'}`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* CTA */}
      <motion.button
        onClick={onViewAll}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`
          w-full mt-4 py-3 rounded-xl font-bold text-sm
          bg-gradient-to-r from-orange-500 to-red-500 text-white
          hover:from-orange-600 hover:to-red-600
          shadow-lg hover:shadow-xl transition-all
          flex items-center justify-center gap-2
        `}
      >
        <Store className="w-5 h-5" />
        Explore All Food Giveaways
      </motion.button>
    </motion.section>
  );
};

export default FoodShareSection;

