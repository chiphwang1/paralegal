import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import ClustersListPage from './pages/ClustersListPage';
import ClusterDetailPage from './pages/ClusterDetailPage';
import ClusterCreatePage from './pages/ClusterCreatePage';
import ClusterEditPage from './pages/ClusterEditPage';
import NodePoolCreatePage from './pages/NodePoolCreatePage';
import NodePoolEditPage from './pages/NodePoolEditPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/clusters" element={<ClustersListPage />} />
        <Route path="/clusters/create" element={<ClusterCreatePage />} />
        <Route path="/clusters/:id" element={<ClusterDetailPage />} />
        <Route path="/clusters/:id/edit" element={<ClusterEditPage />} />
        <Route path="/clusters/:id/node-pools/create" element={<NodePoolCreatePage />} />
        <Route path="/node-pools/:id/edit" element={<NodePoolEditPage />} />
      </Route>
    </Routes>
  );
}

export default App;
