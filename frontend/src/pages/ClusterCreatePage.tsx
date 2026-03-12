import { Form, Input, Select, Switch, Button, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useCreateCluster, useClusterOptions } from '../hooks/useClusters';
import type { ClusterCreateRequest } from '../types/cluster';

function ClusterCreatePage() {
  const navigate = useNavigate();
  const createCluster = useCreateCluster();
  const { data: options } = useClusterOptions();
  const [form] = Form.useForm();

  const onFinish = (values: ClusterCreateRequest) => {
    const payload: ClusterCreateRequest = {
      ...values,
      service_lb_subnet_ids: values.service_lb_subnet_ids
        ? (typeof values.service_lb_subnet_ids === 'string'
            ? (values.service_lb_subnet_ids as string).split(',').map((s: string) => s.trim())
            : values.service_lb_subnet_ids)
        : undefined,
    };

    createCluster.mutate(payload, {
      onSuccess: () => {
        message.success('Cluster creation initiated');
        navigate('/clusters');
      },
    });
  };

  return (
    <div>
      <h1>Create Cluster</h1>
      <Card style={{ maxWidth: 600 }}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label="Cluster Name"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Input placeholder="my-oke-cluster" />
          </Form.Item>

          <Form.Item
            name="kubernetes_version"
            label="Kubernetes Version"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Select placeholder="Select version">
              {(options?.kubernetes_versions || []).map((v) => (
                <Select.Option key={v} value={v}>
                  {v}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="vcn_id"
            label="VCN OCID"
            rules={[{ required: true, message: 'Required' }]}
          >
            <Input placeholder="ocid1.vcn.oc1..." />
          </Form.Item>

          <Form.Item name="endpoint_subnet_id" label="Endpoint Subnet OCID">
            <Input placeholder="ocid1.subnet.oc1..." />
          </Form.Item>

          <Form.Item name="service_lb_subnet_ids" label="Service LB Subnet OCIDs (comma-separated)">
            <Input placeholder="ocid1.subnet.oc1...,ocid1.subnet.oc1..." />
          </Form.Item>

          <Form.Item name="is_public_ip_enabled" label="Public IP Enabled" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Form.Item name="compartment_id" label="Compartment OCID (optional, uses default)">
            <Input placeholder="ocid1.compartment.oc1..." />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={createCluster.isPending}>
              Create Cluster
            </Button>
            <Button style={{ marginLeft: 8 }} onClick={() => navigate('/clusters')}>
              Cancel
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default ClusterCreatePage;
