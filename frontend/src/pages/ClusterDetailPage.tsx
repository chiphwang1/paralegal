import { Tabs, Descriptions, Button, Space, Card, message, Row, Col } from 'antd';
import { EditOutlined, DeleteOutlined, DownloadOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { useCluster, useDeleteCluster } from '../hooks/useClusters';
import { useNodePools } from '../hooks/useNodePools';
import { useClusterHealth, useClusterMetrics, useWorkRequests } from '../hooks/useMetrics';
import { clusterApi } from '../api/clusters';
import ClusterStatusBadge from '../components/ClusterStatusBadge';
import NodePoolTable from '../components/NodePoolTable';
import HealthSummary from '../components/HealthSummary';
import MetricsChart from '../components/MetricsChart';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatDate, truncateId } from '../utils/formatters';
import type { WorkRequest } from '../types/monitoring';
import { Table } from 'antd';

function ClusterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: cluster, isLoading } = useCluster(id!);
  const { data: nodePools, isLoading: npLoading } = useNodePools(id);
  const { data: health } = useClusterHealth(id!);
  const { data: metrics } = useClusterMetrics(id!);
  const { data: workRequests } = useWorkRequests(id!);
  const deleteCluster = useDeleteCluster();

  if (isLoading || !cluster) return <LoadingSpinner />;

  const handleDelete = () => {
    deleteCluster.mutate(cluster.id, {
      onSuccess: () => {
        message.success('Cluster deletion initiated');
        navigate('/clusters');
      },
    });
  };

  const handleDownloadKubeconfig = async () => {
    try {
      const content = await clusterApi.getKubeconfig(cluster.id);
      const blob = new Blob([content], { type: 'application/x-yaml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kubeconfig-${cluster.name}.yaml`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      message.error('Failed to download kubeconfig');
    }
  };

  const wrColumns = [
    { title: 'Operation', dataIndex: 'operation_type', key: 'op' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    {
      title: 'Progress',
      dataIndex: 'percent_complete',
      key: 'progress',
      render: (v: number | null) => (v != null ? `${v}%` : '-'),
    },
    { title: 'Accepted', dataIndex: 'time_accepted', key: 'accepted', render: formatDate },
    { title: 'Finished', dataIndex: 'time_finished', key: 'finished', render: formatDate },
  ];

  const items = [
    {
      key: 'overview',
      label: 'Overview',
      children: (
        <Descriptions bordered column={2}>
          <Descriptions.Item label="Name">{cluster.name}</Descriptions.Item>
          <Descriptions.Item label="Status">
            <ClusterStatusBadge state={cluster.lifecycle_state} />
          </Descriptions.Item>
          <Descriptions.Item label="K8s Version">
            {cluster.kubernetes_version || '-'}
          </Descriptions.Item>
          <Descriptions.Item label="Compartment">
            {truncateId(cluster.compartment_id)}
          </Descriptions.Item>
          <Descriptions.Item label="VCN">{truncateId(cluster.vcn_id)}</Descriptions.Item>
          <Descriptions.Item label="Created">{formatDate(cluster.time_created)}</Descriptions.Item>
          {cluster.endpoints && (
            <>
              <Descriptions.Item label="Public Endpoint">
                {cluster.endpoints.public_endpoint || '-'}
              </Descriptions.Item>
              <Descriptions.Item label="Private Endpoint">
                {cluster.endpoints.private_endpoint || '-'}
              </Descriptions.Item>
            </>
          )}
          {cluster.available_kubernetes_upgrades &&
            cluster.available_kubernetes_upgrades.length > 0 && (
              <Descriptions.Item label="Available Upgrades" span={2}>
                {cluster.available_kubernetes_upgrades.join(', ')}
              </Descriptions.Item>
            )}
        </Descriptions>
      ),
    },
    {
      key: 'node-pools',
      label: 'Node Pools',
      children: (
        <NodePoolTable
          nodePools={nodePools || []}
          clusterId={id!}
          loading={npLoading}
        />
      ),
    },
    {
      key: 'monitoring',
      label: 'Monitoring',
      children: (
        <div>
          {health && <HealthSummary health={health} />}
          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            {(metrics || []).map((m) => (
              <Col xs={24} md={12} key={m.metric_name}>
                <MetricsChart title={m.metric_name} dataPoints={m.data_points} />
              </Col>
            ))}
          </Row>
          <Card title="Work Requests" style={{ marginTop: 16 }} size="small">
            <Table<WorkRequest>
              columns={wrColumns}
              dataSource={workRequests || []}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </Card>
        </div>
      ),
    },
    {
      key: 'kubeconfig',
      label: 'Kubeconfig',
      children: (
        <Card>
          <p>Download the kubeconfig file to connect to this cluster with kubectl.</p>
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={handleDownloadKubeconfig}
          >
            Download Kubeconfig
          </Button>
        </Card>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>{cluster.name}</h1>
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => navigate(`/clusters/${cluster.id}/edit`)}
          >
            Edit
          </Button>
          <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
            Delete
          </Button>
        </Space>
      </div>
      <Tabs items={items} />
    </div>
  );
}

export default ClusterDetailPage;
