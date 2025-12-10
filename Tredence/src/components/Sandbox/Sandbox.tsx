import { useState, memo } from 'react';
import { Node, Edge } from '@xyflow/react';
import { WorkflowNodeData, SimulationResult } from '../../types/workflow';
import { simulateWorkflow } from '../../api/mockApi';
import { validateWorkflow } from '../../utils/validation';

interface SandboxProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  isOpen: boolean;
  onClose: () => void;
}

export const Sandbox = memo(function Sandbox({ nodes, edges, isOpen, onClose }: SandboxProps) {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSimulate = async () => {
    setLoading(true);
    setResult(null);

    // Convert React Flow nodes/edges to workflow format
    const workflow = {
      nodes: nodes.map((node) => ({
        id: node.id,
        type: node.data.type,
        position: node.position,
        data: node.data,
      })),
      edges: edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
      })),
    };

    // Validate first
    const validationErrors = validateWorkflow(workflow);
    const errors = validationErrors.filter((e) => e.type === 'error').map((e) => e.message);

    if (errors.length > 0) {
      setResult({ success: false, steps: [], errors });
      setLoading(false);
      return;
    }

    // Simulate
    const simulationResult = await simulateWorkflow(workflow);
    setResult(simulationResult);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black flex items-center justify-center z-[9999] p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
      }}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-5xl flex flex-col border-2 border-slate-300 animate-slide-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ 
          maxHeight: '90vh',
          backgroundColor: 'white',
        }}
      >
        <div className="flex justify-between items-center p-4 border-b-2 border-slate-300 bg-white flex-shrink-0">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Workflow Sandbox</h2>
            <p className="text-xs text-slate-600 mt-0.5">Test and validate your workflow execution</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-600 hover:bg-slate-200 rounded transition-all duration-200"
            title="Close"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 flex-1 overflow-hidden bg-white flex flex-col" style={{ minHeight: 0 }}>
          <div className="mb-3 flex-shrink-0">
            <button
              onClick={handleSimulate}
              disabled={loading || nodes.length === 0}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Running...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Run Simulation
                </>
              )}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-2" style={{ minHeight: 0 }}>
            {result && (
              <div className="space-y-3 animate-fade-in">
                <div
                  className={`p-3 rounded-lg border-2 ${
                    result.success
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-red-50 border-red-300'
                  }`}
                  style={{ backgroundColor: result.success ? '#ecfdf5' : '#fef2f2' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {result.success ? (
                      <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-sm font-bold ${result.success ? 'text-emerald-900' : 'text-red-900'}`}>
                        {result.success ? 'Simulation Successful' : 'Simulation Failed'}
                      </h3>
                      <p className={`text-xs ${result.success ? 'text-emerald-700' : 'text-red-700'} mt-0.5`}>
                        {result.success ? 'Workflow executed successfully' : 'Workflow validation failed'}
                      </p>
                    </div>
                  </div>
                  {result.errors && result.errors.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-red-300">
                      <h4 className="font-semibold text-red-900 mb-1 text-xs">Errors:</h4>
                      <ul className="space-y-1">
                        {result.errors.map((error, index) => (
                          <li key={index} className="flex items-start gap-1.5 text-xs text-red-800">
                            <span className="text-red-500 mt-0.5 flex-shrink-0">•</span>
                            <span className="break-words">{error}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {result.steps.length > 0 && (
                  <div className="animate-fade-in">
                    <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Execution Log ({result.steps.length} steps)
                    </h3>
                    <div className="bg-slate-50 rounded-lg border border-slate-200 p-2 space-y-1.5 max-h-[calc(90vh-280px)] overflow-y-auto">
                      {result.steps.map((step, index) => (
                        <div
                          key={step.step}
                          className="p-2 bg-white rounded border border-slate-200 hover:border-slate-300 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                              {step.step}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-slate-900 text-xs capitalize">
                                  {step.nodeType}
                                </span>
                                <span className="text-xs text-slate-600 truncate">{step.message}</span>
                              </div>
                              <div className="text-xs text-slate-400 font-mono truncate mt-0.5">{step.nodeId}</div>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-semibold flex-shrink-0 ${
                                step.status === 'completed'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : step.status === 'failed'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {step.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {!result && !loading && (
              <div className="text-center py-6 animate-fade-in">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-slate-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">Ready to Test</h3>
                <p className="text-xs text-slate-500">Click "Run Simulation" to test your workflow</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
