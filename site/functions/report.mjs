// Netlify Function behind /api/report. The work happens in ../server/report.mjs, which runs on any host with web-standard requests.
import {handle} from '../server/report.mjs';

export default req => handle(req, k => Netlify.env.get(k));

// one report is about six requests, so this allows roughly three reports a minute from one visitor
export const config = {path: '/api/report', rateLimit: {action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 20}};
