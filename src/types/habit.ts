export interface User {
  id: string;
  name: string;
  avatar?: string; // Optional avatar/emoji
  createdAt: string; // ISO date string
}

export interface Habit {
  id: string;
  userId: string; // Link habit to user
  name: string;
  time?: string; // Optional time/reminder (e.g., "08:00")
  completedDates: string[]; // ISO date strings (YYYY-MM-DD)
  createdAt: string; // ISO date string
}

// Helper function to get today's date as ISO string (YYYY-MM-DD)
export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

// Helper function to format date for display
export function formatDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
}

