import { Table, Button, Space, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useClusters, useDeleteCluster } from '../hooks/useClusters';
import ClusterStatusBadge from '../components/ClusterStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatDate, truncateId } from '../utils/formatters';
import type { ClusterSummary } from '../types/cluster';

function ClustersListPage() {
  const navigate = useNavigate();
  const { data: clusters, isLoading } = useClusters();
  const deleteCluster = useDeleteCluster();

  const handleDelete = (id: string) => {
    deleteCluster.mutate(id, {
      onSuccess: () => message.success('Cluster deletion initiated'),
    });
  };

  if (isLoading) return <LoadingSpinner />;

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Status',
      dataIndex: 'lifecycle_state',
      key: 'status',
      render: (state: string) => <ClusterStatusBadge state={state} />,
    },
    {
      title: 'K8s Version',
      dataIndex: 'kubernetes_version',
      key: 'version',
    },
    {
      title: 'VCN',
      dataIndex: 'vcn_id',
      key: 'vcn',
      render: truncateId,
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
      render: (_: unknown, record: ClusterSummary) => (
        <Space>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/clusters/${record.id}`)}
          />
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => navigate(`/clusters/${record.id}/edit`)}
          />
          <Popconfirm
            title="Delete this cluster?"
            description="This action cannot be undone."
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
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>Clusters</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/clusters/create')}
        >
          Create Cluster
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={clusters || []}
        rowKey="id"
        pagination={{ pageSize: 20 }}
      />
    </div>
  );
}

export default ClustersListPage;
