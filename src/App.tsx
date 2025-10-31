import React, { useEffect, useState } from 'react';
import type { Todo } from './types';
import { loadTodos, saveTodos } from './utils/storage';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: cryptoRandomId(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) =>
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));

  const deleteTodo = (id: string) => setTodos(prev => prev.filter(t => t.id !== id));

  const editTodo = (id: string, text: string) =>
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, text } : t)));

  return (
    <div className="app">
      <header>
        <h1>My To-Do List</h1>
      </header>
      <main>
        <TodoInput onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
      </main>
      <footer>
        <small>Saved locally in your browser</small>
      </footer>
    </div>
  );
};

function cryptoRandomId() {
  // short, safe id for demo
  return crypto.getRandomValues(new Uint32Array(1))[0].toString(36) + Date.now().toString(36);
}

export default App;
