import { IconChartLine } from './components/icons';
import { useRequestMonitoringAvailability } from './hooks/useRequestMonitoringAvailability';

export function useMonitoringNavigation() {
  const { available } = useRequestMonitoringAvailability();
  return [
    ...(available
      ? [{
          path: '/monitoring',
          labelKey: 'nav.monitoring_center',
          icon: <IconChartLine size={18} />,
        }]
      : []),
    {
      path: '/monitoring/settings',
      labelKey: 'monitoring.open_manager_config',
      icon: <IconChartLine size={18} />,
    },
  ];
}
