import { pool } from './db.js';
await pool.query('TRUNCATE pedidos; UPDATE ingressos SET estoque = 1 WHERE id = 1');
if (process.argv[2] === 'constraint') {
  await pool.query('ALTER TABLE ingressos DROP CONSTRAINT IF EXISTS estoque_nao_negativo');
  await pool.query('ALTER TABLE ingressos ADD CONSTRAINT estoque_nao_negativo CHECK (estoque >= 0)');
} else {
  await pool.query('ALTER TABLE ingressos DROP CONSTRAINT IF EXISTS estoque_nao_negativo');
}
await pool.end();
