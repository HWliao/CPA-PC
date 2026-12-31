import { MonitoringSettingsPage } from './MonitoringSettingsPage';
import { CodexInspectionPage } from './pages/CodexInspectionPage';
import { MonitoringCenterPage } from './pages/MonitoringCenterPage';
import { MonitoringChartsPage } from './pages/MonitoringChartsPage';

export const monitoringRoutes = [
  { path: '/monitoring', element: <MonitoringCenterPage /> },
  { path: '/monitoring/charts', element: <MonitoringChartsPage /> },
  { path: '/monitoring/settings', element: <MonitoringSettingsPage /> },
  { path: '/monitoring/codex-inspection', element: <CodexInspectionPage /> },
];
