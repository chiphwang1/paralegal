import { Row, Col, Card, Statistic } from 'antd';
import {
  CheckCircleOutlined,
  ClusterOutlined,
  NodeIndexOutlined,
  CloudServerOutlined,
} from '@ant-design/icons';
import type { HealthSummary as HealthSummaryType } from '../types/monitoring';

interface Props {
  health: HealthSummaryType;
}

function HealthSummary({ health }: Props) {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="Cluster State"
            value={health.cluster_state}
            prefix={<CheckCircleOutlined />}
            valueStyle={{
              color: health.cluster_state === 'ACTIVE' ? '#3f8600' : '#cf1322',
            }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="Node Pools"
            value={health.active_node_pools}
            suffix={`/ ${health.total_node_pools}`}
            prefix={<ClusterOutlined />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="Active Nodes"
            value={health.active_nodes}
            suffix={`/ ${health.total_nodes}`}
            prefix={<CloudServerOutlined />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} md={6}>
        <Card>
          <Statistic
            title="K8s Version"
            value={health.kubernetes_version || '-'}
            prefix={<NodeIndexOutlined />}
          />
        </Card>
      </Col>
    </Row>
  );
}

export default HealthSummary;
