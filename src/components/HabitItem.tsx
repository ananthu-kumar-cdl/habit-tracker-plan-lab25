import { useState } from 'react';
import { Habit, getTodayDate } from '../types/habit';
import { calculateStreak } from '../utils/streak';
import { StreakCounter } from './StreakCounter';
import { DatePicker } from './DatePicker';

interface HabitItemProps {
  habit: Habit;
  isCompletedToday: boolean;
  onToggleComplete: (habitId: string, date: string) => void;
  onDelete: (habitId: string) => void;
}

export function HabitItem({
  habit,
  isCompletedToday,
  onToggleComplete,
  onDelete,
}: HabitItemProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const today = getTodayDate();
  const streak = calculateStreak(habit.completedDates);

  const handleToggle = () => {
    onToggleComplete(habit.id, today);
  };

  const handleDateSelect = (date: string) => {
    onToggleComplete(habit.id, date);
  };

  return (
    <>
      <div className="habit-item">
        <div className="habit-main">
          <label className="habit-checkbox">
            <input
              type="checkbox"
              checked={isCompletedToday}
              onChange={handleToggle}
            />
            <span className="habit-name">{habit.name}</span>
          </label>
          {habit.time && (
            <span className="habit-time">⏰ {habit.time}</span>
          )}
        </div>
        <div className="habit-actions">
          <StreakCounter streak={streak} />
          <button
            onClick={() => setShowDatePicker(true)}
            className="btn btn-small"
          >
            Mark Past Day
          </button>
          <button
            onClick={() => onDelete(habit.id)}
            className="btn btn-small btn-danger"
          >
            Delete
          </button>
        </div>
      </div>
      {showDatePicker && (
        <DatePicker
          completedDates={habit.completedDates}
          onSelectDate={handleDateSelect}
          onClose={() => setShowDatePicker(false)}
        />
      )}
    </>
  );
}

