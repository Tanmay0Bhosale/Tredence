import { useState, useEffect } from 'react';
import { AutomatedStepNodeData } from '../../types/workflow';
import { Automation, fetchAutomations } from '../../api/mockApi';

interface AutomatedStepNodeFormProps {
  data: AutomatedStepNodeData;
  onChange: (data: Partial<AutomatedStepNodeData>) => void;
}

export function AutomatedStepNodeForm({ data, onChange }: AutomatedStepNodeFormProps) {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAutomations().then((auto) => {
      setAutomations(auto);
      setLoading(false);
    });
  }, []);

  const selectedAutomation = automations.find((a) => a.id === data.action);

  const handleActionChange = (actionId: string) => {
    const automation = automations.find((a) => a.id === actionId);
    const params: Record<string, string> = {};
    if (automation) {
      automation.params.forEach((param) => {
        params[param] = data.params?.[param] || '';
      });
    }
    onChange({ action: actionId, params });
  };

  const handleParamChange = (paramName: string, value: string) => {
    onChange({
      params: { ...data.params, [paramName]: value },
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
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white text-slate-900"
          placeholder="Enter node title"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Action</label>
        {loading ? (
          <div className="px-4 py-2.5 border border-slate-300 rounded-lg bg-slate-50 text-slate-500 text-sm">Loading actions...</div>
        ) : (
          <select
            value={data.action || ''}
            onChange={(e) => handleActionChange(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white text-slate-900"
          >
            <option value="">Select an action</option>
            {automations.map((automation) => (
              <option key={automation.id} value={automation.id}>
                {automation.label}
              </option>
            ))}
          </select>
        )}
      </div>
      {selectedAutomation && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Parameters</label>
          <div className="space-y-2">
            {selectedAutomation.params.map((param) => (
              <div key={param}>
                <label className="block text-xs text-slate-600 mb-1 capitalize">{param}</label>
                <input
                  type="text"
                  placeholder={`Enter ${param}`}
                  value={data.params?.[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white text-slate-900 text-sm"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
