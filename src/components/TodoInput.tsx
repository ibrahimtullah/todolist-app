import React, { useState } from 'react';

type Props = { onAdd: (text: string) => void };

const TodoInput: React.FC<Props> = ({ onAdd }) => {
  const [value, setValue] = useState('');

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
  };

  return (
    <form onSubmit={submit} className="todo-input">
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="Add a new task..."
        aria-label="New todo"
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TodoInput;
