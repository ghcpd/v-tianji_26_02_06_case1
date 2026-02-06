import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Dashboard } from '@/pages/Dashboard/Dashboard';
import { TaskListPage } from '@/pages/Tasks/TaskListPage';
import { ApiTaskListPage } from '@/pages/Tasks/ApiTaskListPage';
import { TaskDetailPage } from '@/pages/TaskDetail/TaskDetailPage';
import { SettingsPage } from '@/pages/Settings/SettingsPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="tasks" element={<TaskListPage />} />
        <Route path="tasks/api" element={<ApiTaskListPage />} />
        <Route path="tasks/:id" element={<TaskDetailPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
