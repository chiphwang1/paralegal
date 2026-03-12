import { Card } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { MetricsDataPoint } from '../types/monitoring';
import dayjs from 'dayjs';

interface Props {
  title: string;
  dataPoints: MetricsDataPoint[];
}

function MetricsChart({ title, dataPoints }: Props) {
  const data = dataPoints.map((dp) => ({
    time: dayjs(dp.timestamp).format('HH:mm'),
    value: dp.value,
  }));

  return (
    <Card title={title} size="small">
      {data.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 24, color: '#999' }}>
          No data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#1890ff" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}

export default MetricsChart;
