import { useState } from 'react';
import { StartNodeData } from '../../types/workflow';

interface StartNodeFormProps {
  data: StartNodeData;
  onChange: (data: Partial<StartNodeData>) => void;
}

export function StartNodeForm({ data, onChange }: StartNodeFormProps) {
  const [metadata, setMetadata] = useState<Array<{ key: string; value: string }>>(
    Object.entries(data.metadata || {}).map(([k, v]) => ({ key: k, value: v }))
  );

  const handleMetadataChange = (index: number, field: 'key' | 'value', value: string) => {
    const newMetadata = [...metadata];
    newMetadata[index] = { ...newMetadata[index], [field]: value };
    setMetadata(newMetadata);
    onChange({
      metadata: Object.fromEntries(newMetadata.filter(m => m.key && m.value).map(m => [m.key, m.value])),
    });
  };

  const addMetadata = () => {
    setMetadata([...metadata, { key: '', value: '' }]);
  };

  const removeMetadata = (index: number) => {
    const newMetadata = metadata.filter((_, i) => i !== index);
    setMetadata(newMetadata);
    onChange({
      metadata: Object.fromEntries(newMetadata.filter(m => m.key && m.value).map(m => [m.key, m.value])),
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white text-slate-900"
          placeholder="Enter node title"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Metadata</label>
        <div className="space-y-2">
          {metadata.map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                placeholder="Key"
                value={item.key}
                onChange={(e) => handleMetadataChange(index, 'key', e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white text-slate-900 text-sm"
              />
              <input
                type="text"
                placeholder="Value"
                value={item.value}
                onChange={(e) => handleMetadataChange(index, 'value', e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white text-slate-900 text-sm"
              />
              <button
                onClick={() => removeMetadata(index)}
                className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors flex-shrink-0"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addMetadata}
          className="mt-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Metadata
        </button>
      </div>
    </div>
  );
}
