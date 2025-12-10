import { EndNodeData } from '../../types/workflow';

interface EndNodeFormProps {
  data: EndNodeData;
  onChange: (data: Partial<EndNodeData>) => void;
}

export function EndNodeForm({ data, onChange }: EndNodeFormProps) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all bg-white text-slate-900"
          placeholder="Enter node title"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
        <textarea
          value={data.message || ''}
          onChange={(e) => onChange({ message: e.target.value })}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all bg-white text-slate-900 resize-none"
          rows={3}
          placeholder="Enter completion message"
        />
      </div>
      <div>
        <label className="flex items-center gap-3 p-4 border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
          <input
            type="checkbox"
            checked={data.summary || false}
            onChange={(e) => onChange({ summary: e.target.checked })}
            className="w-5 h-5 text-rose-500 border-slate-300 rounded focus:ring-2 focus:ring-rose-500"
          />
          <div>
            <span className="text-sm font-semibold text-slate-700">Show Summary</span>
            <p className="text-xs text-slate-500 mt-0.5">Display workflow summary upon completion</p>
          </div>
        </label>
      </div>
    </div>
  );
}
