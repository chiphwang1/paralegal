import { Spin } from 'antd';

function LoadingSpinner() {
  return (
    <div style={{ textAlign: 'center', padding: 48 }}>
      <Spin size="large" />
    </div>
  );
}

export default LoadingSpinner;
