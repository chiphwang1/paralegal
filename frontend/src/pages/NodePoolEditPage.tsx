import { Form, Input, InputNumber, Select, Button, Card, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { useNodePool, useUpdateNodePool, useNodePoolOptions } from '../hooks/useNodePools';
import { useClusterOptions } from '../hooks/useClusters';
import LoadingSpinner from '../components/LoadingSpinner';
import type { NodePoolUpdateRequest } from '../types/nodePool';

function NodePoolEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: nodePool, isLoading } = useNodePool(id!);
  const updateNodePool = useUpdateNodePool(id!);
  const { data: npOptions } = useNodePoolOptions();
  const { data: clusterOptions } = useClusterOptions();

  if (isLoading || !nodePool) return <LoadingSpinner />;

  const onFinish = (values: NodePoolUpdateRequest & { ocpus?: number; memory_in_gbs?: number }) => {
    const payload: NodePoolUpdateRequest = {
      name: values.name,
      kubernetes_version: values.kubernetes_version,
      size: values.size,
      node_shape: values.node_shape,
    };

    if (values.ocpus || values.memory_in_gbs) {
      payload.node_shape_config = {
        ocpus: values.ocpus!,
        memory_in_gbs: values.memory_in_gbs!,
      };
    }

    updateNodePool.mutate(payload, {
      onSuccess: () => {
        message.success('Node pool update initiated');
        navigate(`/clusters/${nodePool.cluster_id}`);
      },
    });
  };

  return (
    <div>
      <h1>Edit Node Pool: {nodePool.name}</h1>
      <Card style={{ maxWidth: 600 }}>
        <Form
          layout="vertical"
          initialValues={{
            name: nodePool.name,
            kubernetes_version: nodePool.kubernetes_version,
            node_shape: nodePool.node_shape,
            size: nodePool.size,
            ocpus: nodePool.node_shape_config?.ocpus,
            memory_in_gbs: nodePool.node_shape_config?.memory_in_gbs,
          }}
          onFinish={onFinish}
        >
          <Form.Item name="name" label="Node Pool Name">
            <Input />
          </Form.Item>

          <Form.Item name="kubernetes_version" label="Kubernetes Version">
            <Select>
              {(clusterOptions?.kubernetes_versions || []).map((v) => (
                <Select.Option key={v} value={v}>
                  {v}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="node_shape" label="Node Shape">
            <Select showSearch>
              {(npOptions?.shapes || []).map((s) => (
                <Select.Option key={s} value={s}>
                  {s}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="ocpus" label="OCPUs (for flex shapes)">
            <InputNumber min={1} max={128} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="memory_in_gbs" label="Memory in GBs (for flex shapes)">
            <InputNumber min={1} max={1024} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="size" label="Node Count">
            <InputNumber min={1} max={1000} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={updateNodePool.isPending}>
              Update Node Pool
            </Button>
            <Button
              style={{ marginLeft: 8 }}
              onClick={() => navigate(`/clusters/${nodePool.cluster_id}`)}
            >
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default NodePoolEditPage;
