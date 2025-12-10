import { useState } from 'react';
import { Habit, User, getTodayDate } from '../types/habit';
import { HabitList } from './HabitList';
import { AddHabitForm } from './AddHabitForm';

interface DashboardProps {
  currentUser: User;
  habits: Habit[];
  onAddHabit: (habit: Omit<Habit, 'id' | 'createdAt'>) => void;
  onToggleComplete: (habitId: string, date: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

export function Dashboard({
  currentUser,
  habits,
  onAddHabit,
  onToggleComplete,
  onDeleteHabit,
}: DashboardProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const today = getTodayDate();
  const todayFormatted = new Date(today + 'T00:00:00').toLocaleDateString(
    'en-US',
    { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  );

  const userHabits = habits.filter((h) => h.userId === currentUser.id);

  const handleAddHabit = (habit: Omit<Habit, 'id' | 'createdAt'>) => {
    onAddHabit(habit);
    setShowAddForm(false);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Habit Tracker</h1>
        <div className="user-info">
          {currentUser.avatar && <span>{currentUser.avatar}</span>}
          <span>{currentUser.name}</span>
        </div>
      </header>
      <div className="dashboard-content">
        <div className="today-header">
          <h2>Today</h2>
          <p className="today-date">{todayFormatted}</p>
        </div>
        {showAddForm ? (
          <AddHabitForm
            userId={currentUser.id}
            onAdd={handleAddHabit}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="btn btn-primary"
          >
            + Add Habit
          </button>
        )}
        <HabitList
          habits={userHabits}
          onToggleComplete={onToggleComplete}
          onDelete={onDeleteHabit}
        />
      </div>
    </div>
  );
}

