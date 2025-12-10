import { Workflow, WorkflowNode, WorkflowEdge } from '../types/workflow';

export interface ValidationError {
  type: 'error' | 'warning';
  message: string;
  nodeId?: string;
}

export function validateWorkflow(workflow: Workflow): ValidationError[] {
  const errors: ValidationError[] = [];

  // Check for start node
  const startNodes = workflow.nodes.filter(n => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push({ type: 'error', message: 'Workflow must have at least one Start node' });
  } else if (startNodes.length > 1) {
    errors.push({ type: 'error', message: 'Workflow can only have one Start node' });
  }

  // Check for end node
  const endNodes = workflow.nodes.filter(n => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push({ type: 'error', message: 'Workflow must have at least one End node' });
  }

  // Check for isolated nodes
  const connectedNodes = new Set<string>();
  workflow.edges.forEach(edge => {
    connectedNodes.add(edge.source);
    connectedNodes.add(edge.target);
  });

  workflow.nodes.forEach(node => {
    if (!connectedNodes.has(node.id) && node.type !== 'start' && node.type !== 'end') {
      errors.push({
        type: 'warning',
        message: `Node "${node.data.title}" is not connected`,
        nodeId: node.id,
      });
    }
  });

  // Check for cycles
  const visited = new Set<string>();
  const recStack = new Set<string>();

  function hasCycle(nodeId: string): boolean {
    if (recStack.has(nodeId)) return true;
    if (visited.has(nodeId)) return false;

    visited.add(nodeId);
    recStack.add(nodeId);

    const outgoingEdges = workflow.edges.filter(e => e.source === nodeId);
    for (const edge of outgoingEdges) {
      if (hasCycle(edge.target)) return true;
    }

    recStack.delete(nodeId);
    return false;
  }

  for (const node of workflow.nodes) {
    if (!visited.has(node.id) && hasCycle(node.id)) {
      errors.push({ type: 'error', message: 'Workflow contains cycles' });
      break;
    }
  }

  // Check start node connections
  if (startNodes.length === 1) {
    const startNode = startNodes[0];
    const hasOutgoing = workflow.edges.some(e => e.source === startNode.id);
    if (!hasOutgoing) {
      errors.push({
        type: 'warning',
        message: 'Start node should have outgoing connections',
        nodeId: startNode.id,
      });
    }
  }

  return errors;
}

