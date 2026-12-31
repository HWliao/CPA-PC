import i18n from '@/i18n';
import { apiClient } from '@/services/api/client';
import type { ApiError } from '@/types';

export async function checkRoutingConfigMigration() {
  let status: { migrationRequired: boolean };
  try {
    status = await apiClient.get('/cpa-pc/config-write-status');
  } catch (error) {
    if ((error as ApiError).status !== 404) throw error;
    return; // Standalone CLIProxyAPI and older CPA-PC versions do not expose this route.
  }
  if (status.migrationRequired) {
    throw new Error(i18n.t('routing.cpa_pc_migration_required'));
  }
}
