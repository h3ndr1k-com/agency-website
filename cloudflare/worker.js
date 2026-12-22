import vercelConfig from '../vercel.json';
import { createPagesHandler } from './pages-handler.js';

const handler = createPagesHandler(vercelConfig);

export default {
    fetch: (request, env, ctx) => handler.fetch(request, env, ctx),
};
