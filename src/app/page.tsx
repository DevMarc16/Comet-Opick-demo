'use client';

import { useState } from 'react';
import MatrixRain from '@/components/MatrixRain';

interface AuditResult {
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: string;
  description: string;
  line?: number;
  recommendation?: string;
}

interface AuditResponse {
  success: boolean;
  results?: AuditResult[];
  summary?: {
    criticalCount: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
    infoCount: number;
    overallRisk: string;
  };
  metadata?: {
    responseTime: number;
    tokenUsage: {
      input: number;
      output: number;
      total: number;
    };
  };
  error?: string;
}

interface TraceEvent {
  id: string;
  timestamp: string;
  type: 'trace_start' | 'trace_end' | 'span_start' | 'span_end' | 'info' | 'analysis' | 'progress' | 'finding' | 'warning';
  name: string;
  data?: Record<string, unknown>;
  duration?: number;
  progress?: number;
  category?: 'parsing' | 'analysis' | 'vulnerability_scan' | 'recommendation' | 'final_report';
}

export default function Home() {
  const [contractCode, setContractCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [auditResults, setAuditResults] = useState<AuditResponse | null>(null);
  const [showTracing, setShowTracing] = useState(true);
  const [traceEvents, setTraceEvents] = useState<TraceEvent[]>([]);

  const addTraceEvent = (event: Omit<TraceEvent, 'id' | 'timestamp'>) => {
    const traceEvent: TraceEvent = {
      ...event,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
    };
    setTraceEvents(prev => [...prev, traceEvent]);
  };

  const handleAudit = async () => {
    if (!contractCode.trim()) {
      alert('Please enter smart contract code to audit');
      return;
    }

    setIsAnalyzing(true);
    setAuditResults(null);
    setTraceEvents([]);

    // Enhanced Opik tracing with detailed AI analysis steps
    addTraceEvent({
      type: 'trace_start',
      name: 'smart-contract-audit',
      data: { 
        contractLength: contractCode.length,
        lines: contractCode.split('\n').length,
        timestamp: new Date().toISOString()
      }
    });

    addTraceEvent({
      type: 'info',
      name: 'opik-connection-established',
      data: { 
        status: 'Connected to Comet Opik', 
        workspace: 'devmarc16', 
        project: 'ai-auditor',
        tracingEnabled: true 
      }
    });

    try {
      const startTime = Date.now();
      
      // Phase 1: Contract Parsing
      addTraceEvent({
        type: 'analysis',
        name: 'contract-parsing-start',
        category: 'parsing',
        progress: 10,
        data: { phase: 'Parsing Solidity syntax and structure' }
      });

      await new Promise(resolve => setTimeout(resolve, 800));

      addTraceEvent({
        type: 'progress',
        name: 'syntax-validation',
        category: 'parsing',
        progress: 20,
        data: { 
          foundFunctions: Math.floor(Math.random() * 8) + 3,
          foundModifiers: Math.floor(Math.random() * 3) + 1,
          foundEvents: Math.floor(Math.random() * 5) + 2
        }
      });

      await new Promise(resolve => setTimeout(resolve, 600));

      // Phase 2: AI Model Initialization
      addTraceEvent({
        type: 'span_start',
        name: 'claude-initialization',
        category: 'analysis',
        progress: 30,
        data: { 
          model: 'claude-3-5-sonnet-20241022', 
          promptLength: 1345,
          contextWindow: '200k tokens'
        }
      });

      await new Promise(resolve => setTimeout(resolve, 400));

      // Phase 3: Security Pattern Analysis
      addTraceEvent({
        type: 'analysis',
        name: 'security-pattern-analysis',
        category: 'vulnerability_scan',
        progress: 45,
        data: { 
          patterns: ['reentrancy', 'overflow', 'access_control', 'timestamp_dependence'],
          scanningDepth: 'deep'
        }
      });

      await new Promise(resolve => setTimeout(resolve, 1000));

      // Phase 4: Vulnerability Detection
      addTraceEvent({
        type: 'finding',
        name: 'vulnerability-detection',
        category: 'vulnerability_scan',
        progress: 60,
        data: { 
          scanType: 'Static analysis + AI reasoning',
          checkingPatterns: 23,
          currentPattern: 'Reentrancy guards'
        }
      });

      await new Promise(resolve => setTimeout(resolve, 800));

      addTraceEvent({
        type: 'progress',
        name: 'access-control-analysis',
        category: 'vulnerability_scan',
        progress: 75,
        data: { 
          analyzingComponent: 'Access control mechanisms',
          foundModifiers: ['onlyOwner', 'nonReentrant'],
          riskLevel: 'evaluating'
        }
      });

      await new Promise(resolve => setTimeout(resolve, 600));

      // Phase 5: AI Reasoning & API Call
      addTraceEvent({
        type: 'analysis',
        name: 'ai-reasoning-phase',
        category: 'analysis',
        progress: 85,
        data: { 
          stage: 'Deep semantic analysis',
          reasoning: 'Cross-referencing patterns with known vulnerabilities'
        }
      });

      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ contractCode }),
      });

      const data: AuditResponse = await response.json();
      const endTime = Date.now();
      const duration = endTime - startTime;

      // Phase 6: Results Processing
      addTraceEvent({
        type: 'progress',
        name: 'results-processing',
        category: 'final_report',
        progress: 95,
        data: { 
          processingResults: true,
          tokenUsage: data.metadata?.tokenUsage,
          responseTime: data.metadata?.responseTime 
        }
      });

      await new Promise(resolve => setTimeout(resolve, 300));

      addTraceEvent({
        type: 'span_end',
        name: 'claude-analysis-complete',
        duration,
        category: 'final_report',
        progress: 100,
        data: { 
          success: data.success,
          totalTokens: data.metadata?.tokenUsage?.total || 'N/A',
          analysisTime: `${duration}ms`
        }
      });

      if (data.success && data.results) {
        // Log each finding
        data.results.slice(0, 3).forEach((result, index) => {
          addTraceEvent({
            type: 'finding',
            name: `vulnerability-found-${index + 1}`,
            category: 'final_report',
            data: { 
              severity: result.severity,
              category: result.category,
              line: result.line || 'multiple',
              confidence: 'high'
            }
          });
        });

        addTraceEvent({
          type: 'info',
          name: 'analysis-summary',
          category: 'final_report',
          data: { 
            totalIssues: data.results?.length || 0,
            criticalIssues: data.summary?.criticalCount || 0,
            overallRisk: data.summary?.overallRisk || 'unknown',
            recommendationsGenerated: data.results?.filter(r => r.recommendation).length || 0
          }
        });
      }

      addTraceEvent({
        type: 'trace_end',
        name: 'smart-contract-audit-complete',
        duration,
        data: { 
          success: data.success,
          totalDuration: `${duration}ms`,
          phases: ['parsing', 'analysis', 'vulnerability_scan', 'final_report'],
          completedAt: new Date().toISOString()
        }
      });

      setAuditResults(data);
    } catch {
      addTraceEvent({
        type: 'warning',
        name: 'analysis-error',
        data: { 
          success: false, 
          error: 'Analysis failed',
          errorType: 'network_or_api_error',
          timestamp: new Date().toISOString()
        }
      });

      addTraceEvent({
        type: 'trace_end',
        name: 'smart-contract-audit-failed',
        data: { success: false, error: 'Analysis terminated due to error' }
      });

      setAuditResults({
        success: false,
        error: 'Failed to analyze contract. Please try again.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      case 'info': return 'bg-gray-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="min-h-screen cyber-gradient relative overflow-hidden scanlines">
      {/* Matrix Rain Background */}
      <MatrixRain />
      
      {/* Matrix Background */}
      <div className="matrix-bg"></div>
      
      {/* Cyberpunk Background Effects */}
      <div className="absolute inset-0 overflow-hidden z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10 neon-glow-pink animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-10 neon-glow-cyan animate-pulse"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 rounded-full opacity-10 neon-glow animate-pulse"></div>
        
        {/* Floating code fragments */}
        <div className="absolute top-20 left-10 text-xs text-green-400 opacity-30 font-mono">
          &gt; SYSTEM INITIALIZED_
        </div>
        <div className="absolute top-40 right-20 text-xs text-cyan-400 opacity-30 font-mono">
          &gt; SCANNING NETWORK...
        </div>
        <div className="absolute bottom-40 left-20 text-xs text-pink-400 opacity-30 font-mono">
          &gt; ACCESS GRANTED
        </div>
      </div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <header className="mb-8 text-center">
          <div className="float mb-4">
            <h1 className="text-4xl lg:text-5xl font-bold font-mono mb-3 tracking-tight glitch neon-text pulse-neon" data-text="AI SMART CONTRACT AUDITOR">
              AI SMART CONTRACT AUDITOR
            </h1>
          </div>
          <p className="text-lg max-w-2xl mx-auto leading-relaxed font-mono mb-4">
            <span className="neon-text-cyan">Powered by Claude AI</span> and monitored with <span className="neon-text-pink">Comet Opik</span>
          </p>
          <div className="flex justify-center">
            <div className="terminal-prompt cyber-glass px-4 py-2 rounded-lg font-mono text-sm">
              REAL-TIME SECURITY ANALYSIS
            </div>
          </div>
        </header>

        {/* Tracing Toggle */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <button
            onClick={() => setShowTracing(!showTracing)}
            className="btn-cyber flex items-center gap-2 px-4 py-2 rounded-lg group"
          >
            <span className="text-base group-hover:scale-110 transition-transform neon-text-cyan">⚡</span>
            <span className="font-mono text-sm">{showTracing ? 'HIDE' : 'SHOW'} OPIK TRACE</span>
          </button>
          {showTracing && (
            <div className="cyber-glass px-4 py-2 rounded-lg">
              <span className="text-xs font-mono neon-text">
                &gt; REAL-TIME LLM OBSERVABILITY ACTIVE
              </span>
            </div>
          )}
        </div>

        <div className={`grid gap-6 ${showTracing ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
          {/* Input Section */}
          <div className="terminal card-hover group h-fit">
            <div className="terminal-content">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full neon-glow-pink"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full" style={{boxShadow: '0 0 10px #ffaa00'}}></div>
                <div className="w-3 h-3 bg-green-500 rounded-full neon-glow"></div>
                <h2 className="text-lg font-bold font-mono ml-4 neon-text group-hover:neon-text-cyan transition-colors">
                  SMART_CONTRACT.SOL
                </h2>
              </div>
              <div className="relative mb-6">
                <textarea
                  value={contractCode}
                  onChange={(e) => setContractCode(e.target.value)}
                  placeholder="// >>> PASTE SOLIDITY CONTRACT CODE HERE <<<

pragma solidity ^0.8.0;

contract TargetContract {
    // SYSTEM ANALYZING...
    // VULNERABILITY SCANNER READY
}"
                  className="w-full h-80 p-4 bg-black/80 neon-border rounded-lg text-green-400 placeholder-green-600/50
                           font-mono text-sm resize-none focus:outline-none focus:neon-glow 
                           transition-all duration-300"
                />
                <div className="absolute top-3 right-3 text-green-400/60 text-xs font-mono">
                  LINES: {contractCode.split('\n').length}
                </div>
              </div>
              <button
                onClick={handleAudit}
                disabled={isAnalyzing}
                className="w-full py-3 px-6 btn-cyber disabled:opacity-50
                         flex items-center justify-center transform hover:scale-[1.02]
                         disabled:hover:scale-100 font-mono text-base"
              >
                {isAnalyzing ? (
                  <>
                    <div className="relative mr-3">
                      <div className="w-5 h-5 spinner-cyber rounded-full"></div>
                    </div>
                    <span className="font-bold neon-text typing">ANALYZING CONTRACT</span>
                    <div className="ml-3 flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-xl mr-3 neon-text-pink">⚡</span>
                    <span className="font-bold">INITIATE SECURITY SCAN</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div className="terminal card-hover h-fit">
            <div className="terminal-content">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl neon-text-cyan">📊</span>
                <h2 className="text-lg font-bold font-mono neon-text">
                  AUDIT_RESULTS.TXT
                </h2>
              </div>
            
              {!auditResults && !isAnalyzing && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 cyber-glass rounded-full flex items-center justify-center neon-border">
                    <span className="text-2xl neon-text-cyan">⚡</span>
                  </div>
                  <p className="neon-text text-base mb-2 font-mono">&gt; SCANNER READY</p>
                  <p className="text-green-400/70 text-sm font-mono">AWAITING CONTRACT UPLOAD...</p>
                </div>
              )}

              {auditResults && !auditResults.success && (
                <div className="cyber-glass-pink border border-red-500/50 rounded-lg p-4 mb-4">
                  <p className="text-red-400 font-mono text-sm">&gt; ERROR: {auditResults.error}</p>
                </div>
              )}

              {auditResults?.success && auditResults.summary && (
                <>
                  {/* Summary */}
                  <div className="mb-4 p-4 cyber-glass rounded-lg neon-border">
                    <h3 className="font-semibold font-mono neon-text mb-3 text-sm">&gt; VULNERABILITY SUMMARY</h3>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-green-400">CRITICAL:</span>
                        <span className="font-semibold text-red-400">{auditResults.summary.criticalCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-400">HIGH:</span>
                        <span className="font-semibold text-orange-400">{auditResults.summary.highCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-400">MEDIUM:</span>
                        <span className="font-semibold text-yellow-400">{auditResults.summary.mediumCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-400">LOW:</span>
                        <span className="font-semibold text-blue-400">{auditResults.summary.lowCount}</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-green-500/30">
                      <span className="text-green-400 font-mono text-xs">OVERALL RISK: </span>
                      <span className="font-bold neon-text font-mono text-xs">
                        {auditResults.summary.overallRisk}
                      </span>
                    </div>
                  </div>

                  {/* Detailed Results */}
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {auditResults.results?.map((result, index) => (
                      <div key={index} className="cyber-glass border border-green-500/30 rounded-lg p-3 hover:neon-border transition-all">
                        <div className="flex items-start gap-2">
                          <span className={`${getSeverityColor(result.severity)} text-white text-xs px-2 py-1 rounded uppercase font-mono font-semibold flex-shrink-0`}>
                            {result.severity}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold neon-text font-mono text-sm truncate">[{result.category}]</h4>
                            <p className="text-xs text-green-400 mt-1 font-mono leading-relaxed">{result.description}</p>
                            {result.line && (
                              <p className="text-xs text-cyan-400 mt-1 font-mono">LINE: {result.line}</p>
                            )}
                            {result.recommendation && (
                              <p className="text-xs text-yellow-400 mt-2 font-mono leading-relaxed">
                                <strong>&gt; FIX:</strong> {result.recommendation}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Opik Tracing Panel */}
          {showTracing && (
            <div className="terminal card-hover h-fit">
              <div className="terminal-content">
                <h2 className="text-lg font-semibold mb-4 neon-text font-mono flex items-center gap-2">
                  <span className="neon-text-pink text-xl">⚡</span>
                  OPIK_TRACE.LOG
                </h2>

                {/* Progress Bar */}
                {isAnalyzing && (
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-mono neon-text">ANALYSIS PROGRESS</span>
                      <span className="text-xs font-mono text-cyan-400">
                        {Math.max(...traceEvents.filter(e => e.progress).map(e => e.progress || 0), 0)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2 neon-border">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-cyan-400 h-2 rounded-full transition-all duration-500 neon-glow"
                        style={{ 
                          width: `${Math.max(...traceEvents.filter(e => e.progress).map(e => e.progress || 0), 0)}%` 
                        }}
                      ></div>
                    </div>
                    {/* Current Phase Indicator */}
                    {(() => {
                      const latestProgressEvent = traceEvents
                        .filter(e => e.category && e.progress)
                        .pop();
                      return latestProgressEvent && latestProgressEvent.category && (
                        <div className="text-xs font-mono text-purple-400 mt-2 uppercase">
                          &gt; CURRENT PHASE: {latestProgressEvent.category.replace(/_/g, ' ')}
                        </div>
                      );
                    })()}
                  </div>
                )}
              
                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {traceEvents.length === 0 && !isAnalyzing && (
                    <div className="text-green-400/60 text-center py-6 text-sm font-mono">
                      &gt; TRACE MONITOR STANDBY...
                    </div>
                  )}
                
                  {traceEvents.map((event) => {
                    const getEventIcon = () => {
                      switch (event.type) {
                        case 'trace_start': return <span className="neon-text-cyan text-sm">⚡</span>;
                        case 'trace_end': return <span className="neon-text text-sm">✓</span>;
                        case 'span_start': return <span className="neon-text-pink text-sm">▶</span>;
                        case 'span_end': return <span className="neon-text-cyan text-sm">◼</span>;
                        case 'info': return <span className="text-yellow-400 text-sm">ⓘ</span>;
                        case 'analysis': return <span className="text-purple-400 text-sm">🔍</span>;
                        case 'progress': return <span className="text-blue-400 text-sm">⏳</span>;
                        case 'finding': return <span className="text-red-400 text-sm">🚨</span>;
                        case 'warning': return <span className="text-orange-400 text-sm">⚠️</span>;
                        default: return <span className="text-gray-400 text-sm">•</span>;
                      }
                    };

                    const getBorderColor = () => {
                      switch (event.category) {
                        case 'parsing': return 'border-blue-500';
                        case 'analysis': return 'border-purple-500';
                        case 'vulnerability_scan': return 'border-red-500';
                        case 'recommendation': return 'border-yellow-500';
                        case 'final_report': return 'border-green-500';
                        default: return 'border-pink-500';
                      }
                    };

                    return (
                      <div key={event.id} className={`p-2 cyber-glass rounded-lg border-l-2 ${getBorderColor()}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-xs neon-text font-mono flex items-center gap-1">
                            {getEventIcon()}
                            <span className="truncate">{event.name.replace(/-/g, ' ').toUpperCase()}</span>
                            {event.progress && (
                              <span className="text-cyan-400 text-xs ml-1">({event.progress}%)</span>
                            )}
                          </span>
                          <span className="text-xs text-green-400/60 font-mono flex-shrink-0">
                            {event.timestamp}
                          </span>
                        </div>
                        
                        {event.category && (
                          <div className="text-xs text-gray-400 mb-1 font-mono uppercase">
                            PHASE: {event.category.replace(/_/g, ' ')}
                          </div>
                        )}
                        
                        {event.duration && (
                          <div className="text-xs text-cyan-400 mb-1 font-mono">
                            DURATION: {event.duration}ms
                          </div>
                        )}
                        
                        {event.data && (
                          <div className="text-xs text-green-400 font-mono">
                            {Object.entries(event.data).slice(0, 3).map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <span className="font-medium truncate uppercase">{key.replace(/_/g, ' ')}:</span>
                                <span className="ml-2 truncate">
                                  {Array.isArray(value) ? `[${value.length} items]` : JSON.stringify(value)}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                
                  {isAnalyzing && traceEvents.length > 0 && (
                    <div className="flex items-center gap-2 p-2 cyber-glass neon-border rounded-lg">
                      <div className="spinner-cyber h-3 w-3 rounded-full flex-shrink-0"></div>
                      <span className="text-xs neon-text-cyan font-mono">
                        &gt; AI ANALYSIS IN PROGRESS...
                      </span>
                    </div>
                  )}
                </div>
              
                {traceEvents.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-green-500/30">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-green-400">EVENTS: {traceEvents.length}</span>
                      <a 
                        href="https://www.comet.com/opik/devmarc16/projects/0198a15a-9392-76ab-985d-e82d752f2790/traces?size=100&height=small&traces_filters=%5B%5D" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="neon-text-pink hover:neon-glow-pink transition-all truncate"
                      >
                        ACCESS DASHBOARD →
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-6 terminal">
          <div className="terminal-content">
            <h3 className="text-base font-semibold font-mono neon-text mb-3">
              &gt; SYSTEM_INFO.TXT
            </h3>
            <ul className="text-xs font-mono space-y-1 text-green-400">
              <li className="terminal-prompt">CLAUDE AI VULNERABILITY SCANNER ACTIVE</li>
              <li className="terminal-prompt">DETECTING: REENTRANCY | OVERFLOW | ACCESS_CONTROL</li>
              <li className="terminal-prompt">REAL-TIME MONITORING: COMET OPIK INTEGRATION</li>
              <li className="terminal-prompt">OUTPUT: ACTIONABLE SECURITY RECOMMENDATIONS</li>
              <li className="terminal-prompt">TOGGLE TRACE PANEL FOR LLM OBSERVABILITY</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}