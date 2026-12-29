import { Hono } from 'hono';
import { config } from '../config.js';

export const healthRoute = new Hono();

healthRoute.get('/', (c) => c.json({ status: 'ok', service: config.serviceName }));
