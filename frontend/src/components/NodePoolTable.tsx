import { Table, Button, Space, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { NodePool } from '../types/nodePool';
import { useDeleteNodePool } from '../hooks/useNodePools';
import ClusterStatusBadge from './ClusterStatusBadge';
import { formatDate } from '../utils/formatters';

interface Props {
  nodePools: NodePool[];
  clusterId: string;
  loading?: boolean;
}

function NodePoolTable({ nodePools, clusterId, loading }: Props) {
  const navigate = useNavigate();
  const deleteNodePool = useDeleteNodePool();

  const handleDelete = (id: string) => {
    deleteNodePool.mutate(id, {
      onSuccess: () => message.success('Node pool deletion initiated'),
    });
  };

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    {
      title: 'Status',
      dataIndex: 'lifecycle_state',
      key: 'status',
      render: (state: string) => <ClusterStatusBadge state={state} />,
    },
    { title: 'Shape', dataIndex: 'node_shape', key: 'shape' },
    { title: 'Size', dataIndex: 'size', key: 'size' },
    {
      title: 'K8s Version',
      dataIndex: 'kubernetes_version',
      key: 'version',
    },
    {
      title: 'Created',
      dataIndex: 'time_created',
      key: 'created',
      render: formatDate,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: NodePool) => (
        <Space>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => navigate(`/node-pools/${record.id}/edit`)}
          />
          <Popconfirm
            title="Delete this node pool?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, textAlign: 'right' }}>
        <Button
          type="primary"
          onClick={() => navigate(`/clusters/${clusterId}/node-pools/create`)}
        >
          Add Node Pool
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={nodePools}
        rowKey="id"
        loading={loading}
        pagination={false}
      />
    </div>
  );
}

export default NodePoolTable;
