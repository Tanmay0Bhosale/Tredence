import { Automation, SimulationResult, Workflow } from '../types/workflow';

// Mock automations data
export const mockAutomations: Automation[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'create_ticket', label: 'Create Ticket', params: ['title', 'description', 'priority'] },
  { id: 'notify_slack', label: 'Notify Slack', params: ['channel', 'message'] },
  { id: 'update_hrms', label: 'Update HRMS', params: ['field', 'value'] },
];

// Simulate workflow execution
export async function simulateWorkflow(workflow: Workflow): Promise<SimulationResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const errors: string[] = [];
  const steps: SimulationResult['steps'] = [];

  // Validation
  const startNodes = workflow.nodes.filter(n => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push('Workflow must have at least one Start node');
  }
  if (startNodes.length > 1) {
    errors.push('Workflow can only have one Start node');
  }

  const endNodes = workflow.nodes.filter(n => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push('Workflow must have at least one End node');
  }

  // Check for cycles (simple check)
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
      errors.push('Workflow contains cycles');
      break;
    }
  }

  if (errors.length > 0) {
    return { success: false, steps: [], errors };
  }

  // Simulate execution
  const startNode = startNodes[0];
  if (!startNode) {
    return { success: false, steps: [], errors: ['No start node found'] };
  }

  const executionOrder: string[] = [];
  const processed = new Set<string>();
  
  function processNode(nodeId: string) {
    if (processed.has(nodeId)) return;
    processed.add(nodeId);
    executionOrder.push(nodeId);
    
    const outgoingEdges = workflow.edges.filter(e => e.source === nodeId);
    for (const edge of outgoingEdges) {
      processNode(edge.target);
    }
  }

  processNode(startNode.id);

  // Generate simulation steps
  let stepNumber = 1;
  for (const nodeId of executionOrder) {
    const node = workflow.nodes.find(n => n.id === nodeId);
    if (!node) continue;

    steps.push({
      step: stepNumber++,
      nodeId: node.id,
      nodeType: node.type,
      status: 'completed',
      message: `Executed ${node.data.title}`,
      timestamp: new Date().toISOString(),
    });
  }

  return { success: true, steps, errors: [] };
}

// Fetch automations
export async function fetchAutomations(): Promise<Automation[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockAutomations;
}

