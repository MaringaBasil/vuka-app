import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Users,
  AlertCircle,
  CheckCircle,
  Store,
  Package,
  Calendar,
  Info,
  Share2,
  Bookmark,
  BookmarkCheck
} from 'lucide-react';

/**
 * FoodGiveawayCard - Display food giveaway information from local shops
 */
const FoodGiveawayCard = ({
  giveaway,
  onClaim,
  onBookmark,
  onShare,
  isBookmarked = false,
  darkMode = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localBookmarked, setLocalBookmarked] = useState(isBookmarked);

  const handleBookmark = (e) => {
    e.stopPropagation();
    setLocalBookmarked(!localBookmarked);
    onBookmark?.(giveaway.id);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    onShare?.(giveaway);
  };

  const handleClaim = (e) => {
    e.stopPropagation();
    onClaim?.(giveaway);
  };

  // Determine status styling
  const getStatusStyle = () => {
    if (giveaway.claimed >= giveaway.available) {
      return {
        bg: 'bg-gray-100 dark:bg-gray-800',
        text: 'text-gray-600 dark:text-gray-400',
        border: 'border-gray-300 dark:border-gray-600',
        icon: AlertCircle
      };
    }
    if (giveaway.urgent) {
      return {
        bg: 'bg-red-50 dark:bg-red-900/20',
        text: 'text-red-600 dark:text-red-400',
        border: 'border-red-300 dark:border-red-700',
        icon: AlertCircle
      };
    }
    return {
      bg: 'bg-green-50 dark:bg-green-900/20',
      text: 'text-green-600 dark:text-green-400',
      border: 'border-green-300 dark:border-green-700',
      icon: CheckCircle
    };
  };

  const status = getStatusStyle();
  const StatusIcon = status.icon;
  const isSoldOut = giveaway.claimed >= giveaway.available;
  const availableItems = giveaway.available - giveaway.claimed;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className={`
        relative rounded-2xl overflow-hidden cursor-pointer
        ${darkMode
          ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700'
          : 'bg-white border-gray-200'
        }
        border-2 shadow-lg hover:shadow-2xl transition-all duration-300
      `}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Urgent Badge */}
      {giveaway.urgent && !isSoldOut && (
        <div className="absolute top-3 right-3 z-10">
          <motion.span
            className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <AlertCircle className="w-3 h-3" />
            URGENT
          </motion.span>
        </div>
      )}

      {/* Sold Out Badge */}
      {isSoldOut && (
        <div className="absolute top-3 right-3 z-10">
          <span className="px-3 py-1 bg-gray-500 text-white text-xs font-bold rounded-full shadow-lg">
            CLAIMED OUT
          </span>
        </div>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          {/* Shop Icon/Image */}
          <div className={`
            w-14 h-14 rounded-xl flex items-center justify-center text-2xl
            ${status.bg} ${status.border} border-2
          `}>
            {giveaway.shopImage ? (
              <img
                src={giveaway.shopImage}
                alt={giveaway.shopName}
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <Store className={`w-7 h-7 ${status.text}`} />
            )}
          </div>

          {/* Shop Info */}
          <div className="flex-1 min-w-0">
            <h3 className={`font-bold text-lg leading-tight mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {giveaway.shopName}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{giveaway.location}</span>
              {giveaway.distance && (
                <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full">
                  {giveaway.distance}
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleBookmark}
              className={`
                p-2 rounded-lg transition-all
                ${localBookmarked
                  ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }
              `}
            >
              {localBookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Food Type */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-orange-500" />
            <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {giveaway.foodType}
            </span>
          </div>
          {giveaway.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {giveaway.description}
            </p>
          )}
        </div>

        {/* Key Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Availability */}
          <div className={`p-3 rounded-xl ${status.bg} ${status.border} border`}>
            <div className="flex items-center gap-2 mb-1">
              <StatusIcon className={`w-4 h-4 ${status.text}`} />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Available</span>
            </div>
            <div className={`text-lg font-bold ${status.text}`}>
              {availableItems} / {giveaway.available}
            </div>
          </div>

          {/* Time */}
          <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-gray-50'}`}>
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Pickup</span>
            </div>
            <div className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {giveaway.pickupTime}
            </div>
          </div>
        </div>

        {/* Tags */}
        {giveaway.tags && giveaway.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {giveaway.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Expanded Details */}
        <motion.div
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0 }}
          className="overflow-hidden"
        >
          {isExpanded && (
            <div className={`pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-gray-200'} space-y-3`}>
              {/* Additional Info */}
              {giveaway.requirements && (
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Requirements:</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{giveaway.requirements}</p>
                  </div>
                </div>
              )}

              {giveaway.contactInfo && (
                <div className="flex items-start gap-2">
                  <Store className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Contact:</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{giveaway.contactInfo}</p>
                  </div>
                </div>
              )}

              {giveaway.validUntil && (
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Valid Until:</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{giveaway.validUntil}</p>
                  </div>
                </div>
              )}

              {giveaway.recentClaims && giveaway.recentClaims > 0 && (
                <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                  <Users className="w-4 h-4" />
                  <span>{giveaway.recentClaims} people claimed in the last hour</span>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Claim Button */}
        <motion.button
          onClick={handleClaim}
          disabled={isSoldOut}
          whileHover={!isSoldOut ? { scale: 1.02 } : {}}
          whileTap={!isSoldOut ? { scale: 0.98 } : {}}
          className={`
            w-full mt-4 py-3 px-4 rounded-xl font-bold text-sm
            transition-all duration-200 flex items-center justify-center gap-2
            ${isSoldOut
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl'
            }
          `}
        >
          {isSoldOut ? (
            <>
              <AlertCircle className="w-5 h-5" />
              All Items Claimed
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" />
              Claim Your Food
            </>
          )}
        </motion.button>

        {/* View Details Link */}
        <button
          className="w-full mt-2 text-xs text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
        >
          {isExpanded ? 'Show Less' : 'View Full Details'}
        </button>
      </div>
    </motion.div>
  );
};

export default FoodGiveawayCard;

