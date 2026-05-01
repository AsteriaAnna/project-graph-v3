import { useApp } from '../../context/AppContext';
import { getLogger } from '../../utils/logger';

const logger = getLogger('DetailPanel');

export function DetailPanel() {
  const { selectedNode } = useApp();

  if (!selectedNode) {
    logger.debug('DetailPanel rendering: no node selected');
    return (
      <div className="w-96 bg-white border-l border-gray-200 p-6 flex items-center justify-center">
        <p className="text-gray-400 text-sm">点击节点查看详情</p>
      </div>
    );
  }

  logger.info('DetailPanel rendering: node selected', {
    node_id: selectedNode.id,
    node_type: selectedNode.type,
    node_name: selectedNode.name
  });

  return (
    <div className="w-96 bg-white border-l border-gray-200 p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-4xl">{selectedNode.icon || '📄'}</span>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{selectedNode.name}</h2>
          <span
            className="inline-block px-2 py-1 rounded text-xs font-semibold text-white"
            style={{ backgroundColor: selectedNode.color }}
          >
            {selectedNode.type === 'project' ? '项目' : selectedNode.type === 'ability' ? '能力' : '技能'}
          </span>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-2">简介</h3>
          <p className="text-gray-700">{selectedNode.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-2">详情</h3>
          <p className="text-gray-700 leading-relaxed">{selectedNode.detail}</p>
        </div>
      </div>
    </div>
  );
}
