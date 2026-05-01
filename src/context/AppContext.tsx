import { createContext, useContext, useReducer, ReactNode } from 'react';
import { NodeData, ConnectionData } from '../types';
import { getLogger } from '../utils/logger';

const logger = getLogger('AppContext');

interface AppState {
  nodes: NodeData[];
  connections: ConnectionData[];
  selectedNodeId: string | null;
}

type AppAction =
  | { type: 'LOAD_DATA'; payload: { nodes: NodeData[]; connections: ConnectionData[] } }
  | { type: 'SELECT_NODE'; payload: string | null };

const initialState: AppState = {
  nodes: [],
  connections: [],
  selectedNodeId: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD_DATA':
      logger.info('Loading graph data', { 
        node_count: action.payload.nodes.length, 
        connection_count: action.payload.connections.length 
      });
      return {
        ...state,
        nodes: action.payload.nodes,
        connections: action.payload.connections,
      };
    case 'SELECT_NODE':
      if (action.payload) {
        logger.info('Node selected', { node_id: action.payload });
      } else {
        logger.info('Node selection cleared');
      }
      return {
        ...state,
        selectedNodeId: action.payload,
      };
    default:
      const unknownAction = action as { type: string };
      logger.warn('Unknown action type', { action_type: unknownAction.type });
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  selectedNode: NodeData | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  logger.info('AppProvider initializing');
  const [state, dispatch] = useReducer(appReducer, initialState);

  const selectedNode = state.nodes.find((node) => node.id === state.selectedNodeId);

  logger.debug('AppProvider state updated', { 
    has_nodes: state.nodes.length > 0, 
    has_selected_node: !!state.selectedNodeId 
  });

  return (
    <AppContext.Provider value={{ state, dispatch, selectedNode }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    const error = new Error('useApp must be used within AppProvider');
    logger.error('useApp called outside AppProvider', {}, error);
    throw error;
  }
  return context;
}
