// Netlify Function behind /api/lead. The work happens in ../server/lead.mjs.
import {lead} from '../server/lead.mjs';
export default req => lead(req, k => Netlify.env.get(k));
export const config = {path: '/api/lead', rateLimit: {action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 8}};
