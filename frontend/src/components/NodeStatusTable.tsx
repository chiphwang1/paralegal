import { Table } from 'antd';
import type { Node } from '../types/nodePool';
import ClusterStatusBadge from './ClusterStatusBadge';

interface Props {
  nodes: Node[];
  loading?: boolean;
}

function NodeStatusTable({ nodes, loading }: Props) {
  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    {
      title: 'Status',
      dataIndex: 'lifecycle_state',
      key: 'status',
      render: (state: string | null) =>
        state ? <ClusterStatusBadge state={state} /> : '-',
    },
    { title: 'Private IP', dataIndex: 'private_ip', key: 'private_ip' },
    { title: 'Public IP', dataIndex: 'public_ip', key: 'public_ip', render: (v: string | null) => v || '-' },
    { title: 'AD', dataIndex: 'availability_domain', key: 'ad' },
    { title: 'Fault Domain', dataIndex: 'fault_domain', key: 'fd' },
  ];

  return (
    <Table
      columns={columns}
      dataSource={nodes}
      rowKey="id"
      loading={loading}
      pagination={false}
      size="small"
    />
  );
}

export default NodeStatusTable;
