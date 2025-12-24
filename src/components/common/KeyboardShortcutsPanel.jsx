import React, { useState, useEffect } from 'react';
import { X, Keyboard } from 'lucide-react';

/**
 * Keyboard Shortcuts Panel Component
 * Displays available keyboard shortcuts for the application
 */
const KeyboardShortcutsPanel = ({ darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Listen for ? key to toggle shortcuts panel
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '?' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }

      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const shortcuts = [
    { keys: ['Ctrl/Cmd', 'K'], description: 'Open search' },
    { keys: ['1-5'], description: 'Navigate to tabs' },
    { keys: ['G', 'H'], description: 'Go to home' },
    { keys: ['G', 'M'], description: 'Go to map' },
    { keys: ['G', 'P'], description: 'Go to profile' },
    { keys: ['N'], description: 'New post' },
    { keys: ['R'], description: 'Refresh content' },
    { keys: ['Esc'], description: 'Close modals' },
    { keys: ['?'], description: 'Toggle this panel' },
    { keys: ['Ctrl/Cmd', '↑'], description: 'Scroll to top' },
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-32 lg:bottom-20 right-4 lg:right-8 p-3 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 z-40 ${
          darkMode
            ? 'bg-gray-800/90 text-white hover:bg-gray-700/90'
            : 'bg-white/90 text-gray-800 hover:bg-gray-50/90'
        }`}
        aria-label="Show keyboard shortcuts"
      >
        <Keyboard className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <div className="flex items-center gap-3">
            <Keyboard className={`w-6 h-6 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Keyboard Shortcuts
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className={`p-2 rounded-lg transition-colors ${
              darkMode
                ? 'hover:bg-gray-700 text-gray-400 hover:text-white'
                : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
            aria-label="Close shortcuts panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortcuts List */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <div className="space-y-3">
            {shortcuts.map((shortcut, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
                }`}
              >
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {shortcut.description}
                </span>
                <div className="flex gap-1">
                  {shortcut.keys.map((key, keyIndex) => (
                    <kbd
                      key={keyIndex}
                      className={`px-2 py-1 text-xs font-semibold rounded ${
                        darkMode
                          ? 'bg-gray-600 text-gray-200 border border-gray-500'
                          : 'bg-white text-gray-800 border border-gray-300 shadow-sm'
                      }`}
                    >
                      {key}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t text-center ${
          darkMode ? 'border-gray-700 bg-gray-700/30' : 'border-gray-200 bg-gray-50/50'
        }`}>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Press <kbd className={`px-1.5 py-0.5 rounded text-xs font-semibold ${
              darkMode ? 'bg-gray-600 text-gray-200' : 'bg-white text-gray-800 border border-gray-300'
            }`}>?</kbd> to toggle this panel
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcutsPanel;

