import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Home, LogOut } from 'lucide-react';
import { authService } from '../services/authService';

const Unauthorized: React.FC = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleGoHome = () => {
    if (user) {
      const dashboardRoute = authService.getDashboardRedirect();
      navigate(dashboardRoute);
    } else {
      navigate('/login');
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 m-4 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
          <ShieldAlert className="text-red-600" size={48} />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Access Denied</h1>
        <p className="text-gray-600 mb-6">
          You don't have permission to access this page.
        </p>

        {user && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
            <p className="text-sm text-gray-700 mb-1">
              <span className="font-semibold">Logged in as:</span> {user.name}
            </p>
            <p className="text-sm text-gray-700 mb-1">
              <span className="font-semibold">Role:</span> {user.role.replace('-', ' ').toUpperCase()}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Employee ID:</span> {user.employeeId}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={handleGoHome}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            <Home size={20} />
            Go to My Dashboard
          </button>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-6">
          If you believe this is an error, please contact your system administrator.
        </p>
      </div>
    </div>
  );
};

export default Unauthorized;
