import { Tag } from 'antd';

const stateColors: Record<string, string> = {
  ACTIVE: 'green',
  CREATING: 'blue',
  UPDATING: 'blue',
  DELETING: 'orange',
  DELETED: 'default',
  FAILED: 'red',
};

interface Props {
  state: string;
}

function ClusterStatusBadge({ state }: Props) {
  const color = stateColors[state] || 'default';
  return <Tag color={color}>{state}</Tag>;
}

export default ClusterStatusBadge;
