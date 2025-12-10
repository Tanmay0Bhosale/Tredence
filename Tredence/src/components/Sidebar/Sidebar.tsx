import { useCallback, memo } from 'react';
import { NodeType } from '../../types/workflow';

interface SidebarProps {
  onAddNode: (type: NodeType) => void;
}

const NODE_TYPES: Array<{
  type: NodeType;
  label: string;
  description: string;
  gradient: string;
  icon: JSX.Element;
}> = [
  {
    type: 'start',
    label: 'Start',
    description: 'Workflow entry point',
    gradient: 'from-emerald-500 to-green-600',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    ),
  },
  {
    type: 'task',
    label: 'Task',
    description: 'Assign work to users',
    gradient: 'from-blue-500 to-indigo-600',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    type: 'approval',
    label: 'Approval',
    description: 'Require approval step',
    gradient: 'from-amber-500 to-orange-600',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    type: 'automated',
    label: 'Automated',
    description: 'Run automated action',
    gradient: 'from-purple-500 to-violet-600',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    type: 'end',
    label: 'End',
    description: 'Workflow completion',
    gradient: 'from-rose-500 to-red-600',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
];

export const Sidebar = memo(function Sidebar({ onAddNode }: SidebarProps) {
  const handleDragStart = useCallback((event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  return (
    <div className="w-72 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 shadow-xl flex flex-col h-full">
      <div className="p-6 border-b border-slate-700 flex-shrink-0">
        <h2 className="text-xl font-bold text-white mb-1">Node Palette</h2>
        <p className="text-sm text-slate-400">Drag or click to add nodes</p>
      </div>
      <div className="p-4 space-y-3 overflow-y-auto flex-1">
        {NODE_TYPES.map(({ type, label, description, gradient, icon }) => (
          <div
            key={type}
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            onClick={() => onAddNode(type)}
            className="group relative bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-lg p-4 cursor-move transition-all duration-200 hover:border-slate-600 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transform"
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-all group-hover:scale-110`}>
                {icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white text-sm mb-0.5">{label}</div>
                <div className="text-xs text-slate-400">{description}</div>
              </div>
              <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 bg-slate-800/80 border-t border-slate-700 flex-shrink-0">
        <div className="text-xs text-slate-400 space-y-1">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
            <span>Drag to canvas</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
            <span>Click to add at center</span>
          </div>
        </div>
      </div>
    </div>
  );
});
