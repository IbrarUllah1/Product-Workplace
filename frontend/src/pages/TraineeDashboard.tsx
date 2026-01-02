import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import {
  BookOpen, CheckCircle, Clock, User, Award, MessageCircle,
  FileText, Eye, TrendingUp, Calendar, Star, AlertCircle
} from 'lucide-react';
import { authService } from '../services/authService';
import { useNavigate } from 'react-router-dom';

interface TrainingModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  progress: number;
  status: 'not-started' | 'in-progress' | 'completed';
  dueDate: Date;
}

interface MentorFeedback {
  id: string;
  date: Date;
  mentor: string;
  topic: string;
  feedback: string;
  rating: number;
}

const TraineeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  if (!user) {
    return (
      <Layout title="Trainee Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  const trainingModules: TrainingModule[] = [
    {
      id: 'mod-1',
      title: 'Introduction to Audit Fundamentals',
      description: 'Learn the basics of financial auditing and professional standards',
      duration: '4 hours',
      progress: 100,
      status: 'completed',
      dueDate: new Date('2025-12-15'),
    },
    {
      id: 'mod-2',
      title: 'Working Paper Documentation',
      description: 'Master the art of preparing audit working papers',
      duration: '3 hours',
      progress: 75,
      status: 'in-progress',
      dueDate: new Date('2025-12-28'),
    },
    {
      id: 'mod-3',
      title: 'Risk Assessment Techniques',
      description: 'Understand how to identify and assess audit risks',
      duration: '5 hours',
      progress: 0,
      status: 'not-started',
      dueDate: new Date('2026-01-05'),
    },
    {
      id: 'mod-4',
      title: 'Substantive Testing Procedures',
      description: 'Learn various testing methods and their applications',
      duration: '6 hours',
      progress: 0,
      status: 'not-started',
      dueDate: new Date('2026-01-15'),
    },
  ];

  const mentorFeedback: MentorFeedback[] = [
    {
      id: 'fb-1',
      date: new Date('2025-12-23'),
      mentor: user.role === 'trainee' ? 'Your Mentor' : 'Sarah Chen (Senior Auditor)',
      topic: 'Cash Reconciliation Review',
      feedback: 'Good attention to detail. Keep improving documentation quality.',
      rating: 4,
    },
    {
      id: 'fb-2',
      date: new Date('2025-12-20'),
      mentor: user.role === 'trainee' ? 'Your Mentor' : 'Michael Brown (Manager)',
      topic: 'Working Paper Preparation',
      feedback: 'Excellent progress! Your working papers are well-organized.',
      rating: 5,
    },
  ];

  const upcomingTasks = [
    {
      id: 'task-1',
      title: 'Shadow Senior Auditor - Client Meeting',
      description: 'Observe client interaction and note-taking',
      date: new Date('2025-12-26'),
      mentor: 'Sarah Chen',
      type: 'observation',
    },
    {
      id: 'task-2',
      title: 'Complete Training Module 2',
      description: 'Working Paper Documentation course',
      date: new Date('2025-12-28'),
      mentor: 'Self-paced',
      type: 'training',
    },
    {
      id: 'task-3',
      title: 'Assist with Bank Confirmation',
      description: 'Help prepare bank confirmation requests (supervised)',
      date: new Date('2025-12-30'),
      mentor: 'Alex Johnson',
      type: 'task',
    },
  ];

  const getProgressColor = (progress: number) => {
    if (progress === 100) return 'bg-green-500';
    if (progress >= 50) return 'bg-blue-500';
    if (progress > 0) return 'bg-yellow-500';
    return 'bg-gray-300';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">Completed</span>;
      case 'in-progress':
        return <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">In Progress</span>;
      default:
        return <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">Not Started</span>;
    }
  };

  return (
    <Layout title="Trainee Dashboard">
      {/* Welcome Header */}
      <div className="mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome, {user.name}! 🎓
            </h1>
            <p className="text-purple-100">
              {user.employeeId} • Trainee Auditor • Learning Path: Financial Audit
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold">75%</div>
              <div className="text-sm text-purple-200">Overall Progress</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">1</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <BookOpen className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">1</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-yellow-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <Clock className="text-yellow-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">2</div>
              <div className="text-sm text-gray-600">Upcoming</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-purple-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <Award className="text-purple-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">4.5</div>
              <div className="text-sm text-gray-600">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Training Modules */}
        <div className="lg:col-span-2 space-y-6">
          {/* Training Modules */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <BookOpen className="text-purple-600" size={24} />
                Training Modules
              </h2>
            </div>

            <div className="space-y-4">
              {trainingModules.map((module) => (
                <div
                  key={module.id}
                  className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{module.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{module.description}</p>
                    </div>
                    {getStatusBadge(module.status)}
                  </div>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{module.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getProgressColor(module.progress)}`}
                          style={{ width: `${module.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-gray-600">
                      <Clock size={14} className="inline mr-1" />
                      {module.duration}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-500">
                      Due: {module.dueDate.toLocaleDateString()}
                    </span>
                    <button className="text-sm text-purple-600 hover:text-purple-700 font-semibold">
                      {module.status === 'completed' ? 'Review' : module.status === 'in-progress' ? 'Continue' : 'Start'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar className="text-blue-600" size={24} />
              Upcoming Activities
            </h2>

            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{task.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <User size={12} />
                          {task.mentor}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {task.date.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      task.type === 'observation' ? 'bg-purple-100 text-purple-700' :
                      task.type === 'training' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {task.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Mentor Feedback & Info */}
        <div className="space-y-6">
          {/* Mentor Info */}
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg shadow-sm p-6 border-2 border-purple-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <User className="text-purple-600" size={20} />
              Your Mentor
            </h2>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-purple-200 mx-auto mb-3 flex items-center justify-center">
                <User size={40} className="text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-800">
                {user.role === 'trainee' ? 'Your Assigned Mentor' : 'Sarah Chen'}
              </h3>
              <p className="text-sm text-gray-600">Senior Auditor</p>
              <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2">
                <MessageCircle size={16} />
                Send Message
              </button>
            </div>
          </div>

          {/* Recent Feedback */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Star className="text-yellow-600" size={20} />
              Recent Feedback
            </h2>

            <div className="space-y-4">
              {mentorFeedback.map((feedback) => (
                <div key={feedback.id} className="border-2 border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs text-gray-500">
                      {feedback.date.toLocaleDateString()}
                    </span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < feedback.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>
                  <h4 className="font-semibold text-sm text-gray-800">{feedback.topic}</h4>
                  <p className="text-sm text-gray-600 mt-1">{feedback.feedback}</p>
                  <p className="text-xs text-gray-500 mt-2">- {feedback.mentor}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Access Notice */}
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-yellow-600 flex-shrink-0" size={20} />
              <div>
                <h3 className="font-semibold text-yellow-800 text-sm">Limited Access</h3>
                <p className="text-xs text-yellow-700 mt-1">
                  As a trainee, you have read-only access to most features. All work submissions require mentor co-signature.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Links</h2>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-sm">
                <BookOpen size={16} className="text-blue-600" />
                Learning Resources
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-sm">
                <FileText size={16} className="text-green-600" />
                Training Documents
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-sm">
                <TrendingUp size={16} className="text-purple-600" />
                My Progress Report
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2 text-sm">
                <Eye size={16} className="text-indigo-600" />
                View Only: Projects
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TraineeDashboard;
