import { useEffect, useState } from 'react';
import './App.css';

const initialTasks = [
  { id: 1, title: 'Review weekly analytics', category: 'Work', priority: 'High', due: 'Today', completed: false },
  { id: 2, title: 'Design landing page updates', category: 'Design', priority: 'Medium', due: 'Today', completed: true },
  { id: 3, title: 'Prepare project presentation', category: 'Work', priority: 'High', due: 'Tomorrow', completed: false },
  { id: 4, title: 'Call with the marketing team', category: 'Meeting', priority: 'Low', due: 'Dec 26', completed: false },
  { id: 5, title: 'Update personal portfolio', category: 'Personal', priority: 'Medium', due: 'Dec 28', completed: false },
];

const Icon = ({ name, size = 18 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    folder: <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
    trash: <><path d="M3 6h18M8 6V3h8v3M19 6l-1 15H6L5 6"/><path d="M10 11v5M14 11v5"/></>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
};

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('smart-tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });
  const [filter, setFilter] = useState('Today');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState({ title: '', category: 'Work', priority: 'Medium', due: 'Today' });

  useEffect(() => localStorage.setItem('smart-tasks', JSON.stringify(tasks)), [tasks]);

  const openCreate = () => {
    setEditingTask(null);
    setForm({ title: '', category: 'Work', priority: 'Medium', due: 'Today' });
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setForm({ title: task.title, category: task.category, priority: task.priority, due: task.due });
    setModalOpen(true);
  };

  const saveTask = (event) => {
    event.preventDefault();
    if (!form.title.trim()) return;
    if (editingTask) {
      setTasks((items) => items.map((task) => task.id === editingTask.id ? { ...task, ...form, title: form.title.trim() } : task));
    } else {
      setTasks((items) => [{ id: Date.now(), ...form, title: form.title.trim(), completed: false }, ...items]);
    }
    setModalOpen(false);
  };

  const deleteTask = (id) => setTasks((items) => items.filter((task) => task.id !== id));
  const toggleTask = (id) => setTasks((items) => items.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));

  const visibleTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All'
      || (filter === 'Today' ? task.due === 'Today' : filter === 'Completed' ? task.completed : !task.completed);
    return matchesSearch && matchesFilter;
  });
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="todo-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Icon name="check" size={20}/></div>
          <span>Taskly</span>
        </div>

        <nav className="nav-list" aria-label="Task views">
          <button className={filter === 'All' ? 'nav-item active' : 'nav-item'} onClick={() => setFilter('All')}>
            <Icon name="grid"/><span>My Tasks</span><b>{tasks.length}</b>
          </button>
          <button className={filter === 'Today' ? 'nav-item active' : 'nav-item'} onClick={() => setFilter('Today')}>
            <Icon name="calendar"/><span>Today</span><b>{tasks.filter((task) => task.due === 'Today').length}</b>
          </button>
          <button className={filter === 'Upcoming' ? 'nav-item active' : 'nav-item'} onClick={() => setFilter('Upcoming')}>
            <Icon name="star"/><span>Upcoming</span>
          </button>
          <button className={filter === 'Completed' ? 'nav-item active' : 'nav-item'} onClick={() => setFilter('Completed')}>
            <Icon name="check"/><span>Completed</span><b>{completedCount}</b>
          </button>
        </nav>

        <div className="sidebar-section">
          <div className="section-heading"><span>Projects</span><button aria-label="Add project"><Icon name="plus" size={15}/></button></div>
          {['Personal', 'Work', 'Design'].map((project) => (
            <button className="project-item" key={project}>
              <i className={`project-dot ${project.toLowerCase()}`}/><span>{project}</span>
            </button>
          ))}
        </div>

        <div className="profile">
          <div className="avatar">PS</div>
          <div><strong>Priyanka</strong><span>Personal workspace</span></div>
          <button aria-label="Profile options"><Icon name="dots" size={16}/></button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <label className="search-box">
            <Icon name="search" size={17}/>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." />
          </label>
          <button className="notification" aria-label="Notifications"><Icon name="bell" size={19}/><i/></button>
        </header>

        <div className="content">
          <div className="title-row">
            <div>
              <p className="eyebrow">Wednesday, December 24</p>
              <h1>{filter === 'All' ? 'My Tasks' : filter}</h1>
            </div>
            <button className="add-button" onClick={openCreate}><Icon name="plus" size={18}/> Add task</button>
          </div>

          <section className="progress-card">
            <div className="progress-copy">
              <span>Daily progress</span>
              <strong>{completedCount} of {tasks.length} tasks</strong>
            </div>
            <div className="progress-track"><div style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }}/></div>
            <span className="progress-percent">{tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0}%</span>
          </section>

          <div className="task-heading">
            <h2>{filter} <span>{visibleTasks.length}</span></h2>
            <button>Sort by: <strong>Newest</strong></button>
          </div>

          <div className="task-list">
            {visibleTasks.map((task) => (
              <article className={task.completed ? 'task-row completed' : 'task-row'} key={task.id}>
                <button className="task-check" onClick={() => toggleTask(task.id)} aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}>
                  {task.completed && <Icon name="check" size={13}/>}
                </button>
                <div className="task-info">
                  <h3>{task.title}</h3>
                  <div className="task-meta">
                    <span className={`category ${task.category.toLowerCase()}`}><i/> {task.category}</span>
                    <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                  </div>
                </div>
                <div className="task-date"><Icon name="calendar" size={15}/><span>{task.due}</span></div>
                <div className="task-actions">
                  <button onClick={() => openEdit(task)} aria-label={`Edit ${task.title}`}><Icon name="edit" size={16}/></button>
                  <button className="delete" onClick={() => deleteTask(task.id)} aria-label={`Delete ${task.title}`}><Icon name="trash" size={16}/></button>
                </div>
              </article>
            ))}
            {visibleTasks.length === 0 && (
              <div className="empty-state"><Icon name="check" size={28}/><h3>No tasks found</h3><p>Try another view or add a new task.</p></div>
            )}
          </div>
        </div>
      </main>

      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModalOpen(false)}>
          <form className="task-modal" onSubmit={saveTask}>
            <div className="modal-heading">
              <div><p>Task details</p><h2>{editingTask ? 'Edit task' : 'Create a new task'}</h2></div>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Close">×</button>
            </div>
            <label>Task name<input autoFocus value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="What needs to be done?" /></label>
            <div className="form-grid">
              <label>Project<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option>Work</option><option>Personal</option><option>Design</option><option>Meeting</option></select></label>
              <label>Priority<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></label>
            </div>
            <label>Due date<input value={form.due} onChange={(event) => setForm({ ...form, due: event.target.value })} placeholder="Today" /></label>
            <div className="modal-actions"><button type="button" className="cancel" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="save">{editingTask ? 'Save changes' : 'Create task'}</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;