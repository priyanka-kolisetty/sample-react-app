import Icon from './Icon';

function Header({ search, onSearchChange }) {
  return (
    <header className="topbar">
      <label className="search-box">
        <Icon name="search" size={17}/>
        <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search tasks..." />
      </label>
      <button className="notification" aria-label="Notifications"><Icon name="bell" size={19}/><i/></button>
    </header>
  );
}

export default Header;
