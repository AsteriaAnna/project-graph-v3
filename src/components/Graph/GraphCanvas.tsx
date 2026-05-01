import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ProjectNode, AbilityNode, SkillNode } from '../Node/CustomNodes';
import { graphData } from '../../data/graph-data';
import { getLogger } from '../../utils/logger';

const logger = getLogger('GraphCanvas');

const nodeTypes = {
  project: ProjectNode,
  ability: AbilityNode,
  skill: SkillNode,
};

export function GraphCanvas() {
  const { state, dispatch } = useApp();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    logger.info('==> Loading graph data into state');
    const start = performance.now();
    
    dispatch({
      type: 'LOAD_DATA',
      payload: graphData,
    });
    
    const duration = Math.round(performance.now() - start);
    logger.info('<== Graph data loaded', { duration_ms: duration });
  }, [dispatch]);

  useEffect(() => {
    if (state.nodes.length === 0) return;
    
    logger.debug('Converting data to ReactFlow format', { 
      node_count: state.nodes.length, 
      connection_count: state.connections.length 
    });
    
    const start = performance.now();
    
    const rfNodes: Node[] = state.nodes.map((node) => {
      const x = node.type === 'project' ? 80 : node.type === 'ability' ? 380 : 680;
      const y = 100 + state.nodes.filter((n, i) => n.type === node.type && i < state.nodes.indexOf(node)).length * 130;

      return {
        id: node.id,
        type: node.type,
        position: { x, y },
        data: node,
      };
    });

    const rfEdges: Edge[] = state.connections.map((conn) => ({
      id: conn.id,
      source: conn.from,
      target: conn.to,
      animated: true,
    }));

    setNodes(rfNodes);
    setEdges(rfEdges);
    
    const duration = Math.round(performance.now() - start);
    logger.debug('ReactFlow nodes and edges set', { 
      node_count: rfNodes.length, 
      edge_count: rfEdges.length,
      duration_ms: duration 
    });
  }, [state.nodes, state.connections, setNodes, setEdges]);

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    logger.info('Node clicked', { 
      node_id: node.id, 
      node_type: node.data.type, 
      node_name: node.data.name 
    });
    dispatch({ type: 'SELECT_NODE', payload: node.id });
  };

  logger.debug('GraphCanvas rendering', { 
    has_nodes: nodes.length > 0, 
    has_edges: edges.length > 0 
  });

  return (
    <div className="flex-1 relative">
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-md">
        <h1 className="text-xl font-bold text-gray-800">deeply</h1>
        <p className="text-sm text-gray-500">个人简历知识图谱</p>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}
