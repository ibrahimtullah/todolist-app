import React, { useState } from 'react';
import type { Todo } from '../types';

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [val, setVal] = useState(todo.text);

  const save = () => {
    const trimmed = val.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
      {!isEditing ? (
        <>
          <span className="text" onDoubleClick={() => setIsEditing(true)}>{todo.text}</span>
          <div className="actions">
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => onDelete(todo.id)}>Delete</button>
          </div>
        </>
      ) : (
        <>
          <input value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && save()} />
          <div className="actions">
            <button onClick={save}>Save</button>
            <button onClick={() => { setIsEditing(false); setVal(todo.text); }}>Cancel</button>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;
