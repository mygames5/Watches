import { useState } from 'react';
import WorldClockForm from './components/WorldClockForm';
import WorldClockList from './components/WorldClockList';
import './WorldClocks.css';

// начальные часы для демонстрации
const initialClocks = [
  { id: 1, name: 'Moscow', offset: 3 },
  { id: 2, name: 'London', offset: 0 },
];

// корневое приложение мировых часов
export default function App() {
  const [clocks, setClocks] = useState(initialClocks);

  // добавляем новые часы с уникальным id
  function handleAdd({ name, offset }) {
    setClocks(prev => [...prev, { id: Date.now(), name, offset }]);
  }

  // удаляем часы по id
  function handleDelete(id) {
    setClocks(prev => prev.filter(c => c.id !== id));
  }

  return (
    <div className="app">
      <WorldClockForm onAdd={handleAdd} />
      <WorldClockList clocks={clocks} onDelete={handleDelete} />
    </div>
  );
}
