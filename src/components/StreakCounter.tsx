interface StreakCounterProps {
  streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  return (
    <div className="streak-counter">
      <div className="streak-number">{streak}</div>
      <div className="streak-label">
        {streak === 1 ? 'day streak' : 'days streak'}
      </div>
      {streak > 0 && <span className="streak-icon">🔥</span>}
    </div>
  );
}

