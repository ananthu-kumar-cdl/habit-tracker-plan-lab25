import { Habit, getTodayDate } from '../types/habit';
import { HabitItem } from './HabitItem';

interface HabitListProps {
  habits: Habit[];
  onToggleComplete: (habitId: string, date: string) => void;
  onDelete: (habitId: string) => void;
}

export function HabitList({
  habits,
  onToggleComplete,
  onDelete,
}: HabitListProps) {
  const today = getTodayDate();

  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <p>No habits yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          isCompletedToday={habit.completedDates.includes(today)}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

