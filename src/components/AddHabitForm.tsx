import { useState } from 'react';
import { Habit } from '../types/habit';

interface AddHabitFormProps {
  userId: string;
  onAdd: (habit: Omit<Habit, 'id' | 'createdAt'>) => void;
  onCancel?: () => void;
}

export function AddHabitForm({ userId, onAdd, onCancel }: AddHabitFormProps) {
  const [name, setName] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd({
        userId,
        name: name.trim(),
        time: time.trim() || undefined,
        completedDates: [],
      });
      setName('');
      setTime('');
      onCancel?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-habit-form">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Habit name"
        required
        className="habit-name-input"
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        placeholder="Optional time"
        className="habit-time-input"
      />
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Add Habit
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

