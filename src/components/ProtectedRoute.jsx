import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const ProtectedRoute = () => {
  const { user } = useContext(AppContext);
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;