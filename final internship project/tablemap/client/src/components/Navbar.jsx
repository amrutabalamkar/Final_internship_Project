import { Link, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, LogOut } from 'lucide-react';

function Navbar({ showLogout = false }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <UtensilsCrossed className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-text-primary">TableMap</span>
          </Link>

          {showLogout && (
            <button
              onClick={handleLogout}
              id="logout-button"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-muted rounded-lg
                         hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
