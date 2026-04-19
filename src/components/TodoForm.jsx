import { useState } from 'react';

export default function TodoForm({ addTodo }) {
  const [todo, setTodo] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    category: 'Work',
    due_date: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(todo);
    setTodo({ title: '', description: '', priority: 'Medium', category: 'Work', due_date: '' });
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Mission title..."
        value={todo.title}
        onChange={(e) => setTodo({ ...todo, title: e.target.value })}
        required
      />

      <textarea
        placeholder="Mission briefing (optional)..."
        value={todo.description}
        onChange={(e) => setTodo({ ...todo, description: e.target.value })}
      />

      <select
        value={todo.priority}
        onChange={(e) => setTodo({ ...todo, priority: e.target.value })}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button type="submit">
        <span>▶ DEPLOY TASK</span>
      </button>
    </form>
  );
}``