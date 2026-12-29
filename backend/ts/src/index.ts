import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';

interface Inquiry {
  name: string;
  email: string;
  message: string;
  receivedAt: string;
}

const app = new Hono();
const inquiries: Inquiry[] = [];

app.use('/api/*', cors());

app.get('/api/health', (c) => c.json({ status: 'ok', service: 'palm-cowboy-ts' }));

app.post('/api/inquiries', async (c) => {
  const body = await c.req.json<{ name?: string; email?: string; message?: string }>();
  if (!body.name || !body.email || !body.message) {
    return c.json({ error: 'name, email, and message are required' }, 400);
  }
  const entry: Inquiry = {
    name: body.name,
    email: body.email,
    message: body.message,
    receivedAt: new Date().toISOString(),
  };
  inquiries.push(entry);
  return c.json({ status: 'received', inquiry: entry }, 201);
});

const port = Number(process.env.PORT ?? 3001);
console.log(`Palm Cowboy TypeScript API listening on http://localhost:${port}`);
serve({ fetch: app.fetch, port });
