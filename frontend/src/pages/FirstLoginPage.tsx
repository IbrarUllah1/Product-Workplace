import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Key, Clock, AlertTriangle, Mail, User } from 'lucide-react';

const FirstLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState('');
  const [tempPassword, setTempPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [passwordExpiry, setPasswordExpiry] = useState<Date | null>(null);
  const [timeRemaining, setTimeRemaining] = useState('');

  // Mock password expiry - would come from API
  useEffect(() => {
    const expiryDate = new Date(Date.now() + 12 * 60 * 60 * 1000); // 12 hours from now
    setPasswordExpiry(expiryDate);
  }, []);

  useEffect(() => {
    if (!passwordExpiry) return;

    const updateTimer = () => {
      const now = new Date();
      const diff = passwordExpiry.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeRemaining('Expired');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeRemaining(`${hours}h ${minutes}m`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [passwordExpiry]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!employeeId.trim() || !tempPassword.trim()) {
      setError('Please enter both Employee ID and Temporary Password');
      return;
    }

    setIsLoading(true);
    
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check if password expired
      if (passwordExpiry && new Date() > passwordExpiry) {
        setError('⏱️ Temporary password has expired. Contact IT Admin to regenerate.');
        setIsLoading(false);
        return;
      }

      console.log('First Login:', { employeeId, tempPassword });
      
      // Successful login - redirect to profile completion
      alert('✅ Login successful!\n\nPlease complete your profile to continue.');
      navigate('/profile-completion');
    } catch (error) {
      console.error('Login error:', error);
      setError('❌ Invalid credentials. Please check your Employee ID and Temporary Password.');
    } finally {
      setIsLoading(false);
    }
  };

  const requestPasswordReset = () => {
    alert('🔄 Password reset request sent!\n\nIT Admin will send you a new temporary password within 1 hour.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Welcome Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to the Team!</h1>
            <p className="text-gray-600">First Time Login - Step 4 of 8</p>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Check Your Email
            </h3>
            <p className="text-sm text-blue-800">
              You should have received an email with your Employee ID and Temporary Password. 
              Use these credentials to log in for the first time.
            </p>
          </div>

          {/* Password Expiry Warning */}
          {passwordExpiry && timeRemaining && (
            <div className={`border rounded-lg p-4 mb-6 ${
              timeRemaining === 'Expired' 
                ? 'bg-red-50 border-red-200' 
                : 'bg-yellow-50 border-yellow-200'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                {timeRemaining === 'Expired' ? (
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                ) : (
                  <Clock className="w-5 h-5 text-yellow-600" />
                )}
                <h3 className={`font-bold ${
                  timeRemaining === 'Expired' ? 'text-red-900' : 'text-yellow-900'
                }`}>
                  {timeRemaining === 'Expired' ? 'Password Expired' : 'Password Expires Soon'}
                </h3>
              </div>
              <p className={`text-sm ${
                timeRemaining === 'Expired' ? 'text-red-800' : 'text-yellow-800'
              }`}>
                {timeRemaining === 'Expired' 
                  ? 'Your temporary password has expired. Request a new one from IT Admin.'
                  : `Time remaining: ${timeRemaining}`
                }
              </p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Employee ID
                </div>
              </label>
              <input
                type="text"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                placeholder="e.g., TM-00234"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  Temporary Password
                </div>
              </label>
              <input
                type="password"
                value={tempPassword}
                onChange={(e) => setTempPassword(e.target.value)}
                placeholder="From your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || timeRemaining === 'Expired'}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Logging in...' : 'Login & Continue'}
            </button>
          </form>

          {/* Help Links */}
          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <button
              onClick={requestPasswordReset}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Didn't receive credentials? Request password reset
            </button>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="font-bold text-gray-900 mb-3">What Happens Next?</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">1</span>
              </div>
              <p>After login, you'll complete your detailed profile</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">2</span>
              </div>
              <p>IT Admin will verify your documents and information</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">3</span>
              </div>
              <p>Your manager will give final approval</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-600 font-bold text-xs">4</span>
              </div>
              <p>You'll set your permanent password and gain full access</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstLoginPage;
