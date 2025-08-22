import { useSelector } from '../../services/store';
import { Navigate } from 'react-router-dom';

type ProtectedRouteProps = {
  children: React.ReactElement;
};

export const PublicProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuth = useSelector((state) => state.user.isAuth);

  if (isAuth) {
    return <Navigate to={'/'} replace />;
  } else {
    return children;
  }
};
