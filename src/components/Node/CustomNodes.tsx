import { Handle, Position } from 'reactflow';
import { NodeData } from '../../types';

interface CustomNodeProps {
  data: NodeData;
}

export function ProjectNode({ data }: CustomNodeProps) {
  return (
    <div
      className="rounded-lg shadow-lg border-2 p-4 min-w-36"
      style={{ borderColor: data.color, backgroundColor: `${data.color}10` }}
    >
      <Handle type="target" position={Position.Left} className="!bg-gray-400" />
      <div className="flex items-center gap-2 mb-1">
        <span className="text-2xl">{data.icon || '📦'}</span>
        <span className="font-semibold text-gray-800">{data.name}</span>
      </div>
      <p className="text-xs text-gray-500">{data.description}</p>
      <Handle type="source" position={Position.Right} className="!bg-gray-400" />
    </div>
  );
}

export function AbilityNode({ data }: CustomNodeProps) {
  return (
    <div
      className="rounded-lg shadow-lg border-2 p-3 min-w-32"
      style={{ borderColor: data.color, backgroundColor: `${data.color}10` }}
    >
      <Handle type="target" position={Position.Left} className="!bg-gray-400" />
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xl">{data.icon || '⚡'}</span>
        <span className="font-medium text-gray-800">{data.name}</span>
      </div>
      <p className="text-xs text-gray-500">{data.description}</p>
      <Handle type="source" position={Position.Right} className="!bg-gray-400" />
    </div>
  );
}

export function SkillNode({ data }: CustomNodeProps) {
  return (
    <div
      className="rounded-lg shadow-md border-2 p-2 min-w-28"
      style={{ borderColor: data.color, backgroundColor: `${data.color}10` }}
    >
      <Handle type="target" position={Position.Left} className="!bg-gray-400" />
      <div className="flex items-center gap-1.5 mb-0.5">
        <span className="text-lg">{data.icon || '✨'}</span>
        <span className="text-sm font-medium text-gray-800">{data.name}</span>
      </div>
      <p className="text-[10px] text-gray-500">{data.description}</p>
      <Handle type="source" position={Position.Right} className="!bg-gray-400" />
    </div>
  );
}
