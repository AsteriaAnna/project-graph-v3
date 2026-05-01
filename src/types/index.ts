export type NodeType = 'project' | 'ability' | 'skill';

export interface NodeData {
  id: string;
  type: NodeType;
  name: string;
  description: string;
  detail: string;
  icon?: string;
  color: string;
  size: number;
}

export interface ConnectionData {
  id: string;
  from: string;
  to: string;
  strength: number;
}

export interface GraphData {
  nodes: NodeData[];
  connections: ConnectionData[];
}