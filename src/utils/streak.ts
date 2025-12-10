/**
 * Calculates the current streak for a habit with grace period logic.
 * Grace period: if exactly 1 day is missed, streak continues.
 * If 2+ consecutive days missed, streak resets.
 * 
 * @param completedDates - Array of ISO date strings (YYYY-MM-DD)
 * @param referenceDate - Optional reference date (defaults to today). Useful for testing.
 * @returns The current streak count
 */
export function calculateStreak(
  completedDates: string[],
  referenceDate?: string
): number {
  if (completedDates.length === 0) return 0;

  const today = referenceDate || new Date().toISOString().split('T')[0];
  const sortedDates = [...completedDates].sort().reverse(); // Most recent first
  
  // Convert to Date objects for comparison
  const todayDate = new Date(today + 'T00:00:00');
  
  let streak = 0;
  let expectedDate = new Date(todayDate);
  let missedDays = 0;
  let dateIndex = 0;

  while (dateIndex < sortedDates.length) {
    const completedDate = new Date(sortedDates[dateIndex] + 'T00:00:00');
    const daysDiff = Math.floor(
      (expectedDate.getTime() - completedDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === 0) {
      // Exact match - continue streak
      streak++;
      expectedDate.setDate(expectedDate.getDate() - 1);
      missedDays = 0; // Reset missed days counter
      dateIndex++;
    } else if (daysDiff === 1 && missedDays === 0) {
      // One day gap - use grace period
      streak++;
      expectedDate.setDate(expectedDate.getDate() - 2); // Skip the missed day
      missedDays = 1;
      dateIndex++;
    } else if (daysDiff > 0) {
      // Gap too large - streak broken
      break;
    } else {
      // This date is in the future relative to expected date
      // Move to next completed date
      dateIndex++;
    }
  }

  return streak;
}

