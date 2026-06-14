import { useState, useEffect } from 'react';
import TaskItem from './components/TaskItem';

const DEFAULT_TASKS = [
  {
    id: '1',
    text: '🚀 Explore TaskFlow premium features',
    completed: true,
    priority: 'high',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
  },
  {
    id: '2',
    text: '🎨 Polish CSS styling & custom animations',
    completed: false,
    priority: 'medium',
    createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
  },
  {
    id: '3',
    text: '💡 Add my first custom tasks to the list',
    completed: false,
    priority: 'low',
    createdAt: new Date().toISOString(),
  },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskflow_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing stored tasks', e);
      }
    }
    return DEFAULT_TASKS;
  });

  const [inputText, setInputText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter] = useState('all');

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      text: inputText.trim(),
      completed: false,
      priority: priority,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setInputText('');
    setPriority('medium'); // Reset priority to default
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const activeTasksCount = totalTasks - completedTasks;

  return (
    <div className="app-card">
      {/* Header */}
      <header className="app-header">
        <div className="logo-container">
          <div className="logo-icon">✓</div>
          <h1 className="app-title">TaskFlow</h1>
        </div>
        <p className="app-subtitle">Elevate your daily productivity</p>
      </header>

      {/* Progress Section */}
      <section className="stats-section">
        <div className="stats-header">
          <span className="stats-title">Progress Tracker</span>
          <span className="stats-counter">
            {completedTasks}/{totalTasks} Completed ({completionPercentage}%)
          </span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </section>

      {/* Input Form */}
      <form onSubmit={handleAddTask} className="todo-form">
        <div className="form-row">
          <div className="input-container">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="What needs to be done?"
              className="todo-input"
              maxLength={120}
            />
          </div>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="select-priority"
            title="Task Priority"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button type="submit" className="add-btn">
            Add
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </form>

      {/* Filtering Tab Controls */}
      <div className="filter-tabs">
        <button
          onClick={() => setFilter('all')}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          All ({totalTasks})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        >
          Active ({activeTasksCount})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          Completed ({completedTasks})
        </button>
      </div>

      {/* Tasks List Container */}
      <main className="task-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">✨</div>
            <h3 className="empty-title">
              {filter === 'completed'
                ? 'No completed tasks yet'
                : filter === 'active'
                ? 'No active tasks'
                : 'Your list is completely clear!'}
            </h3>
            <p className="empty-desc">
              {filter === 'all' && 'Add some tasks above to kickstart your day.'}
            </p>
          </div>
        )}
      </main>

      {/* Footer Controls */}
      {completedTasks > 0 && (
        <footer className="app-footer">
          <span className="items-left-count">
            {activeTasksCount} {activeTasksCount === 1 ? 'task' : 'tasks'} remaining
          </span>
          <button
            onClick={handleClearCompleted}
            className="clear-completed-btn"
          >
            Clear Completed
          </button>
        </footer>
      )}
    </div>
  );
}

export default App;
