// filepath: c:\Users\qxz3g6k\Desktop\repos\vuka-app\src\components\sections\LiveActivity.jsx
import React, { useEffect, useState, useRef } from 'react';
import { Activity, Clock, Pause, Play } from 'lucide-react';
import { connectMockWebSocket } from '../../services/mockWebSocketService';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const LiveActivity = ({ darkMode = false, onEventClick = () => {} }) => {
  const [events, setEvents] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const wsRef = useRef(null);
  const [collapsed, setCollapsed] = useState(false);
  const listRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Connect to mock websocket and handle messages
    wsRef.current = connectMockWebSocket((message) => {
      try {
        const payload = JSON.parse(message.data);
        // Batch initial payload
        if (payload && payload.type === 'batch' && Array.isArray(payload.initial)) {
          setEvents(payload.initial.slice(0, 5));
          return;
        }

        // Single message
        if (payload) {
          setEvents(prev => {
            const next = [payload, ...prev].slice(0, 8);
            return next;
          });
        }
      } catch (err) {
        // Ignore parse errors
      }
    });

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, []);

  // Pause/unpause effect
  useEffect(() => {
    if (isPaused && wsRef.current) {
      // Closing the mock socket pauses updates
      wsRef.current.close();
      wsRef.current = null;
    } else if (!isPaused && !wsRef.current) {
      wsRef.current = connectMockWebSocket((message) => {
        try {
          const payload = JSON.parse(message.data);
          if (payload && payload.type === 'batch' && Array.isArray(payload.initial)) {
            setEvents(payload.initial.slice(0, 5));
            return;
          }
          if (payload) setEvents(prev => [payload, ...prev].slice(0, 8));
        } catch (err) {}
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused]);

  const handleToggle = () => setCollapsed(c => !c);

  // Auto-highlight the newest event briefly
  useEffect(() => {
    if (!events.length || shouldReduceMotion) return;
    const el = listRef.current?.firstElementChild;
    if (el) {
      el.classList.add('animate-pulse-glow');
      const t = setTimeout(() => el.classList.remove('animate-pulse-glow'), 1500);
      return () => clearTimeout(t);
    }
  }, [events, shouldReduceMotion]);

  return (
    <div className={`rounded-xl p-4 ${darkMode ? 'bg-card-dark/60 border border-background-dark' : 'bg-white/95 border border-gray-100'} shadow-md`}>
      <div className="flex items-center gap-2 mb-3">
        <Activity className="w-4 h-4 text-emerald-600" />
        <h4 className="text-sm font-bold">Live Activity</h4>
        <span className="ml-2 text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> Live</span>

        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => setIsPaused(p => !p)} className="p-1 rounded hover:bg-gray-100/60 focus:outline-none focus:ring-2 focus:ring-emerald-200" aria-pressed={isPaused} aria-label={isPaused ? 'Resume live updates' : 'Pause live updates'}>
            {isPaused ? <Play className="w-4 h-4 text-emerald-600" /> : <Pause className="w-4 h-4 text-emerald-600" />}
          </button>
          <button onClick={handleToggle} className="p-1 rounded hover:bg-gray-100/60 hidden md:inline focus:outline-none focus:ring-2 focus:ring-emerald-200" aria-pressed={collapsed} aria-label={collapsed ? 'Expand activity' : 'Collapse activity'}>
            <span className="text-xs text-gray-500">{collapsed ? 'Expand' : 'Collapse'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible on tablet: show compact summary when collapsed */}
      {collapsed ? (
        <div className="text-sm text-gray-500">{events.length} recent events • {isPaused ? 'Paused' : 'Live'}</div>
      ) : (
        <div>
          <ul className="space-y-2" ref={listRef}>
            <AnimatePresence initial={false}>
              {events.map(ev => (
                <motion.li
                  key={ev.id}
                  layout
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => onEventClick(ev)}
                  className="flex items-start gap-3 p-2 rounded hover:bg-gray-50 transition cursor-pointer"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onEventClick(ev); }}
                  role="button"
                  aria-label={`Open event ${ev.text}`}
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 font-semibold text-sm">•</div>
                  <div className="flex-1 text-sm">
                    <div className="font-medium">{ev.text}</div>
                    <div className="text-xs text-gray-400">{ev.time}</div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      )}
    </div>
  );
};

export default LiveActivity;
