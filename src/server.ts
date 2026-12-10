import express from 'express';
import { pool } from './db.js';

const app = express();

// 05-constraint: o código continua com o bug, mas a CHECK do banco recusa estoque negativo
// (rode: npm run constraint). Use junto com as soluções 03 ou 04, nunca no lugar delas.
app.post('/comprar/:id', async (req, res) => {
  const id = req.params.id;
  const { rows } = await pool.query('SELECT estoque FROM ingressos WHERE id = $1', [id]);
  if (rows[0].estoque <= 0) return res.status(409).send('Esgotado');

  try {
    await pool.query('UPDATE ingressos SET estoque = estoque - 1 WHERE id = $1', [id]);
  } catch (e: any) {
    return res.status(500).send(e.message); // violou estoque_nao_negativo
  }
  await pool.query('INSERT INTO pedidos (ingresso_id) VALUES ($1)', [id]);
  res.send('Comprado!');
});

app.listen(3000, () => console.log('http://localhost:3000'));
