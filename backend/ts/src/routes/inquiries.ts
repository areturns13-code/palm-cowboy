import { Hono } from 'hono';
import { addInquiry } from '../store.js';
import { isValidInquiry } from '../utils/validate.js';

export const inquiriesRoute = new Hono();

inquiriesRoute.post('/', async (c) => {
  const body = await c.req.json();
  if (!isValidInquiry(body)) {
    return c.json({ error: 'name, email, and message are required' }, 400);
  }
  const entry = addInquiry({
    name: body.name,
    email: body.email,
    message: body.message,
    receivedAt: new Date().toISOString(),
  });
  return c.json({ status: 'received', inquiry: entry }, 201);
});
