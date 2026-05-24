import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Spinner from '@/components/spinner';
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="w-screen min-h-screen flex flex-col gap-5 items-center justify-center">
                <Spinner />
                <p className="text-foreground">
                    Request can be delayed for 1 minute, Backend is on Free Tier of Render
                </p>
            </div>
        );
    }

    return user ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
