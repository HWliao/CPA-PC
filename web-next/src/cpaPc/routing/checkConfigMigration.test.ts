import { afterEach, expect, it, vi } from 'vitest';
import { authFilesApi } from '@/services/api/authFiles';
import { apiClient } from '@/services/api/client';
import { buildRoutingBoard, routingApi } from '@/services/api/routing';

afterEach(() => vi.restoreAllMocks());

it('stops a mixed routing save before changing credentials on a legacy installation', async () => {
  const board = buildRoutingBoard({}, [{ name: 'test.json', type: 'codex' }]);
  const key = 'cred:test.json';
  const check = vi.spyOn(apiClient, 'get').mockResolvedValue({ migrationRequired: true });
  const credentialWrite = vi.spyOn(authFilesApi, 'patchFields').mockResolvedValue({});

  const result = await routingApi.applyPlan(board, {
    changes: [],
    priorities: { [key]: 1 },
    weights: {},
    settings: { strategy: 'fill-first' },
  });

  expect(check).toHaveBeenCalledWith('/cpa-pc/config-write-status');
  expect(credentialWrite).not.toHaveBeenCalled();
  expect(result.applied).toEqual([]);
  expect(result.failed?.key).toBe('config');
  expect(result.notAttempted).toEqual([key, 'settings']);
});
