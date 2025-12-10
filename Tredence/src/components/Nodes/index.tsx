import { NodeProps } from '@xyflow/react';
import { WorkflowNodeData } from '../../types/workflow';
import { StartNode } from './StartNode';
import { TaskNode } from './TaskNode';
import { ApprovalNode } from './ApprovalNode';
import { AutomatedStepNode } from './AutomatedStepNode';
import { EndNode } from './EndNode';

export function CustomNode(props: NodeProps<WorkflowNodeData>) {
  const { data, selected } = props;

  switch (data.type) {
    case 'start':
      return <StartNode data={data} selected={selected} />;
    case 'task':
      return <TaskNode data={data} selected={selected} />;
    case 'approval':
      return <ApprovalNode data={data} selected={selected} />;
    case 'automated':
      return <AutomatedStepNode data={data} selected={selected} />;
    case 'end':
      return <EndNode data={data} selected={selected} />;
    default:
      return null;
  }
}

