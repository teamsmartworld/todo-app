const LABELS = {
  DASHBOARD: 'Dashboard',
  USERS: 'Users', 
  TASKS: 'Tasks',
  SETTINGS: 'Settings',
  USERNAME: 'Username',
  LOGOUT: 'Logout'
};

function Sidebar({ onClose }) {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="mb-0">☰</h5>
        <button 
          className="btn btn-sm btn-outline-secondary d-md-none"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <nav className="nav flex-column">
        <a className="nav-link" href="#">{LABELS.DASHBOARD}</a>
        <a className="nav-link" href="#">{LABELS.USERS}</a>
        <a className="nav-link active" href="#">{LABELS.TASKS}</a>
        <a className="nav-link" href="#">{LABELS.SETTINGS}</a>
      </nav>
      <div className="mt-auto">
        <p>{LABELS.USERNAME}</p>
        <a href="#" className="btn btn-sm btn-outline-secondary">{LABELS.LOGOUT}</a>
      </div>
    </>
  );
}

export default Sidebar;
