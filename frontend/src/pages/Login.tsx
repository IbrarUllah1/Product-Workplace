import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { authService } from '../services/authService';
import { Shield, Users, Building2, UserCheck, Briefcase, FileSearch, ClipboardCheck, GraduationCap, AlertCircle, Settings } from 'lucide-react';

type UserRole = 'partner' | 'manager' | 'job-incharge' | 'team-member' | 'client' | 'internal-auditor' | 'external-reviewer' | 'trainee' | 'it-admin';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('team-member');
  const [firmId, setFirmId] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [clientCode, setClientCode] = useState('');
  const [secureToken, setSecureToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const roles = [
    {
      id: 'partner' as UserRole,
      name: '🏢 AUDIT FIRM PARTNER',
      icon: Building2,
      description: 'Firm leadership, oversight',
      color: 'purple'
    },
    {
      id: 'manager' as UserRole,
      name: '👔 AUDIT MANAGER',
      icon: Shield,
      description: 'Project management, team lead',
      color: 'blue'
    },
    {
      id: 'job-incharge' as UserRole,
      name: '👩‍💼 JOB INCHARGE',
      icon: Briefcase,
      description: 'Team supervision, review',
      color: 'indigo'
    },
    {
      id: 'team-member' as UserRole,
      name: '👨‍💼 AUDIT TEAM MEMBER',
      icon: UserCheck,
      description: 'Fieldwork, task execution',
      color: 'cyan'
    },
    {
      id: 'client' as UserRole,
      name: '🏛️ CLIENT REPRESENTATIVE',
      icon: Users,
      description: 'Document upload, progress view',
      color: 'green'
    },
    {
      id: 'internal-auditor' as UserRole,
      name: '🔍 INTERNAL AUDITOR',
      icon: FileSearch,
      description: 'Internal audit functions',
      color: 'orange'
    },
    {
      id: 'external-reviewer' as UserRole,
      name: '👥 EXTERNAL REVIEWER',
      icon: ClipboardCheck,
      description: 'Quality review, peer audit',
      color: 'teal'
    },
    {
      id: 'trainee' as UserRole,
      name: '🎓 TRAINEE / INTERN',
      icon: GraduationCap,
      description: 'Learning & training support',
      color: 'purple'
    },
    {
      id: 'it-admin' as UserRole,
      name: '⚙️ IT ADMINISTRATOR',
      icon: Settings,
      description: 'System admin, user management',
      color: 'gray'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // For RBAC: Use employee ID to detect role automatically
      let loginEmployeeId = employeeId;
      let userName = email.split('@')[0];
      
      // Handle different role types
      if (selectedRole === 'partner') {
        loginEmployeeId = `PRT-${firmId}-001`; // Partner ID format
        userName = email.split('@')[0];
      } else if (selectedRole === 'manager') {
        loginEmployeeId = employeeId.startsWith('MGR-') ? employeeId : `MGR-${employeeId}`;
      } else if (selectedRole === 'job-incharge') {
        loginEmployeeId = employeeId.startsWith('JIC-') ? employeeId : `JIC-${employeeId}`;
      } else if (selectedRole === 'client') {
        loginEmployeeId = `CLI-${clientCode}`;
      } else if (selectedRole === 'internal-auditor') {
        loginEmployeeId = employeeId.startsWith('INT-') ? employeeId : `INT-${employeeId}`;
      } else if (selectedRole === 'external-reviewer') {
        loginEmployeeId = employeeId.startsWith('EXT-') ? employeeId : `EXT-${employeeId}`;
      } else if (selectedRole === 'trainee') {
        loginEmployeeId = employeeId.startsWith('TRN-') ? employeeId : `TRN-${employeeId}`;
      } else if (selectedRole === 'it-admin') {
        loginEmployeeId = employeeId.startsWith('ADM-') ? employeeId : `ADM-${employeeId}`;
      } else {
        // team-member
        loginEmployeeId = employeeId.startsWith('EMP-') ? employeeId : `EMP-${employeeId}`;
      }

      // Use authService to login with role detection
      const profile = authService.login(loginEmployeeId, userName, email);
      
      // Also call the original login for compatibility with employeeId for role detection
      await login(email, password, loginEmployeeId);
      
      // Navigate to role-specific dashboard
      const dashboardRoute = authService.getDashboardRedirect();
      navigate(dashboardRoute);
      
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (color: string) => {
    const colors = {
      blue: 'border-blue-500 bg-blue-50 text-blue-700',
      green: 'border-green-500 bg-green-50 text-green-700',
      purple: 'border-purple-500 bg-purple-50 text-purple-700',
      indigo: 'border-indigo-500 bg-indigo-50 text-indigo-700',
      cyan: 'border-cyan-500 bg-cyan-50 text-cyan-700',
      orange: 'border-orange-500 bg-orange-50 text-orange-700',
      teal: 'border-teal-500 bg-teal-50 text-teal-700',
      gray: 'border-gray-500 bg-gray-50 text-gray-700'
    };
    return colors[color as keyof typeof colors] || colors.gray;
  };

  const getLoginFields = () => {
    switch (selectedRole) {
      case 'partner':
        return (
          <>
            <div>
              <label htmlFor="firmId" className="block text-sm font-medium text-gray-700 mb-2">
                Firm ID
              </label>
              <input
                id="firmId"
                type="text"
                required
                value={firmId}
                onChange={(e) => setFirmId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="FIRM-12345"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Partner Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="partner@firm.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
          </>
        );
      
      case 'manager':
      case 'job-incharge':
        return (
          <>
            <div>
              <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID
              </label>
              <input
                id="employeeId"
                type="text"
                required
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="EMP-98765"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Work Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="manager@firm.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
          </>
        );

      case 'client':
        return (
          <>
            <div>
              <label htmlFor="clientCode" className="block text-sm font-medium text-gray-700 mb-2">
                Client Code
              </label>
              <input
                id="clientCode"
                type="text"
                required
                value={clientCode}
                onChange={(e) => setClientCode(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="CLIENT-ABC123"
              />
            </div>
            <div>
              <label htmlFor="secureToken" className="block text-sm font-medium text-gray-700 mb-2">
                Secure Access Token
              </label>
              <input
                id="secureToken"
                type="password"
                required
                value={secureToken}
                onChange={(e) => setSecureToken(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="••••••••••••••••"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Contact Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="contact@client.com"
              />
            </div>
          </>
        );

      case 'team-member':
      case 'internal-auditor':
      case 'external-reviewer':
      case 'trainee':
      case 'it-admin':
      default:
        return (
          <>
            <div>
              <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID
              </label>
              <input
                id="employeeId"
                type="text"
                required
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="EMP-54321"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="team@firm.com"
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 m-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4">
            <Shield className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🔐 SIGN IN TO AUDIT WORKSPACE</h1>
          <p className="text-gray-600">Select your role and enter credentials</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-start gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>{error}</div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Role Selection */}
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4 text-center">
              Select Your Role
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {roles.map((role) => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-4 border-2 rounded-xl text-left transition-all transform hover:scale-105 ${
                      isSelected
                        ? getRoleColor(role.color) + ' border-current shadow-lg'
                        : 'border-gray-200 hover:border-gray-300 bg-white hover:shadow-md'
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <Icon size={20} className={isSelected ? 'text-current' : 'text-gray-400'} />
                        <div className="font-semibold text-sm leading-tight">{role.name}</div>
                      </div>
                      <div className="text-xs text-gray-600 pl-7">{role.description}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Role-Specific Login Fields */}
          <div className="bg-gray-50 rounded-xl p-6 border-2 border-dashed border-gray-300">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={20} className="text-gray-600" />
              <h3 className="font-semibold text-gray-900">
                {selectedRole === 'partner' && 'Partner Credentials'}
                {(selectedRole === 'manager' || selectedRole === 'job-incharge') && 'Manager Credentials'}
                {selectedRole === 'client' && 'Client Access'}
                {selectedRole === 'it-admin' && 'IT Administrator Login'}
                {(selectedRole === 'team-member' || selectedRole === 'internal-auditor' || selectedRole === 'external-reviewer' || selectedRole === 'trainee') && 'Team Member Login'}
              </h3>
            </div>
            <div className="space-y-4">
              {getLoginFields()}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold text-lg shadow-lg"
          >
            {loading ? 'Signing in...' : '🔓 Sign In to Workspace'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            First time user?{' '}
            <button 
              onClick={() => {
                alert(`${selectedRole.toUpperCase()} Onboarding:\n\n` + 
                  (selectedRole === 'partner' ? '1. Contact firm administrator\n2. Receive Firm ID and credentials\n3. Complete partner verification\n4. Access firm-wide dashboard' :
                   selectedRole === 'manager' || selectedRole === 'job-incharge' ? '1. Receive Employee ID from HR\n2. Set up manager account\n3. Complete team training\n4. Access project management tools' :
                   selectedRole === 'client' ? '1. Receive Client Code via secure email\n2. Get Secure Access Token from your audit manager\n3. Verify contact information\n4. Upload requested documents' :
                   '1. Get Employee ID from supervisor\n2. Complete system training\n3. Review audit procedures\n4. Start assigned tasks'));
              }}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Setup your account →
            </button>
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Different onboarding process for each role
          </p>
          <p className="text-sm text-gray-600 mt-4">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
