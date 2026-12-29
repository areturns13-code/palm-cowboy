import { Hono } from 'hono';
import type { Truck } from '../types.js';

export const trucksRoute = new Hono();

const trucks: Truck[] = [
  {
    id: 'f150-raptor',
    name: 'Ford F-150 & Raptor',
    category: 'Light-Duty Icon',
    summary: 'EcoBoost and V8 powertrains, leveled stances, and all-terrain tires.',
  },
  {
    id: 'super-duty',
    name: 'F-250 & F-350 Super Duty',
    category: 'Heavy Hauler',
    summary: 'Power Stroke diesel torque built for trailers and heavy loads.',
  },
];

trucksRoute.get('/', (c) => c.json(trucks));
