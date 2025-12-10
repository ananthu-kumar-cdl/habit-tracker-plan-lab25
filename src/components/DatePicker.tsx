import { useState } from 'react';
import { formatDate } from '../types/habit';

interface DatePickerProps {
  completedDates: string[];
  onSelectDate: (date: string) => void;
  onClose: () => void;
}

export function DatePicker({
  completedDates,
  onSelectDate,
  onClose,
}: DatePickerProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Get last 7 days (excluding today)
  const dates: string[] = [];
  for (let i = 1; i <= 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  dates.reverse(); // Oldest first

  const handleDateClick = (date: string) => {
    if (completedDates.includes(date)) {
      // If already completed, uncomplete it
      onSelectDate(date);
      onClose();
    } else {
      setSelectedDate(date);
    }
  };

  const handleConfirm = () => {
    if (selectedDate) {
      onSelectDate(selectedDate);
      onClose();
    }
  };

  return (
    <div className="date-picker-overlay" onClick={onClose}>
      <div className="date-picker" onClick={(e) => e.stopPropagation()}>
        <div className="date-picker-header">
          <h3>Mark Past Day Complete</h3>
          <button onClick={onClose} className="btn-close">
            ×
          </button>
        </div>
        <div className="date-picker-dates">
          {dates.map((date) => {
            const isCompleted = completedDates.includes(date);
            const isSelected = selectedDate === date;
            return (
              <button
                key={date}
                onClick={() => handleDateClick(date)}
                className={`date-option ${isCompleted ? 'completed' : ''} ${
                  isSelected ? 'selected' : ''
                }`}
                disabled={isCompleted && !isSelected}
              >
                <div className="date-day">{formatDate(date)}</div>
                {isCompleted && <span className="checkmark">✓</span>}
              </button>
            );
          })}
        </div>
        {selectedDate && !completedDates.includes(selectedDate) && (
          <div className="date-picker-actions">
            <button onClick={handleConfirm} className="btn btn-primary">
              Mark Complete
            </button>
            <button onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

