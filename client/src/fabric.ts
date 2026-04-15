import ky from 'ky';
import { nanoid } from 'nanoid';
import { z } from 'zod';

const storeConfigSchema = z.object({
  baseUrl: z.string().url().default('http://127.0.0.1:8787'),
  siteId: z.string().min(1),
  docId: z.string().min(1).default('main')
});

export type FabricStoreConfig = z.input<typeof storeConfigSchema>;

export function createFabricStore(config: FabricStoreConfig) {
  const parsed = storeConfigSchema.parse(config);
  const requestId = nanoid();
  const api = ky.create({ prefixUrl: parsed.baseUrl.replace(/\/$/, '') });

  return {
    id: requestId,
    config: parsed,
    async health() {
      return api.get('api/health').json<{ ok: boolean; ts: number }>();
    }
  };
}
