import { Hono } from 'hono';

const tools = new Hono().basePath('/api/tools');
tools.get('/healthcheck', (c) => {
    return c.text('OK!');
});
tools.get('/docs', (c) => {
    return c.text('OK!');
});
tools.get('/apilist', (c) => {
    return c.text('OK!');
});

export default tools;
