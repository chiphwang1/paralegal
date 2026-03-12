import { Row, Col, Card, Statistic, Table, Button } from 'antd';
import { ClusterOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useClusters } from '../hooks/useClusters';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatDate } from '../utils/formatters';

const STATE_COLORS: Record<string, string> = {
  ACTIVE: '#52c41a',
  CREATING: '#1890ff',
  UPDATING: '#1890ff',
  DELETING: '#fa8c16',
  FAILED: '#ff4d4f',
  DELETED: '#d9d9d9',
};

function DashboardPage() {
  const navigate = useNavigate();
  const { data: clusters, isLoading } = useClusters();

  if (isLoading) return <LoadingSpinner />;

  const clusterList = clusters || [];
  const totalClusters = clusterList.length;
  const activeClusters = clusterList.filter((c) => c.lifecycle_state === 'ACTIVE').length;

  const stateCounts: Record<string, number> = {};
  clusterList.forEach((c) => {
    stateCounts[c.lifecycle_state] = (stateCounts[c.lifecycle_state] || 0) + 1;
  });
  const pieData = Object.entries(stateCounts).map(([name, value]) => ({ name, value }));

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Status', dataIndex: 'lifecycle_state', key: 'status' },
    { title: 'K8s Version', dataIndex: 'kubernetes_version', key: 'version' },
    {
      title: 'Created',
      dataIndex: 'time_created',
      key: 'created',
      render: formatDate,
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Dashboard</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/clusters/create')}
        >
          Create Cluster
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8}>
          <Card>
            <Statistic
              title="Total Clusters"
              value={totalClusters}
              prefix={<ClusterOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card>
            <Statistic
              title="Active Clusters"
              value={activeClusters}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card title="Cluster Status" size="small">
            {pieData.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 16, color: '#999' }}>
                No clusters
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={120}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={50}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {pieData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={STATE_COLORS[entry.name] || '#d9d9d9'}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>
        </Col>
      </Row>

      <Card title="Clusters" style={{ marginTop: 24 }}>
        <Table
          columns={columns}
          dataSource={clusterList}
          rowKey="id"
          pagination={false}
          onRow={(record) => ({
            onClick: () => navigate(`/clusters/${record.id}`),
            style: { cursor: 'pointer' },
          })}
        />
      </Card>
    </div>
  );
}

export default DashboardPage;
