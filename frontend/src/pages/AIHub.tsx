import React, { useState } from 'react';
import { 
  Brain, 
  Activity, 
  Shield, 
  TrendingUp, 
  Users, 
  BarChart3,
  Sparkles 
} from 'lucide-react';
import { AIDashboard } from '../components/ai/AIDashboard';
import { AIAuditAssistant } from '../components/ai/AIAuditAssistant';
import { AIDataValidator } from '../components/ai/AIDataValidator';
import { AutomatedTestingEngine } from '../components/ai/AutomatedTestingEngine';
import { ComplianceTracker } from '../components/ai/ComplianceTracker';
import { WorkloadHeatMap } from '../components/ai/WorkloadHeatMap';
import { ClientResponsivenessTracker } from '../components/ai/ClientResponsivenessTracker';

type AIFeature = 'dashboard' | 'assistant' | 'validator' | 'testing' | 'compliance' | 'workload' | 'responsiveness';

const AIHub: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<AIFeature>('dashboard');

  const features = [
    {
      id: 'dashboard' as AIFeature,
      name: 'AI Command Center',
      description: 'Real-time audit intelligence',
      icon: Brain,
      color: 'purple',
      badge: 'Overview'
    },
    {
      id: 'assistant' as AIFeature,
      name: 'AI Audit Assistant',
      description: 'Your AI copilot',
      icon: Sparkles,
      color: 'blue',
      badge: 'New'
    },
    {
      id: 'validator' as AIFeature,
      name: 'Data Validator',
      description: 'Smart data validation',
      icon: Shield,
      color: 'green',
      badge: 'Active'
    },
    {
      id: 'testing' as AIFeature,
      name: 'Auto Testing',
      description: 'Automated test procedures',
      icon: Activity,
      color: 'indigo',
      badge: 'Running'
    },
    {
      id: 'compliance' as AIFeature,
      name: 'Compliance Tracker',
      description: 'Standards compliance',
      icon: BarChart3,
      color: 'teal',
      badge: '94%'
    },
    {
      id: 'workload' as AIFeature,
      name: 'Workload Manager',
      description: 'Team efficiency',
      icon: Users,
      color: 'orange',
      badge: '87%'
    },
    {
      id: 'responsiveness' as AIFeature,
      name: 'Client Tracker',
      description: 'Response predictions',
      icon: TrendingUp,
      color: 'pink',
      badge: '76%'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      purple: 'bg-purple-100 text-purple-600 hover:bg-purple-200 border-purple-200',
      blue: 'bg-blue-100 text-blue-600 hover:bg-blue-200 border-blue-200',
      green: 'bg-green-100 text-green-600 hover:bg-green-200 border-green-200',
      indigo: 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200 border-indigo-200',
      teal: 'bg-teal-100 text-teal-600 hover:bg-teal-200 border-teal-200',
      orange: 'bg-orange-100 text-orange-600 hover:bg-orange-200 border-orange-200',
      pink: 'bg-pink-100 text-pink-600 hover:bg-pink-200 border-pink-200'
    };
    return colors[color as keyof typeof colors] || colors.purple;
  };

  const renderFeature = () => {
    switch (activeFeature) {
      case 'dashboard':
        return <AIDashboard />;
      case 'assistant':
        return <AIAuditAssistant />;
      case 'validator':
        return <AIDataValidator />;
      case 'testing':
        return <AutomatedTestingEngine />;
      case 'compliance':
        return <ComplianceTracker />;
      case 'workload':
        return <WorkloadHeatMap />;
      case 'responsiveness':
        return <ClientResponsivenessTracker />;
      default:
        return <AIDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Powered by Gemini AI</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI-Powered Audit Intelligence
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Solve the top 4 audit problems with cutting-edge AI: Client delays (87%), 
              staffing shortages (93%), manual inefficiency, and compliance complexity
            </p>
          </div>
        </div>
      </div>

      {/* Feature Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isActive = activeFeature === feature.id;
            return (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  isActive
                    ? 'bg-white border-purple-500 shadow-lg scale-105'
                    : 'bg-white border-transparent hover:border-gray-300 shadow hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg ${getColorClasses(feature.color)}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                    isActive ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {feature.badge}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.name}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </button>
            );
          })}
        </div>

        {/* Active Feature Content */}
        <div className="pb-12">
          {renderFeature()}
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border-t border-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                AI Features Based on Industry Research
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div>
                  <strong className="text-blue-600">✓ Solves 87% Client Delay Problem</strong>
                  <p>Smart data requests with AI validation and auto-reminders</p>
                </div>
                <div>
                  <strong className="text-blue-600">✓ Addresses 93% Staffing Crisis</strong>
                  <p>Workload optimization and automated testing</p>
                </div>
                <div>
                  <strong className="text-blue-600">✓ Fixes 89% Data Accuracy Issues</strong>
                  <p>AI-powered validation and quality checks</p>
                </div>
                <div>
                  <strong className="text-blue-600">✓ Built-in Compliance Tracking</strong>
                  <p>Evolving standards automatically monitored</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIHub;
