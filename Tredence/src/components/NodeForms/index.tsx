import { WorkflowNodeData } from '../../types/workflow';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';

interface NodeFormProps {
  data: WorkflowNodeData;
  onChange: (data: Partial<WorkflowNodeData>) => void;
}

export function NodeForm({ data, onChange }: NodeFormProps) {
  switch (data.type) {
    case 'start':
      return <StartNodeForm data={data} onChange={onChange} />;
    case 'task':
      return <TaskNodeForm data={data} onChange={onChange} />;
    case 'approval':
      return <ApprovalNodeForm data={data} onChange={onChange} />;
    case 'automated':
      return <AutomatedStepNodeForm data={data} onChange={onChange} />;
    case 'end':
      return <EndNodeForm data={data} onChange={onChange} />;
    default:
      return <div>Unknown node type</div>;
  }
}

