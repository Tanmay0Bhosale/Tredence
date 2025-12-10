import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { EndNodeData } from '../../types/workflow';

interface EndNodeProps {
  data: EndNodeData;
  selected?: boolean;
}

export const EndNode = memo(function EndNode({ data, selected }: EndNodeProps) {
  return (
    <div
      className={`group relative px-5 py-4 rounded-xl border-2 transition-all duration-200 min-w-[180px] transform hover:scale-105 ${
        selected
          ? 'border-rose-500 bg-gradient-to-br from-rose-50 to-red-50 shadow-lg shadow-rose-500/20 scale-105'
          : 'border-rose-300 bg-gradient-to-br from-white to-rose-50/50 hover:border-rose-400 hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`font-semibold text-sm truncate ${selected ? 'text-rose-900' : 'text-slate-800'}`}>
            {data.title}
          </div>
          {data.message ? (
            <div className="text-xs text-slate-600 mt-1 line-clamp-1">{data.message}</div>
          ) : (
            <div className="text-xs text-slate-500 mt-0.5 font-medium">End Node</div>
          )}
        </div>
      </div>
      {data.summary && (
        <div className="mt-2 pt-2 border-t border-rose-200/50">
          <div className="text-xs text-slate-600 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Summary enabled
          </div>
        </div>
      )}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-4 !h-4 !bg-rose-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
    </div>
  );
});
