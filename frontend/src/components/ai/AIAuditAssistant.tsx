import React, { useState, useRef } from 'react';
import { 
  Brain, 
  FileText, 
  AlertTriangle, 
  TrendingUp, 
  MessageSquare, 
  Upload, 
  Loader2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Shield,
  BarChart3
} from 'lucide-react';
import { geminiAI, DocumentAnalysisResult, RiskDetectionResult } from '../../services/geminiAI';

interface AIAuditAssistantProps {
  projectId?: string;
  onInsightGenerated?: (insight: any) => void;
}

type TabType = 'analyze' | 'risks' | 'qa' | 'journal';

export const AIAuditAssistant: React.FC<AIAuditAssistantProps> = ({ 
  projectId,
  onInsightGenerated 
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('analyze');
  const [loading, setLoading] = useState(false);
  
  // Document Analysis State
  const [documentText, setDocumentText] = useState('');
  const [documentType, setDocumentType] = useState('financial');
  const [analysisResult, setAnalysisResult] = useState<DocumentAnalysisResult | null>(null);
  
  // Risk Detection State
  const [riskData, setRiskData] = useState('');
  const [riskResult, setRiskResult] = useState<RiskDetectionResult | null>(null);
  
  // Q&A State
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ q: string; a: string }>>([]);
  
  // Journal Entry State
  const [journalEntries, setJournalEntries] = useState('');
  const [journalAnalysis, setJournalAnalysis] = useState<any>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Handle document analysis
   */
  const handleAnalyzeDocument = async () => {
    if (!documentText.trim()) return;
    
    setLoading(true);
    try {
      const result = await geminiAI.analyzeDocument(documentText, documentType);
      setAnalysisResult(result);
      onInsightGenerated?.({ type: 'document-analysis', data: result });
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Document analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle risk detection
   */
  const handleDetectRisks = async () => {
    if (!riskData.trim()) return;
    
    setLoading(true);
    try {
      const result = await geminiAI.detectRisks(riskData);
      setRiskResult(result);
      onInsightGenerated?.({ type: 'risk-detection', data: result });
    } catch (error) {
      console.error('Risk detection failed:', error);
      alert('Risk detection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle Q&A
   */
  const handleAskQuestion = async () => {
    if (!question.trim()) return;
    
    setLoading(true);
    try {
      const response = await geminiAI.askQuestion(question);
      setAnswer(response);
      setChatHistory(prev => [...prev, { q: question, a: response }]);
      setQuestion('');
    } catch (error) {
      console.error('Q&A failed:', error);
      alert('Failed to get answer. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle journal entry analysis
   */
  const handleAnalyzeJournalEntries = async () => {
    if (!journalEntries.trim()) return;
    
    setLoading(true);
    try {
      const entries = JSON.parse(journalEntries);
      const result = await geminiAI.analyzeJournalEntries(entries);
      setJournalAnalysis(result);
      onInsightGenerated?.({ type: 'journal-analysis', data: result });
    } catch (error) {
      console.error('Journal analysis failed:', error);
      alert('Journal entry analysis failed. Check JSON format.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle file upload for document analysis
   */
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setDocumentText(text);
    };
    reader.readAsText(file);
  };

  const tabs = [
    { id: 'analyze', label: 'Document Analysis', icon: FileText },
    { id: 'risks', label: 'Risk Detection', icon: AlertTriangle },
    { id: 'qa', label: 'Ask AI', icon: MessageSquare },
    { id: 'journal', label: 'Journal Entries', icon: BarChart3 }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Brain className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI Audit Assistant</h2>
            <p className="text-sm text-gray-600">Your AI-powered audit copilot</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-600">Powered by Gemini AI</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-1 p-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Document Analysis Tab */}
        {activeTab === 'analyze' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Document Type
              </label>
              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="financial">Financial Statement</option>
                <option value="contract">Contract</option>
                <option value="invoice">Invoice</option>
                <option value="policy">Policy Document</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Document Content
                </label>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-3 py-1 text-sm text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Upload File
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.csv"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
              <textarea
                value={documentText}
                onChange={(e) => setDocumentText(e.target.value)}
                placeholder="Paste document text here or upload a file..."
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={handleAnalyzeDocument}
              disabled={loading || !documentText.trim()}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4" />
                  Analyze Document
                </>
              )}
            </button>

            {/* Analysis Results */}
            {analysisResult && (
              <div className="mt-6 space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">Summary</h3>
                    <span className="ml-auto text-sm text-blue-600">
                      {analysisResult.confidence}% confident
                    </span>
                  </div>
                  <p className="text-gray-700">{analysisResult.summary}</p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold text-gray-900">Key Findings</h3>
                  </div>
                  <ul className="space-y-2">
                    {analysisResult.keyFindings.map((finding, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 font-bold">•</span>
                        {finding}
                      </li>
                    ))}
                  </ul>
                </div>

                {analysisResult.riskAreas.length > 0 && (
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      <h3 className="font-semibold text-gray-900">Risk Areas</h3>
                    </div>
                    <ul className="space-y-2">
                      {analysisResult.riskAreas.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                          <span className="text-yellow-600 font-bold">⚠</span>
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                    <h3 className="font-semibold text-gray-900">Recommendations</h3>
                  </div>
                  <ul className="space-y-2">
                    {analysisResult.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-purple-600 font-bold">→</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Risk Detection Tab */}
        {activeTab === 'risks' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Data to Analyze
              </label>
              <textarea
                value={riskData}
                onChange={(e) => setRiskData(e.target.value)}
                placeholder="Paste financial data, transactions, or records to analyze for risks..."
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={handleDetectRisks}
              disabled={loading || !riskData.trim()}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing Risks...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Detect Risks
                </>
              )}
            </button>

            {/* Risk Results */}
            {riskResult && (
              <div className="mt-6 space-y-4">
                <div className={`p-4 rounded-lg border ${
                  riskResult.riskLevel === 'critical' ? 'bg-red-50 border-red-200' :
                  riskResult.riskLevel === 'high' ? 'bg-orange-50 border-orange-200' :
                  riskResult.riskLevel === 'medium' ? 'bg-yellow-50 border-yellow-200' :
                  'bg-green-50 border-green-200'
                }`}>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className={`w-6 h-6 ${
                      riskResult.riskLevel === 'critical' ? 'text-red-600' :
                      riskResult.riskLevel === 'high' ? 'text-orange-600' :
                      riskResult.riskLevel === 'medium' ? 'text-yellow-600' :
                      'text-green-600'
                    }`} />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Overall Risk: <span className="uppercase">{riskResult.riskLevel}</span>
                    </h3>
                  </div>
                </div>

                {riskResult.risks.length > 0 && (
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3">Identified Risks</h3>
                    <div className="space-y-3">
                      {riskResult.risks.map((risk, idx) => (
                        <div key={idx} className="p-3 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                              risk.severity === 'critical' ? 'bg-red-100 text-red-700' :
                              risk.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                              risk.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {risk.severity}
                            </span>
                            <span className="font-medium text-gray-900">{risk.type}</span>
                          </div>
                          <p className="text-sm text-gray-700">{risk.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {riskResult.fraudIndicators.length > 0 && (
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h3 className="font-semibold text-red-900 mb-3">🚨 Fraud Indicators</h3>
                    <ul className="space-y-2">
                      {riskResult.fraudIndicators.map((indicator, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-red-800">
                          <XCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {indicator}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {riskResult.unusualPatterns.length > 0 && (
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h3 className="font-semibold text-orange-900 mb-3">Unusual Patterns</h3>
                    <ul className="space-y-2">
                      {riskResult.unusualPatterns.map((pattern, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-orange-800">
                          <TrendingUp className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {pattern}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Q&A Tab */}
        {activeTab === 'qa' && (
          <div className="space-y-4">
            {/* Chat History */}
            {chatHistory.length > 0 && (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {chatHistory.map((chat, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-end">
                      <div className="bg-purple-600 text-white px-4 py-2 rounded-lg max-w-[80%]">
                        {chat.q}
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg max-w-[80%]">
                        {chat.a}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Current Answer */}
            {answer && !chatHistory.some(c => c.a === answer) && (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-2">Answer:</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{answer}</p>
              </div>
            )}

            {/* Question Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
                placeholder="Ask me anything about audit procedures, standards, or your data..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                onClick={handleAskQuestion}
                disabled={loading || !question.trim()}
                className="flex items-center gap-2 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <MessageSquare className="w-4 h-4" />
                )}
                Ask
              </button>
            </div>
          </div>
        )}

        {/* Journal Entry Analysis Tab */}
        {activeTab === 'journal' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Journal Entries (JSON format)
              </label>
              <textarea
                value={journalEntries}
                onChange={(e) => setJournalEntries(e.target.value)}
                placeholder='[{"date": "2025-01-15", "account": "Cash", "debit": 1000, "credit": 0, "description": "Sales"}]'
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm"
              />
            </div>

            <button
              onClick={handleAnalyzeJournalEntries}
              disabled={loading || !journalEntries.trim()}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing Entries...
                </>
              ) : (
                <>
                  <BarChart3 className="w-4 h-4" />
                  Analyze Journal Entries
                </>
              )}
            </button>

            {/* Journal Analysis Results */}
            {journalAnalysis && (
              <div className="mt-6 space-y-4">
                {journalAnalysis.suspiciousEntries.length > 0 && (
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h3 className="font-semibold text-red-900 mb-3">
                      🚨 Suspicious Entries ({journalAnalysis.suspiciousEntries.length})
                    </h3>
                    <p className="text-sm text-red-800">
                      Entry indices: {journalAnalysis.suspiciousEntries.join(', ')}
                    </p>
                  </div>
                )}

                {journalAnalysis.patterns.length > 0 && (
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h3 className="font-semibold text-yellow-900 mb-3">Detected Patterns</h3>
                    <ul className="space-y-2">
                      {journalAnalysis.patterns.map((pattern: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-yellow-800">
                          <TrendingUp className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {pattern}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {journalAnalysis.recommendations.length > 0 && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-3">Testing Recommendations</h3>
                    <ul className="space-y-2">
                      {journalAnalysis.recommendations.map((rec: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-blue-800">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
