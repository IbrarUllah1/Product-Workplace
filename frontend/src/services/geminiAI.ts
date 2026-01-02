/**
 * Gemini AI Service
 * Integrates Google's Gemini AI for audit assistance
 */

const GEMINI_API_KEY = 'AIzaSyCXDlCiP8nt0C2Oxe0pKEYfPd_5_9tZkQA';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

interface DocumentAnalysisResult {
  summary: string;
  keyFindings: string[];
  riskAreas: string[];
  recommendations: string[];
  confidence: number;
}

interface RiskDetectionResult {
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  risks: Array<{
    type: string;
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    location?: string;
  }>;
  fraudIndicators: string[];
  unusualPatterns: string[];
}

interface DataValidationResult {
  isValid: boolean;
  completeness: number; // 0-100
  issues: Array<{
    field: string;
    issue: string;
    severity: 'error' | 'warning' | 'info';
  }>;
  suggestions: string[];
}

class GeminiAIService {
  private apiKey: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = GEMINI_API_KEY;
    this.apiUrl = GEMINI_API_URL;
  }

  /**
   * Call Gemini API with a prompt
   */
  private async callGemini(prompt: string): Promise<string> {
    try {
      const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.statusText}`);
      }

      const data: GeminiResponse = await response.json();
      return data.candidates[0]?.content?.parts[0]?.text || '';
    } catch (error) {
      console.error('Gemini API call failed:', error);
      throw error;
    }
  }

  /**
   * Analyze a document and extract key information
   */
  async analyzeDocument(documentText: string, documentType: string = 'financial'): Promise<DocumentAnalysisResult> {
    const prompt = `You are an expert auditor. Analyze this ${documentType} document and provide:
1. A brief summary (2-3 sentences)
2. Key findings (3-5 points)
3. Risk areas that need attention
4. Recommendations for the auditor

Document content:
${documentText.substring(0, 8000)} // Limit to avoid token limits

Format your response as JSON with keys: summary, keyFindings (array), riskAreas (array), recommendations (array), confidence (0-100).`;

    try {
      const response = await this.callGemini(prompt);
      
      // Try to parse JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          summary: parsed.summary || '',
          keyFindings: parsed.keyFindings || [],
          riskAreas: parsed.riskAreas || [],
          recommendations: parsed.recommendations || [],
          confidence: parsed.confidence || 75
        };
      }

      // Fallback parsing if not JSON
      return this.parseNonJsonResponse(response);
    } catch (error) {
      console.error('Document analysis failed:', error);
      throw error;
    }
  }

  /**
   * Detect risks and fraud indicators in data
   */
  async detectRisks(data: any, auditType: string = 'financial'): Promise<RiskDetectionResult> {
    const dataStr = typeof data === 'string' ? data : JSON.stringify(data).substring(0, 8000);
    
    const prompt = `You are a forensic auditor. Analyze this ${auditType} audit data for:
1. Overall risk level (low/medium/high/critical)
2. Specific risks with severity
3. Fraud indicators (red flags)
4. Unusual patterns or anomalies

Data:
${dataStr}

Format response as JSON with keys: riskLevel, risks (array with type, description, severity), fraudIndicators (array), unusualPatterns (array).`;

    try {
      const response = await this.callGemini(prompt);
      
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          riskLevel: parsed.riskLevel || 'medium',
          risks: parsed.risks || [],
          fraudIndicators: parsed.fraudIndicators || [],
          unusualPatterns: parsed.unusualPatterns || []
        };
      }

      return this.parseRiskResponse(response);
    } catch (error) {
      console.error('Risk detection failed:', error);
      throw error;
    }
  }

  /**
   * Validate data completeness and quality
   */
  async validateData(data: any, expectedFields: string[]): Promise<DataValidationResult> {
    const dataStr = typeof data === 'string' ? data : JSON.stringify(data).substring(0, 8000);
    
    const prompt = `You are a data quality auditor. Validate this data against expected fields: ${expectedFields.join(', ')}

Check for:
1. Missing required fields
2. Data format issues
3. Inconsistencies
4. Completeness percentage

Data:
${dataStr}

Format as JSON with keys: isValid (boolean), completeness (0-100), issues (array with field, issue, severity), suggestions (array).`;

    try {
      const response = await this.callGemini(prompt);
      
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          isValid: parsed.isValid !== false,
          completeness: parsed.completeness || 0,
          issues: parsed.issues || [],
          suggestions: parsed.suggestions || []
        };
      }

      return this.parseValidationResponse(response);
    } catch (error) {
      console.error('Data validation failed:', error);
      throw error;
    }
  }

  /**
   * Answer audit-related questions
   */
  async askQuestion(question: string, context?: string): Promise<string> {
    const prompt = `You are an experienced audit consultant. Answer this question clearly and professionally:

Question: ${question}

${context ? `Context: ${context.substring(0, 4000)}` : ''}

Provide a direct, actionable answer focusing on practical audit implications.`;

    try {
      return await this.callGemini(prompt);
    } catch (error) {
      console.error('Q&A failed:', error);
      throw error;
    }
  }

  /**
   * Generate audit suggestions based on findings
   */
  async generateAuditPlan(clientInfo: any, auditType: string): Promise<string[]> {
    const prompt = `You are an audit planning expert. Based on this client information, suggest 5-8 key audit procedures:

Client: ${JSON.stringify(clientInfo).substring(0, 2000)}
Audit Type: ${auditType}

Focus on risk areas and efficient testing approaches. Return as a JSON array of strings.`;

    try {
      const response = await this.callGemini(prompt);
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return response.split('\n').filter(line => line.trim().length > 0).slice(0, 8);
    } catch (error) {
      console.error('Audit plan generation failed:', error);
      throw error;
    }
  }

  /**
   * Analyze journal entries for unusual patterns
   */
  async analyzeJournalEntries(entries: any[]): Promise<{
    suspiciousEntries: number[];
    patterns: string[];
    recommendations: string[];
  }> {
    const entriesStr = JSON.stringify(entries.slice(0, 100)).substring(0, 8000);
    
    const prompt = `You are a forensic accountant. Analyze these journal entries for:
1. Suspicious entries (return indices)
2. Unusual patterns
3. Recommendations for testing

Entries:
${entriesStr}

Format as JSON with keys: suspiciousEntries (array of numbers), patterns (array), recommendations (array).`;

    try {
      const response = await this.callGemini(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          suspiciousEntries: parsed.suspiciousEntries || [],
          patterns: parsed.patterns || [],
          recommendations: parsed.recommendations || []
        };
      }
      return { suspiciousEntries: [], patterns: [], recommendations: [] };
    } catch (error) {
      console.error('Journal entry analysis failed:', error);
      throw error;
    }
  }

  /**
   * Helper: Parse non-JSON response for document analysis
   */
  private parseNonJsonResponse(response: string): DocumentAnalysisResult {
    return {
      summary: response.substring(0, 200),
      keyFindings: this.extractBulletPoints(response, 'findings'),
      riskAreas: this.extractBulletPoints(response, 'risk'),
      recommendations: this.extractBulletPoints(response, 'recommend'),
      confidence: 70
    };
  }

  /**
   * Helper: Parse non-JSON risk response
   */
  private parseRiskResponse(response: string): RiskDetectionResult {
    const hasHighRisk = response.toLowerCase().includes('high risk') || response.toLowerCase().includes('critical');
    const hasMediumRisk = response.toLowerCase().includes('medium risk');
    
    return {
      riskLevel: hasHighRisk ? 'high' : hasMediumRisk ? 'medium' : 'low',
      risks: this.extractBulletPoints(response, 'risk').map(desc => ({
        type: 'Identified Risk',
        description: desc,
        severity: 'medium' as const
      })),
      fraudIndicators: this.extractBulletPoints(response, 'fraud'),
      unusualPatterns: this.extractBulletPoints(response, 'unusual')
    };
  }

  /**
   * Helper: Parse non-JSON validation response
   */
  private parseValidationResponse(response: string): DataValidationResult {
    const isValid = !response.toLowerCase().includes('invalid') && !response.toLowerCase().includes('error');
    const issues = this.extractBulletPoints(response, 'issue');
    
    return {
      isValid,
      completeness: isValid ? 90 : 60,
      issues: issues.map(issue => ({
        field: 'Unknown',
        issue,
        severity: 'warning' as const
      })),
      suggestions: this.extractBulletPoints(response, 'suggest')
    };
  }

  /**
   * Helper: Extract bullet points from text
   */
  private extractBulletPoints(text: string, keyword?: string): string[] {
    const lines = text.split('\n');
    const points: string[] = [];
    
    for (const line of lines) {
      const trimmed = line.trim();
      if (!keyword || trimmed.toLowerCase().includes(keyword)) {
        if (trimmed.match(/^[-*•]\s/) || trimmed.match(/^\d+\.\s/)) {
          points.push(trimmed.replace(/^[-*•]\s/, '').replace(/^\d+\.\s/, ''));
        }
      }
    }
    
    return points.length > 0 ? points : [text.substring(0, 100)];
  }
}

// Export singleton instance
export const geminiAI = new GeminiAIService();

// Export types
export type {
  DocumentAnalysisResult,
  RiskDetectionResult,
  DataValidationResult
};
