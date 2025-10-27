import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function LogoutButton(){
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
    }
    return <button onClick={handleLogout}>Logout</button>
}

function AdminDashBoard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
        }
    }, [user, navigate]);

    if (!user || user.role !== 'admin') {
        return <p>Redirecting...</p>;
    }
    return (
        <div className="admin-dashboard">
            <h2>Admin Dashboard</h2>
            <p>Welcome, {user.name}! Here you can manage the platform.</p>
            {/* Admin functionalities can be added here */}
            <LogoutButton />
        </div>
    )
}
export default AdminDashBoard;