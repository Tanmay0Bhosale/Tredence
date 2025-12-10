import { ApprovalNodeData } from '../../types/workflow';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onChange: (data: Partial<ApprovalNodeData>) => void;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CEO'];

export function ApprovalNodeForm({ data, onChange }: ApprovalNodeFormProps) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-white text-slate-900"
          placeholder="Enter node title"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Approver Role</label>
        <select
          value={data.approverRole}
          onChange={(e) => onChange({ approverRole: e.target.value })}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-white text-slate-900"
        >
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Auto-Approve Threshold</label>
        <input
          type="number"
          value={data.autoApproveThreshold || ''}
          onChange={(e) => onChange({ autoApproveThreshold: parseInt(e.target.value) || undefined })}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-white text-slate-900"
          min="0"
          placeholder="Number of approvals"
        />
        <p className="text-xs text-slate-500 mt-1.5">Number of approvals required for auto-approval</p>
      </div>
    </div>
  );
}
