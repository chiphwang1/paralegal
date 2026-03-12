import { Form, Input, Select, Button, Card, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { useCluster, useUpdateCluster, useClusterOptions } from '../hooks/useClusters';
import LoadingSpinner from '../components/LoadingSpinner';
import type { ClusterUpdateRequest } from '../types/cluster';

function ClusterEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: cluster, isLoading } = useCluster(id!);
  const updateCluster = useUpdateCluster(id!);
  const { data: options } = useClusterOptions();

  if (isLoading || !cluster) return <LoadingSpinner />;

  const onFinish = (values: ClusterUpdateRequest) => {
    updateCluster.mutate(values, {
      onSuccess: () => {
        message.success('Cluster update initiated');
        navigate(`/clusters/${id}`);
      },
    });
  };

  return (
    <div>
      <h1>Edit Cluster: {cluster.name}</h1>
      <Card style={{ maxWidth: 600 }}>
        <Form
          layout="vertical"
          initialValues={{
            name: cluster.name,
            kubernetes_version: cluster.kubernetes_version,
          }}
          onFinish={onFinish}
        >
          <Form.Item name="name" label="Cluster Name">
            <Input />
          </Form.Item>

          <Form.Item name="kubernetes_version" label="Kubernetes Version">
            <Select>
              {(options?.kubernetes_versions || []).map((v) => (
                <Select.Option key={v} value={v}>
                  {v}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={updateCluster.isPending}>
              Update Cluster
            </Button>
            <Button style={{ marginLeft: 8 }} onClick={() => navigate(`/clusters/${id}`)}>
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default ClusterEditPage;
