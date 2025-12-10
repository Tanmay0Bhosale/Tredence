import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { ApprovalNodeData } from '../../types/workflow';

interface ApprovalNodeProps {
  data: ApprovalNodeData;
  selected?: boolean;
}

export const ApprovalNode = memo(function ApprovalNode({ data, selected }: ApprovalNodeProps) {
  return (
    <div
      className={`group relative px-5 py-4 rounded-xl border-2 transition-all duration-200 min-w-[180px] transform hover:scale-105 ${
        selected
          ? 'border-amber-500 bg-gradient-to-br from-amber-50 to-yellow-50 shadow-lg shadow-amber-500/20 scale-105'
          : 'border-amber-300 bg-gradient-to-br from-white to-amber-50/50 hover:border-amber-400 hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`font-semibold text-sm truncate ${selected ? 'text-amber-900' : 'text-slate-800'}`}>
            {data.title}
          </div>
          {data.approverRole ? (
            <div className="text-xs text-slate-600 mt-1 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {data.approverRole}
            </div>
          ) : (
            <div className="text-xs text-slate-500 mt-0.5 font-medium">Approval Node</div>
          )}
        </div>
      </div>
      {data.autoApproveThreshold && (
        <div className="mt-2 pt-2 border-t border-amber-200/50">
          <div className="text-xs text-slate-500">
            Auto-approve: {data.autoApproveThreshold} approval{data.autoApproveThreshold !== 1 ? 's' : ''}
          </div>
        </div>
      )}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-4 !h-4 !bg-amber-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-4 !h-4 !bg-amber-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
    </div>
  );
});
