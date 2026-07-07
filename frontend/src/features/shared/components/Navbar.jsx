import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../auth/hooks/useAuth';
import './Navbar.css';

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await handleLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          <span className="brand-icon">🎵</span>
          <span className="brand-name">Moodify</span>
        </Link>
      </div>

      <div className="navbar-actions">
        {user ? (
          <button className="btn-logout" onClick={onLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/" className="btn-nav btn-home">
              🏠 Home
            </Link>
            <Link to="/login" className="btn-nav btn-login">
              Login
            </Link>
            <Link to="/register" className="btn-nav btn-register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
