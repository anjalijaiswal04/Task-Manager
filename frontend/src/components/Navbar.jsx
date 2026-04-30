import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="text-2xl font-bold">
          📋 Task Manager
        </Link>
        
        <div className="flex gap-6 items-center">
          <Link to="/dashboard" className="hover:text-blue-200">Dashboard</Link>
          <Link to="/projects" className="hover:text-blue-200">Projects</Link>
          <Link to="/my-tasks" className="hover:text-blue-200">My Tasks</Link>
          
          <div className="flex items-center gap-4">
            <span className="text-sm">{user?.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
