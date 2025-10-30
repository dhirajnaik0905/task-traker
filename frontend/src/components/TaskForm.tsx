import React, { useState } from 'react';

type Props = { onCreate: (data: any) => void };

export default function TaskForm({ onCreate }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !priority || !dueDate) {
      return alert('title, priority and due date are required');
    }
    onCreate({ title, description, priority, due_date: new Date(dueDate).toISOString(), status: 'Open' });
    setTitle(''); setDescription(''); setPriority('Medium'); setDueDate('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
      <h3>Create Task</h3>
      <div>
        <label>Title<br/>
          <input value={title} onChange={e => setTitle(e.target.value)} />
        </label>
      </div>
      <div>
        <label>Description<br/>
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
        </label>
      </div>
      <div>
        <label>Priority
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
      </div>
      <div>
        <label>Due Date<br/>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        </label>
      </div>
      <div style={{ marginTop: 8 }}>
        <button type="submit">Create</button>
      </div>
    </form>
  );
}
