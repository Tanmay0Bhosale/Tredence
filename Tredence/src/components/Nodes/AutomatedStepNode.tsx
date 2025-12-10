import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { AutomatedStepNodeData } from '../../types/workflow';

interface AutomatedStepNodeProps {
  data: AutomatedStepNodeData;
  selected?: boolean;
}

export const AutomatedStepNode = memo(function AutomatedStepNode({ data, selected }: AutomatedStepNodeProps) {
  return (
    <div
      className={`group relative px-5 py-4 rounded-xl border-2 transition-all duration-200 min-w-[180px] transform hover:scale-105 ${
        selected
          ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-violet-50 shadow-lg shadow-purple-500/20 scale-105'
          : 'border-purple-300 bg-gradient-to-br from-white to-purple-50/50 hover:border-purple-400 hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`font-semibold text-sm truncate ${selected ? 'text-purple-900' : 'text-slate-800'}`}>
            {data.title}
          </div>
          {data.action ? (
            <div className="text-xs text-slate-600 mt-1 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {data.action}
            </div>
          ) : (
            <div className="text-xs text-slate-500 mt-0.5 font-medium">Automated Step</div>
          )}
        </div>
      </div>
      {data.params && Object.keys(data.params).length > 0 && (
        <div className="mt-2 pt-2 border-t border-purple-200/50">
          <div className="text-xs text-slate-500">
            {Object.keys(data.params).length} parameter{Object.keys(data.params).length !== 1 ? 's' : ''}
          </div>
        </div>
      )}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-4 !h-4 !bg-purple-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-4 !h-4 !bg-purple-500 !border-2 !border-white hover:!scale-125 transition-transform"
      />
    </div>
  );
});
