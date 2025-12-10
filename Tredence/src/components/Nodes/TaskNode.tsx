import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { TaskNodeData } from '../../types/workflow';

interface TaskNodeProps {
  data: TaskNodeData;
  selected?: boolean;
}

export const TaskNode = memo(function TaskNode({ data, selected }: TaskNodeProps) {
  return (
    <div
      className={`group relative px-5 py-4 rounded-xl border-2 transition-all duration-200 min-w-[180px] transform hover:scale-105 ${
        selected
          ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg shadow-blue-500/20 scale-105'
          : 'border-blue-300 bg-gradient-to-br from-white to-blue-50/50 hover:border-blue-400 hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`font-semibold text-sm truncate ${selected ? 'text-blue-900' : 'text-slate-800'}`}>
            {data.title}
          </div>
          {data.assignee ? (
            <div className="text-xs text-slate-600 mt-1 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {data.assignee}
            </div>
          ) : (
            <div className="text-xs text-slate-500 mt-0.5 font-medium">Task Node</div>
          )}
        </div>
      </div>
      {(data.dueDate || data.description) && (
        <div className="mt-2 pt-2 border-t border-blue-200/50 space-y-1">
          {data.dueDate && (
            <div className="text-xs text-slate-600 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Due: {new Date(data.dueDate).toLocaleDateString()}
            </div>
          )}
          {data.description && (
            <div className="text-xs text-slate-500 line-clamp-1">{data.description}</div>
          )}
        </div>
      )}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-4 !h-4 !bg-blue-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-4 !h-4 !bg-blue-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
    </div>
  );
});
