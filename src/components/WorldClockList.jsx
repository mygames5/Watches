import WorldClock from './WorldClock';

// список всех добавленных часов
export default function WorldClockList({ clocks, onDelete }) {
  if (clocks.length === 0) {
    return (
      <div className="clock-list-empty">
        Добавьте часы, указав название города и часовой пояс
      </div>
    );
  }

  return (
    <div className="clock-list">
      {clocks.map(clock => (
        <WorldClock
          key={clock.id}
          id={clock.id}
          name={clock.name}
          offset={clock.offset}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
