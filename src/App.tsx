import { useState, useEffect } from 'react';
import { Habit, User } from './types/habit';
import {
  loadHabits,
  saveHabits,
  loadUsers,
  saveUsers,
  getCurrentUserId,
  setCurrentUserId,
} from './utils/storage';
import { Dashboard } from './components/Dashboard';

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedHabits = loadHabits();
    const loadedUsers = loadUsers();
    setHabits(loadedHabits);

    // Get or create current user
    let userId = getCurrentUserId();
    if (!userId || !loadedUsers.find((u) => u.id === userId)) {
      // Create default user if none exists
      const defaultUser: User = {
        id: crypto.randomUUID(),
        name: 'User',
        createdAt: new Date().toISOString(),
      };
      const newUsers = [...loadedUsers, defaultUser];
      saveUsers(newUsers);
      setCurrentUserId(defaultUser.id);
      setCurrentUser(defaultUser);
    } else {
      const user = loadedUsers.find((u) => u.id === userId);
      if (user) setCurrentUser(user);
    }
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (habits.length > 0 || loadHabits().length > 0) {
      saveHabits(habits);
    }
  }, [habits]);

  const handleAddHabit = (habitData: Omit<Habit, 'id' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setHabits([...habits, newHabit]);
  };

  const handleToggleComplete = (habitId: string, date: string) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id !== habitId) return habit;
        const isCompleted = habit.completedDates.includes(date);
        return {
          ...habit,
          completedDates: isCompleted
            ? habit.completedDates.filter((d) => d !== date)
            : [...habit.completedDates, date].sort(),
        };
      })
    );
  };

  const handleDeleteHabit = (habitId: string) => {
    setHabits(habits.filter((habit) => habit.id !== habitId));
  };


  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <Dashboard
      currentUser={currentUser}
      habits={habits}
      onAddHabit={handleAddHabit}
      onToggleComplete={handleToggleComplete}
      onDeleteHabit={handleDeleteHabit}
    />
  );
}

export default App;

