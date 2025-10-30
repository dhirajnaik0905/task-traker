import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import InsightsPanel from './components/InsightsPanel';
import { fetchTasks, createTask, patchTask, fetchInsights } from './api';
import "./App.css";

function App() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [insights, setInsights] = useState<any>(null);
  const [filters, setFilters] = useState({ status: '', priority: '', sortByDue: false });

  async function loadTasks() {
    try {
      const data = await fetchTasks(filters);
      setTasks(data);
    } catch (err) {
      console.error(err);
      alert('Failed to load tasks');
    }
  }

  async function loadInsights() {
    try {
      const data = await fetchInsights();
      setInsights(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => { loadTasks(); loadInsights(); }, [filters]);

  async function handleCreate(formData: any) {
    try {
      await createTask(formData);
      await loadTasks();
      await loadInsights();
    } catch (err) {
      console.error(err);
      alert('Failed to create task');
    }
  }

  async function handlePatch(id: number, updates: any) {
    try {
      await patchTask(id, updates);
      await loadTasks();
      await loadInsights();
    } catch (err) {
      console.error(err);
      alert('Failed to update task');
    }
  }

  return (
    <div className="app-container">
  <div className="main-content">
    <TaskForm onCreate={handleCreate} />

    <div className="card filters">
      <h3>Filters</h3>
      <label>
        Status:
        <select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
      </label>

      <label>
        Priority:
        <select value={filters.priority} onChange={e => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>

      <label>
        <input
          type="checkbox"
          checked={filters.sortByDue}
          onChange={e => setFilters({ ...filters, sortByDue: e.target.checked })}
        />
        Sort by due date
      </label>
    </div>

    <TaskList tasks={tasks} onPatch={handlePatch} />
  </div>

  <div className="side-panel">
    <InsightsPanel insights={insights} />
  </div>
</div>

  );
}

export default App;
