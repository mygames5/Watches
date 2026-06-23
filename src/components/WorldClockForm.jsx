import { useState } from 'react';

// форма добавления новых часов
export default function WorldClockForm({ onAdd }) {
  const [name, setName]     = useState('');
  const [offset, setOffset] = useState('');
  const [error, setError]   = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    // валидация: название обязательно
    if (!name.trim()) {
      setError('Введите название города');
      return;
    }

    // валидация: смещение должно быть числом от -12 до +14
    const offsetNum = parseFloat(offset);
    if (isNaN(offsetNum) || offsetNum < -12 || offsetNum > 14) {
      setError('Смещение UTC от -12 до +14');
      return;
    }

    setError('');
    onAdd({ name: name.trim(), offset: offsetNum });

    // сбрасываем форму
    setName('');
    setOffset('');
  }

  return (
    <form className="clock-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Название</label>
          <input
            type="text"
            placeholder="Moscow"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Временная зона</label>
          <input
            type="number"
            placeholder="+3"
            step="0.5"
            value={offset}
            onChange={e => setOffset(e.target.value)}
          />
        </div>

        <div className="form-group form-group--btn">
          <label>&nbsp;</label>
          <button type="submit" className="btn-add">Добавить</button>
        </div>
      </div>

      {/* сообщение об ошибке валидации */}
      {error && <div className="form-error">{error}</div>}
    </form>
  );
}
