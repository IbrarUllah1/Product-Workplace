import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, AlertCircle, Clock } from 'lucide-react';

export default function FirstLoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [employeeId, setEmployeeId] = useState('');
  const [temporaryPassword, setTemporaryPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [passwordExpiry, setPasswordExpiry] = useState<Date | null>(null);

  useEffect(() => {
    // Pre-fill employee ID if provided in URL
    const empId = searchParams.get('employeeId');
    if (empId) {
      setEmployeeId(empId);
      fetchPasswordExpiry(empId);
    }
  }, [searchParams]);

  const fetchPasswordExpiry = async (empId: string) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/account-access/password-expiry/${empId}`);
      if (response.ok) {
        const data = await response.json();
        setPasswordExpiry(new Date(data.expiryDate));
      }
    } catch (error) {
      console.error('Error fetching password expiry:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/account-access/first-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          employeeId,
          temporaryPassword
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      const data = await response.json();

      // Store auth token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect to profile completion
      navigate('/account-access/complete-profile');

    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('expired')) {
          setError('Your temporary password has expired. Please contact IT Admin to request a new one.');
        } else if (error.message.includes('invalid')) {
          setError('Invalid employee ID or password. Please check your credentials.');
        } else {
          setError(error.message);
        }
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestNewPassword = async () => {
    if (!employeeId) {
      alert('Please enter your employee ID first');
      return;
    }

    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/account-access/request-new-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ employeeId })
      });

      if (!response.ok) throw new Error('Failed to request new password');

      alert('New temporary password requested. IT Admin will send it shortly via email and SMS.');
    } catch (error) {
      alert('Error requesting new password. Please contact IT Admin directly.');
    }
  };

  const isPasswordExpired = passwordExpiry && passwordExpiry < new Date();
  const hoursRemaining = passwordExpiry 
    ? Math.max(0, Math.floor((passwordExpiry.getTime() - Date.now()) / (1000 * 60 * 60)))
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Welcome Card */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Aboard! 👋
            </h1>
            <p className="text-gray-600">
              First-time login to complete your account setup
            </p>
          </div>

          {/* Password Expiry Warning */}
          {passwordExpiry && !isPasswordExpired && hoursRemaining !== null && hoursRemaining < 24 && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
              <Clock className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-yellow-900">Password Expires Soon</p>
                <p className="text-sm text-yellow-700 mt-1">
                  Your temporary password expires in {hoursRemaining} hours. Please login now to complete your profile.
                </p>
              </div>
            </div>
          )}

          {/* Password Expired Error */}
          {isPasswordExpired && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-red-900">Password Expired</p>
                <p className="text-sm text-red-700 mt-1">
                  Your temporary password has expired. Request a new one below.
                </p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Employee ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="e.g., EMP123456"
                  required
                  disabled={!!isPasswordExpired}
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Provided in your welcome email
              </p>
            </div>

            {/* Temporary Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Temporary Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={temporaryPassword}
                  onChange={(e) => setTemporaryPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter temporary password"
                  required
                  disabled={!!isPasswordExpired}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  disabled={!!isPasswordExpired}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Received via email and SMS
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !!isPasswordExpired}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Logging in...' : 'Continue to Profile Setup'}
            </button>
          </form>

          {/* Request New Password */}
          {isPasswordExpired && (
            <div className="mt-6">
              <button
                onClick={handleRequestNewPassword}
                className="w-full border-2 border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
              >
                Request New Temporary Password
              </button>
            </div>
          )}
        </div>

        {/* Instructions Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-900 mb-3">📋 Next Steps</h3>
          <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside">
            <li>Login with your temporary credentials</li>
            <li>Complete your personal profile</li>
            <li>Upload required documents</li>
            <li>Wait for IT verification</li>
            <li>Get manager's final approval</li>
            <li>Set your permanent password</li>
            <li>Start working! 🎉</li>
          </ol>
        </div>

        {/* Help Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Need help?{' '}
            <a href="mailto:it-support@company.com" className="text-indigo-600 hover:underline">
              Contact IT Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
