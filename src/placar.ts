import { pool } from './db.js';
const { rows } = await pool.query(
  'SELECT (SELECT estoque FROM ingressos WHERE id = 1) AS estoque, (SELECT count(*)::int FROM pedidos) AS vendas');
console.log(`vendas: ${rows[0].vendas} / estoque: ${rows[0].estoque}`);
await pool.end();
