# HR Workflow Designer

A complete React + React Flow prototype for HR admins to visually create, configure, and test HR workflows (onboarding, approvals, tasks, etc.).

## Features

### Core Functionality

- **Workflow Canvas**: Drag-and-drop canvas built with React Flow v11+
- **Node Types**:
  - Start Node
  - Task Node
  - Approval Node
  - Automated Step Node
  - End Node
- **Node Configuration**: Dynamic forms for each node type with type-specific fields
- **Workflow Validation**: Validates workflow structure (start/end nodes, cycles, connections)
- **Workflow Testing**: Sandbox panel to simulate and test workflows
- **Mock API**: Simple async mock API for automations and simulation

### Node Configuration

- **Start Node**: Title, metadata (key-value pairs)
- **Task Node**: Title, description, assignee, due date, custom fields
- **Approval Node**: Title, approver role, auto-approve threshold
- **Automated Step Node**: Title, action selection, dynamic parameters
- **End Node**: Title, message, summary flag

## Tech Stack

- React 19
- TypeScript
- Vite
- React Flow v11+ (@xyflow/react)
- TailwindCSS
- Mock API (simple async functions)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Project Structure

```
src/
  components/
    Canvas/          # React Flow canvas component
    Nodes/           # Custom node components
    NodeForms/       # Node configuration forms
    Sidebar/         # Draggable node sidebar
    EditingPanel/    # Node editing panel
    Sandbox/         # Workflow testing panel
  hooks/
    useWorkflow.ts   # Main workflow state management hook
  types/
    workflow.ts      # TypeScript type definitions
  api/
    mockApi.ts       # Mock API functions
  utils/
    validation.ts    # Workflow validation logic
```

## Usage

1. **Add Nodes**: Drag nodes from the sidebar onto the canvas, or click to add at center
2. **Connect Nodes**: Click and drag from a node's handle to another node
3. **Edit Nodes**: Click on a node to open the editing panel on the right
4. **Delete Nodes**: Select a node and click "Delete" in the editing panel, or use keyboard delete
5. **Test Workflow**: Click "Test Workflow" button to open the sandbox and simulate execution

## Mock API

The application includes a mock API with the following endpoints:

- `GET /automations` - Returns available automation actions
- `POST /simulate` - Simulates workflow execution

These are implemented as simple async functions in `src/api/mockApi.ts`.

## Validation

The workflow validator checks for:
- Presence of start and end nodes
- Single start node constraint
- Cycle detection
- Isolated nodes
- Connection validation
