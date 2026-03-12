import { Layout, Menu } from 'antd';
import { DashboardOutlined, ClusterOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedKey = location.pathname.startsWith('/clusters') ? '/clusters' : '/';

  const items = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/clusters',
      icon: <ClusterOutlined />,
      label: 'Clusters',
    },
  ];

  return (
    <Sider breakpoint="lg" collapsedWidth="80">
      <div
        style={{
          height: 32,
          margin: 16,
          color: '#fff',
          fontSize: 16,
          fontWeight: 'bold',
          textAlign: 'center',
          lineHeight: '32px',
        }}
      >
        OKE
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedKey]}
        items={items}
        onClick={({ key }) => navigate(key)}
      />
    </Sider>
  );
}

export default Sidebar;
