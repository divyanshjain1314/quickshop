import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const PublicRoute = () => {
  const { user } = useContext(AppContext);
  return !user ? <Outlet /> : <Navigate to="/" replace />;
};

export default PublicRoute;