import { Form, Input, InputNumber, Select, Button, Card, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { useCreateNodePool, useNodePoolOptions } from '../hooks/useNodePools';
import { useClusterOptions } from '../hooks/useClusters';
import type { NodePoolCreateRequest } from '../types/nodePool';

function NodePoolCreatePage() {
  const { id: clusterId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const createNodePool = useCreateNodePool();
  const { data: npOptions } = useNodePoolOptions();
  const { data: clusterOptions } = useClusterOptions();
  const [form] = Form.useForm();

  const onFinish = (values: Record<string, unknown>) => {
    const payload: NodePoolCreateRequest = {
      name: values.name as string,
      cluster_id: clusterId!,
      kubernetes_version: values.kubernetes_version as string,
      node_shape: values.node_shape as string,
      size: values.size as number,
      subnet_ids: (values.subnet_ids as string).split(',').map((s: string) => s.trim()),
      availability_domains: (values.availability_domains as string).split(',').map((s: string) => s.trim()),
    };

    if (values.ocpus || values.memory_in_gbs) {
      payload.node_shape_config = {
        ocpus: values.ocpus as number,
        memory_in_gbs: values.memory_in_gbs as number,
      };
    }

    if (values.node_image_id) {
      payload.node_image_id = values.node_image_id as string;
    }

    if (values.ssh_public_key) {
      payload.ssh_public_key = values.ssh_public_key as string;
    }

    createNodePool.mutate(payload, {
      onSuccess: () => {
        message.success('Node pool creation initiated');
        navigate(`/clusters/${clusterId}`);
      },
    });
  };

  return (
    <div>
      <h1>Add Node Pool</h1>
      <Card style={{ maxWidth: 600 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label="Node Pool Name"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Input placeholder="my-node-pool" />
          </Form.Item>

          <Form.Item
            name="kubernetes_version"
            label="Kubernetes Version"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Select placeholder="Select version">
              {(clusterOptions?.kubernetes_versions || []).map((v) => (
                <Select.Option key={v} value={v}>
                  {v}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="node_shape"
            label="Node Shape"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Select placeholder="Select shape" showSearch>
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

          <Form.Item
            name="size"
            label="Node Count"
            rules={[{ required: true, message: 'Required' }]}
          >
            <InputNumber min={1} max={1000} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="subnet_ids"
            label="Worker Subnet OCIDs (comma-separated)"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Input placeholder="ocid1.subnet.oc1..." />
          </Form.Item>

          <Form.Item
            name="availability_domains"
            label="Availability Domains (comma-separated)"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Input placeholder="AD-1,AD-2,AD-3" />
          </Form.Item>

          <Form.Item name="node_image_id" label="Node Image OCID">
            <Input placeholder="ocid1.image.oc1..." />
          </Form.Item>

          <Form.Item name="ssh_public_key" label="SSH Public Key">
            <Input.TextArea rows={3} placeholder="ssh-rsa AAAA..." />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={createNodePool.isPending}>
              Create Node Pool
            </Button>
            <Button
              style={{ marginLeft: 8 }}
              onClick={() => navigate(`/clusters/${clusterId}`)}
            >
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default NodePoolCreatePage;
