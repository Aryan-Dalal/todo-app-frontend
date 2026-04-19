export default function TodoCard({ todo, deleteTodo, toggleComplete }) {
  const priorityClass = `${todo.priority.toLowerCase()}-card`;
  const badgeClass = todo.priority.toLowerCase();

  return (
    <div className={`card ${priorityClass} ${todo.completed ? 'done' : ''}`}>
      <span className="card-tag">TASK-{String(todo.id).padStart(3, '0')}</span>
      <h3>{todo.title}</h3>
      <p>{todo.description}</p>
      <span className={badgeClass}>{todo.priority}</span>

      <div className="buttons">
        <button onClick={() => toggleComplete(todo)}>
          {todo.completed ? '↩ UNDO' : '✓ DONE'}
        </button>
        <button onClick={() => deleteTodo(todo.id)}>⌫ DELETE</button>
      </div>
    </div>
  );
}