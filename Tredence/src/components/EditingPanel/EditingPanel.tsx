import { memo } from 'react';
import { Node } from '@xyflow/react';
import { WorkflowNodeData } from '../../types/workflow';
import { NodeForm } from '../NodeForms';

interface EditingPanelProps {
  selectedNode: Node<WorkflowNodeData> | null;
  onUpdateNode: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  onDeleteNode: (nodeId: string) => void;
}

export const EditingPanel = memo(function EditingPanel({ selectedNode, onUpdateNode, onDeleteNode }: EditingPanelProps) {
  if (!selectedNode) {
    return (
      <div className="w-96 bg-gradient-to-b from-slate-50 to-white border-l border-slate-200 shadow-xl">
        <div className="p-6 border-b border-slate-200 bg-white">
          <h2 className="text-xl font-bold text-slate-900">Node Properties</h2>
          <p className="text-sm text-slate-500 mt-1">Select a node to configure</p>
        </div>
        <div className="p-6">
          <div className="text-center py-12 animate-fade-in">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No Node Selected</h3>
            <p className="text-sm text-slate-500">Click on any node in the canvas to view and edit its properties</p>
          </div>
        </div>
      </div>
    );
  }

  const getHeaderBg = () => {
    switch (selectedNode.data.type) {
      case 'start':
        return 'bg-gradient-to-r from-emerald-50 to-white';
      case 'task':
        return 'bg-gradient-to-r from-blue-50 to-white';
      case 'approval':
        return 'bg-gradient-to-r from-amber-50 to-white';
      case 'automated':
        return 'bg-gradient-to-r from-purple-50 to-white';
      case 'end':
        return 'bg-gradient-to-r from-rose-50 to-white';
      default:
        return 'bg-white';
    }
  };

  return (
    <div className="w-96 bg-gradient-to-b from-slate-50 to-white border-l border-slate-200 shadow-xl flex flex-col animate-slide-in">
      <div className={`p-6 border-b border-slate-200 ${getHeaderBg()}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-900 mb-1">Node Properties</h2>
            <p className="text-sm text-slate-500 capitalize">{selectedNode.data.type} Node</p>
          </div>
          <button
            onClick={() => onDeleteNode(selectedNode.id)}
            className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 group hover:scale-110 active:scale-95"
            title="Delete node"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
        <div className="mt-4 p-3 bg-white/60 rounded-lg border border-slate-200">
          <div className="text-xs font-medium text-slate-500 mb-1">Node ID</div>
          <div className="text-sm font-mono text-slate-700 break-all">{selectedNode.id}</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        <NodeForm
          data={selectedNode.data}
          onChange={(data) => onUpdateNode(selectedNode.id, data)}
        />
      </div>
    </div>
  );
});
