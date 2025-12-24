import { useState, useCallback, useEffect } from 'react';

/**
 * Custom hook for managing user interactions with enhanced feedback
 */
export const useInteractions = (showToast) => {
  const [isInteracting, setIsInteracting] = useState(false);
  const [interactions, setInteractions] = useState({
    likes: new Set(),
    bookmarks: new Set(),
    shares: new Set(),
  });

  // Handle like with animation feedback
  const handleLike = useCallback((itemId, itemName) => {
    setInteractions(prev => {
      const newLikes = new Set(prev.likes);
      if (newLikes.has(itemId)) {
        newLikes.delete(itemId);
        showToast && showToast('Removed from favorites', 'info');
      } else {
        newLikes.add(itemId);
        showToast && showToast(`Liked ${itemName}!`, 'success');
      }
      return { ...prev, likes: newLikes };
    });
  }, [showToast]);

  // Handle bookmark with animation feedback
  const handleBookmark = useCallback((itemId, itemName) => {
    setInteractions(prev => {
      const newBookmarks = new Set(prev.bookmarks);
      if (newBookmarks.has(itemId)) {
        newBookmarks.delete(itemId);
        showToast && showToast('Bookmark removed', 'info');
      } else {
        newBookmarks.add(itemId);
        showToast && showToast(`${itemName} bookmarked!`, 'success');
      }
      return { ...prev, bookmarks: newBookmarks };
    });
  }, [showToast]);

  // Handle share with clipboard copy
  const handleShare = useCallback(async (itemId, itemName, shareUrl) => {
    setIsInteracting(true);
    try {
      if (navigator.share) {
        await navigator.share({
          title: itemName,
          text: `Check out ${itemName} on Vuka!`,
          url: shareUrl || window.location.href,
        });
        showToast && showToast('Shared successfully!', 'success');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl || window.location.href);
        showToast && showToast('Link copied to clipboard!', 'success');
      } else {
        showToast && showToast('Sharing not supported', 'error');
      }

      setInteractions(prev => {
        const newShares = new Set(prev.shares);
        newShares.add(itemId);
        return { ...prev, shares: newShares };
      });
    } catch (error) {
      console.error('Share failed:', error);
      showToast && showToast('Failed to share', 'error');
    } finally {
      setIsInteracting(false);
    }
  }, [showToast]);

  // Check if item is liked
  const isLiked = useCallback((itemId) => {
    return interactions.likes.has(itemId);
  }, [interactions.likes]);

  // Check if item is bookmarked
  const isBookmarked = useCallback((itemId) => {
    return interactions.bookmarks.has(itemId);
  }, [interactions.bookmarks]);

  // Get interaction stats
  const getStats = useCallback(() => {
    return {
      totalLikes: interactions.likes.size,
      totalBookmarks: interactions.bookmarks.size,
      totalShares: interactions.shares.size,
    };
  }, [interactions]);

  return {
    interactions,
    isInteracting,
    handleLike,
    handleBookmark,
    handleShare,
    isLiked,
    isBookmarked,
    getStats,
  };
};

export default useInteractions;

