import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((payload) => {
    // payload: { id?, type, title?, message, time }
    const id = payload.id || Date.now() + Math.floor(Math.random() * 1000);
    const note = {
      id,
      type: payload.type || 'info',
      title: payload.title || '',
      message: payload.message || '',
      time: payload.time || new Date().toLocaleTimeString(),
      read: false,
      raw: payload,
    };
    setNotifications((prev) => [note, ...prev].slice(0, 50)); // keep last 50
  }, []);

  const markRead = useCallback((id) => {
    setNotifications((prev) => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter(n => n.id !== id));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => setNotifications([]), []);

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markRead, removeNotification, markAllRead, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationContext;

