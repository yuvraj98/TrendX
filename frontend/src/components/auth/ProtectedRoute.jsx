import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';

const ProtectedRoute = ({ allowedRoles = [] }) => {
    const { user, isAuthenticated } = useAuthStore();

    if (!isAuthenticated) {
        return <Navigate to="/auth/login" replace />;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
        // User authorized but not for this specific role
        return <Navigate to="/" replace />; // Or a dedicated 403 page
    }

    return <Outlet />;
};

export default ProtectedRoute;
