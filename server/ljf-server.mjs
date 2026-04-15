import Fastify from 'fastify';
import cors from '@fastify/cors';
import Database from 'better-sqlite3';
import { z } from 'zod';

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .filter(arg => arg.startsWith('--') && arg.includes('='))
    .map(arg => {
      const [k, ...rest] = arg.slice(2).split('=');
      return [k, rest.join('=')];
    })
);

const configSchema = z.object({
  host: z.string().default('127.0.0.1'),
  port: z.coerce.number().int().min(1).max(65535).default(8787),
  dbFile: z.string().default('./data/ljf.sqlite')
});

const config = configSchema.parse({
  host: args.host ?? process.env.LJF_HOST,
  port: args.port ?? process.env.LJF_PORT,
  dbFile: args['db-file'] ?? process.env.LJF_DB_FILE
});

const db = new Database(config.dbFile);

const app = Fastify({ logger: true });
await app.register(cors, {
  origin: true,
  methods: ['GET', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'If-Match']
});

app.get('/api/health', async () => ({ ok: true, ts: Date.now() }));

app.get('/', async () => ({
  ok: true,
  service: 'local-json-fabric',
  note: 'Architecture scaffolding only. Endpoints are not fully implemented yet.'
}));

app.listen({ host: config.host, port: config.port });
