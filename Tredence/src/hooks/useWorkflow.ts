import { useState, useCallback } from 'react';
import { Node, Edge, Connection, addEdge, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange } from '@xyflow/react';
import { WorkflowNodeData, WorkflowNode, WorkflowEdge } from '../types/workflow';

export function useWorkflow() {
  const [nodes, setNodes] = useState<Node<WorkflowNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node<WorkflowNodeData> | null>(null);

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
  }, []);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
  }, []);

  const onConnect = useCallback((params: Connection) => {
    setEdges((eds) => addEdge(params, eds));
  }, []);

  const addNode = useCallback((type: WorkflowNodeData['type'], position: { x: number; y: number }) => {
    const id = `${type}-${Date.now()}`;
    const baseData: Partial<WorkflowNodeData> = {
      id,
      type,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
    };

    let data: WorkflowNodeData;
    switch (type) {
      case 'start':
        data = { ...baseData, type: 'start' } as WorkflowNodeData;
        break;
      case 'task':
        data = { ...baseData, type: 'task' } as WorkflowNodeData;
        break;
      case 'approval':
        data = { ...baseData, type: 'approval', approverRole: 'Manager' } as WorkflowNodeData;
        break;
      case 'automated':
        data = { ...baseData, type: 'automated', action: '' } as WorkflowNodeData;
        break;
      case 'end':
        data = { ...baseData, type: 'end', summary: false } as WorkflowNodeData;
        break;
      default:
        data = baseData as WorkflowNodeData;
    }

    const newNode: Node<WorkflowNodeData> = {
      id,
      type: 'custom',
      position,
      data,
    };

    setNodes((nds) => [...nds, newNode]);
  }, []);

  const updateNode = useCallback((nodeId: string, data: Partial<WorkflowNodeData>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      )
    );
    
    if (selectedNode?.id === nodeId) {
      setSelectedNode((prev) => prev ? { ...prev, data: { ...prev.data, ...data } } : null);
    }
  }, [selectedNode]);

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId));
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null);
    }
  }, [selectedNode]);

  const deleteEdge = useCallback((edgeId: string) => {
    setEdges((eds) => eds.filter((edge) => edge.id !== edgeId));
  }, []);

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node<WorkflowNodeData>) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNode,
    deleteNode,
    deleteEdge,
    onNodeClick,
    onPaneClick,
    setSelectedNode,
  };
}

