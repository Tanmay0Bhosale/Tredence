import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { StartNodeData } from '../../types/workflow';

interface StartNodeProps {
  data: StartNodeData;
  selected?: boolean;
}

export const StartNode = memo(function StartNode({ data, selected }: StartNodeProps) {
  return (
    <div
      className={`group relative px-5 py-4 rounded-xl border-2 transition-all duration-200 min-w-[180px] transform hover:scale-105 ${
        selected
          ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-green-50 shadow-lg shadow-emerald-500/20 scale-105'
          : 'border-emerald-300 bg-gradient-to-br from-white to-emerald-50/50 hover:border-emerald-400 hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`font-semibold text-sm truncate ${selected ? 'text-emerald-900' : 'text-slate-800'}`}>
            {data.title}
          </div>
          <div className="text-xs text-slate-500 mt-0.5 font-medium">Start Node</div>
        </div>
      </div>
      {data.metadata && Object.keys(data.metadata).length > 0 && (
        <div className="mt-2 pt-2 border-t border-emerald-200/50">
          <div className="text-xs text-slate-500">
            {Object.keys(data.metadata).length} metadata field{Object.keys(data.metadata).length !== 1 ? 's' : ''}
          </div>
        </div>
      )}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-4 !h-4 !bg-emerald-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
    </div>
  );
});
