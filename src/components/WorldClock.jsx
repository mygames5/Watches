import { useState, useEffect } from 'react';

// вычисляет текущее время с учётом смещения UTC
function getCityTime(offset) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + offset * 3600000);
}

// компонент одних аналоговых часов
export default function WorldClock({ id, name, offset, onDelete }) {
  const [time, setTime] = useState(() => getCityTime(offset));

  // запускаем интервал обновления каждую секунду, очищаем при размонтировании
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getCityTime(offset));
    }, 1000);

    return () => clearInterval(interval);
  }, [offset]);

  const hours   = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  // углы поворота стрелок в градусах
  const secondDeg = (seconds / 60) * 360;
  const minuteDeg = (minutes / 60) * 360 + (seconds / 60) * 6;
  const hourDeg   = (hours / 12) * 360 + (minutes / 60) * 30;

  return (
    <div className="clock-item">
      {/* название города */}
      <div className="clock-name">{name}</div>

      {/* циферблат */}
      <div className="clock-face">
        {/* кнопка удаления */}
        <button
          className="clock-delete"
          title="Удалить"
          onClick={() => onDelete(id)}
        >
          ✕
        </button>

        {/* часовая стрелка */}
        <div
          className="clock-hand hand-hour"
          style={{ transform: `rotate(${hourDeg}deg)` }}
        />

        {/* минутная стрелка */}
        <div
          className="clock-hand hand-minute"
          style={{ transform: `rotate(${minuteDeg}deg)` }}
        />

        {/* секундная стрелка */}
        <div
          className="clock-hand hand-second"
          style={{ transform: `rotate(${secondDeg}deg)` }}
        />

        {/* центральная точка */}
        <div className="clock-center" />
      </div>

      {/* цифровое время под циферблатом */}
      <div className="clock-digital">
        {time.toLocaleTimeString('ru-RU', { hour12: false })}
      </div>
    </div>
  );
}
