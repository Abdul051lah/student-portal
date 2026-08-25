import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function PublicOnlyRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="route-loader">Loading…</div>;
  }

  return user ? <Navigate to="/" replace /> : <Outlet />;
}

export default PublicOnlyRoute;