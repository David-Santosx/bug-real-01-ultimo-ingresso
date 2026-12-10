import express from 'express';
import { pool } from './db.js';

const app = express();

// 01-bug: lê, verifica, escreve. Parece certo, mas vende ingresso que não existe.
app.post('/comprar/:id', async (req, res) => {
  const id = req.params.id;
  const { rows } = await pool.query('SELECT estoque FROM ingressos WHERE id = $1', [id]);
  if (rows[0].estoque <= 0) return res.status(409).send('Esgotado');

  await pool.query('UPDATE ingressos SET estoque = estoque - 1 WHERE id = $1', [id]);
  await pool.query('INSERT INTO pedidos (ingresso_id) VALUES ($1)', [id]);
  res.send('Comprado!');
});

app.listen(3000, () => console.log('http://localhost:3000'));
