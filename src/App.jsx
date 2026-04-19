import { useEffect, useState } from 'react';
import api from './api';
import TodoForm from './components/TodoForm';
import TodoCard from './components/TodoCard';
import './index.css';

function App() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      console.log('Fetching todos...');

      const res = await api.get('/');

      console.log('Fetched Todos:', res.data);
      setTodos(res.data);
    } catch (err) {
      console.log('FETCH ERROR:', err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (todo) => {
    try {
      console.log('Sending Todo:', todo);

      const res = await api.post('/', todo);

      console.log('POST RESPONSE:', res.data);

      fetchTodos();
    } catch (err) {
      console.log('POST ERROR:', err);

      if (err.response) {
        console.log('Server Response:', err.response.data);
      }
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/${id}`);
      fetchTodos();
    } catch (err) {
      console.log(err);
    }
  };

  const toggleComplete = async (todo) => {
    try {
      await api.put(`/${todo.id}`, {
        ...todo,
        completed: !todo.completed
      });

      fetchTodos();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>TaskFlow Todo App</h1>

      <TodoForm addTodo={addTodo} />

      <div className="todo-list">
        {todos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;