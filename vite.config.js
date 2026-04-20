import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function appsScriptProxyPlugin(mode) {
  const env = loadEnv(mode, process.cwd(), '');
  const gasBase = env.VITE_GAS_BASE_URL || '';

  return {
    name: 'apps-script-proxy',
    configureServer(server) {
      server.middlewares.use('/api/gas', async (req, res) => {
        try {
          if (!gasBase) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, error: 'VITE_GAS_BASE_URL não configurado.' }));
            return;
          }

          const target = new URL(gasBase);
          const incoming = new URL(req.url || '/', 'http://localhost');
          incoming.searchParams.forEach((value, key) => {
            target.searchParams.set(key, value);
          });

          let body;
          if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
            body = await new Promise((resolve, reject) => {
              const chunks = [];
              req.on('data', (chunk) => chunks.push(chunk));
              req.on('end', () => resolve(Buffer.concat(chunks)));
              req.on('error', reject);
            });
          }

          const response = await fetch(target.toString(), {
            method: req.method || 'GET',
            headers: {
              'Content-Type': req.headers['content-type'] || 'application/json',
            },
            body,
            redirect: 'follow',
          });

          const text = await response.text();
          res.statusCode = response.status;
          res.setHeader('Content-Type', response.headers.get('content-type') || 'application/json; charset=utf-8');
          res.end(text);
        } catch (error) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, error: error instanceof Error ? error.message : 'Falha no proxy local.' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), appsScriptProxyPlugin(mode)],
  server: {
    port: 4173,
    host: true,
  },
}));
