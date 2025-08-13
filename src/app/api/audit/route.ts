import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

interface AuditResult {
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: string;
  description: string;
  line?: number;
  recommendation?: string;
}

const VULNERABILITY_PROMPT = `You are an expert smart contract security auditor. Analyze the following Solidity smart contract for security vulnerabilities, best practice violations, and potential issues.

Focus on detecting:
1. Reentrancy vulnerabilities
2. Integer overflow/underflow (for contracts not using SafeMath)
3. Unprotected functions and access control issues
4. Front-running vulnerabilities
5. Timestamp dependence
6. Gas limit issues
7. Denial of Service (DoS) vulnerabilities
8. Delegate call vulnerabilities
9. Unchecked external calls
10. Storage collision in upgradeable contracts
11. Uninitialized storage pointers
12. Floating pragma
13. Outdated compiler version
14. Missing event emissions
15. Centralization risks

For each issue found, provide:
- Severity level (critical/high/medium/low/info)
- Category of the vulnerability
- Clear description of the issue
- Line number if applicable
- Specific recommendation to fix it

Format your response as a JSON array of objects with this structure:
{
  "results": [
    {
      "severity": "critical|high|medium|low|info",
      "category": "Category Name",
      "description": "Detailed description",
      "line": line_number_or_null,
      "recommendation": "How to fix this issue"
    }
  ]
}

Contract to analyze:
\`\`\`solidity
{{CONTRACT_CODE}}
\`\`\`

Provide ONLY the JSON response, no additional text.`;

// Opik integration function
async function withOpikTracing<T>(
  traceName: string,
  operation: () => Promise<T>,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  input?: any,
  metadata?: Record<string, unknown>
): Promise<T> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let opikClient: any = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let trace: any = null;
  
  try {
    // Initialize Opik client
    const { Opik } = await import('opik');
    opikClient = new Opik({
      apiKey: process.env.OPIK_API_KEY,
      workspaceName: process.env.OPIK_WORKSPACE,
      projectName: process.env.OPIK_PROJECT_NAME || 'ai-auditor',
    });
    
    // Start trace
    trace = opikClient.trace({
      name: traceName,
      input,
      metadata: {
        ...metadata,
        timestamp: new Date().toISOString(),
      },
      tags: ['smart-contract', 'audit', 'anthropic']
    });
    
    console.log(`Starting Opik trace: ${traceName}`);
  } catch (error) {
    console.warn('Opik initialization failed, continuing without tracing:', error);
  }
  
  try {
    // Execute the operation
    const result = await operation();
    
    // End trace with success
    if (trace) {
      trace.end({
        output: result,
        metadata: {
          status: 'success',
          ...metadata
        }
      });
      console.log(`Opik trace completed: ${traceName}`);
    }
    
    return result;
  } catch (error) {
    // End trace with error
    if (trace) {
      trace.end({
        output: { error: error instanceof Error ? error.message : 'Unknown error' },
        metadata: {
          status: 'error',
          ...metadata
        }
      });
    }
    throw error;
  }
}

export async function POST(request: NextRequest) {
  const { contractCode } = await request.json();
  
  return withOpikTracing(
    'smart-contract-audit',
    async () => {

      if (!contractCode || typeof contractCode !== 'string') {
        throw new Error('Invalid contract code provided');
      }

      console.log('Starting smart contract audit...');
      const startTime = Date.now();
      
      // Call Claude API with Opik tracing
      const claudeResult = await withOpikTracing(
        'claude-analysis',
        async () => {
          return await anthropic.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 4096,
            temperature: 0.2,
            messages: [
              {
                role: 'user',
                content: VULNERABILITY_PROMPT.replace('{{CONTRACT_CODE}}', contractCode)
              }
            ]
          });
        },
        {
          model: 'claude-3-5-sonnet-20241022',
          promptLength: VULNERABILITY_PROMPT.length,
          contractLength: contractCode.length
        },
        {
          model: 'claude-3-5-sonnet-20241022',
          type: 'llm_call'
        }
      );

      const responseTime = Date.now() - startTime;
      console.log(`Claude analysis completed in ${responseTime}ms`);

      // Extract the response text
      const responseText = claudeResult.content[0].type === 'text' 
        ? claudeResult.content[0].text 
        : '';

      // Parse the JSON response
      let auditResults: { results: AuditResult[] };
      try {
        // Clean the response in case there's any extra text
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          auditResults = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No JSON found in response');
        }
      } catch (parseError) {
        console.error('Failed to parse Claude response:', parseError);
        console.error('Raw response:', responseText.substring(0, 500));
        throw new Error('Failed to parse audit results');
      }

      // Calculate summary statistics
      const summary = {
        criticalCount: auditResults.results.filter(r => r.severity === 'critical').length,
        highCount: auditResults.results.filter(r => r.severity === 'high').length,
        mediumCount: auditResults.results.filter(r => r.severity === 'medium').length,
        lowCount: auditResults.results.filter(r => r.severity === 'low').length,
        infoCount: auditResults.results.filter(r => r.severity === 'info').length,
        overallRisk: 'Low'
      };

      // Determine overall risk level
      if (summary.criticalCount > 0) {
        summary.overallRisk = 'Critical';
      } else if (summary.highCount > 2) {
        summary.overallRisk = 'High';
      } else if (summary.highCount > 0 || summary.mediumCount > 3) {
        summary.overallRisk = 'Medium';
      }

      console.log(`Analysis complete: ${auditResults.results.length} issues found, overall risk: ${summary.overallRisk}`);

      return {
        success: true,
        results: auditResults.results,
        summary,
        metadata: {
          responseTime,
          tokenUsage: {
            input: claudeResult.usage?.input_tokens,
            output: claudeResult.usage?.output_tokens,
            total: (claudeResult.usage?.input_tokens || 0) + (claudeResult.usage?.output_tokens || 0)
          }
        }
      };
    },
    {
      contractLength: contractCode?.length || 0,
      contractPreview: contractCode?.substring(0, 100) + '...' || ''
    }
  ).then(result => {
    return NextResponse.json(result);
  }).catch(error => {
    console.error('Audit API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'An unexpected error occurred' 
      },
      { status: 500 }
    );
  });
}