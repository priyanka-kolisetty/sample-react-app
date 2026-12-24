import Icon from './Icon';

function Sidebar({ tasks, filter, onFilterChange }) {
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Icon name="check" size={20}/></div>
        <span>Taskly</span>
      </div>

      <nav className="nav-list" aria-label="Task views">
        <button className={filter === 'All' ? 'nav-item active' : 'nav-item'} onClick={() => onFilterChange('All')}>
          <Icon name="grid"/><span>My Tasks</span><b>{tasks.length}</b>
        </button>
        <button className={filter === 'Today' ? 'nav-item active' : 'nav-item'} onClick={() => onFilterChange('Today')}>
          <Icon name="calendar"/><span>Today</span><b>{tasks.filter((task) => task.due === 'Today').length}</b>
        </button>
        <button className={filter === 'Upcoming' ? 'nav-item active' : 'nav-item'} onClick={() => onFilterChange('Upcoming')}>
          <Icon name="star"/><span>Upcoming</span>
        </button>
        <button className={filter === 'Completed' ? 'nav-item active' : 'nav-item'} onClick={() => onFilterChange('Completed')}>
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
  );
}

export default Sidebar;
