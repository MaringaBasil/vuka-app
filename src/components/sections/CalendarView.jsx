import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';

const CalendarView = ({ darkMode, tasks, onTaskClick }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  // Mock task dates
  const taskDates = {
    3: [{ title: 'Serve Lunch', time: '2pm', emoji: '🍲' }],
    7: [{ title: 'Park Cleanup', time: '8am', emoji: '🌳' }],
    12: [{ title: 'Coding Workshop', time: '10am', emoji: '💻' }],
    15: [{ title: 'Elder Care', time: '2pm', emoji: '👴' }],
    20: [{ title: 'Food Bank', time: '9am', emoji: '📦' }],
    24: [{ title: 'Soccer Coaching', time: '3pm', emoji: '⚽' }],
  };

  const renderCalendarDays = () => {
    const days = [];
    const totalCells = Math.ceil((daysInMonth + firstDayOfMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
      const dayNumber = i - firstDayOfMonth + 1;
      const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth;
      const isToday = isCurrentMonth &&
        dayNumber === new Date().getDate() &&
        currentDate.getMonth() === new Date().getMonth() &&
        currentDate.getFullYear() === new Date().getFullYear();

      const dayTasks = isCurrentMonth ? taskDates[dayNumber] : null;

      days.push(
        <div
          key={i}
          className={`relative min-h-24 p-2 border ${
            darkMode ? 'border-gray-700' : 'border-gray-200'
          } ${!isCurrentMonth && 'opacity-30'} ${
            isToday && 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500'
          } hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer`}
        >
          {isCurrentMonth && (
            <>
              <div className={`text-sm font-semibold ${
                isToday
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : darkMode
                  ? 'text-gray-300'
                  : 'text-gray-700'
              }`}>
                {dayNumber}
              </div>
              {dayTasks && (
                <div className="mt-1 space-y-1">
                  {dayTasks.map((task, idx) => (
                    <div
                      key={idx}
                      onClick={() => onTaskClick && onTaskClick(task)}
                      className={`text-xs p-1 rounded ${
                        darkMode ? 'bg-blue-900/50 hover:bg-blue-800' : 'bg-blue-100 hover:bg-blue-200'
                      } truncate transition-colors`}
                    >
                      <div className="flex items-center gap-1">
                        <span>{task.emoji}</span>
                        <span className="font-medium truncate">{task.title}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-2.5 h-2.5" />
                        <span>{task.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      );
    }

    return days;
  };

  const upcomingTasks = [
    { id: 1, title: 'Serve Lunch at Community Kitchen', date: 'Tomorrow, 2pm', location: 'Diepsloot', emoji: '🍲' },
    { id: 2, title: 'Park Cleanup Drive', date: 'Sat, 8am', location: 'Soweto Park', emoji: '🌳' },
    { id: 3, title: 'Teach Kids Coding', date: 'Next Mon, 10am', location: 'Alexandra', emoji: '💻' },
  ];

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <p className="text-sm text-gray-500">Your volunteering schedule</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={previousMonth}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
            >
              Today
            </button>
            <button
              onClick={nextMonth}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Day Names */}
        <div className="grid grid-cols-7 gap-px mb-px">
          {dayNames.map((day) => (
            <div
              key={day}
              className={`text-center text-sm font-semibold py-2 ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden">
          {renderCalendarDays()}
        </div>
      </div>

      {/* Upcoming Tasks */}
      <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          <CalendarIcon className="w-5 h-5 text-emerald-500" />
          Upcoming Tasks
        </h3>
        <div className="space-y-3">
          {upcomingTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => onTaskClick && onTaskClick(task)}
              className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all hover:scale-102 ${
                darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900 dark:to-teal-900 rounded-xl flex items-center justify-center text-2xl">
                {task.emoji}
              </div>
              <div className="flex-1">
                <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{task.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{task.location}</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarView;

