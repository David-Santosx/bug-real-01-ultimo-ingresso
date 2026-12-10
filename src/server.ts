import express from 'express';
import { pool } from './db.js';

const app = express();

// 04-for-update: trava a linha na leitura; a próxima requisição espera e lê o valor novo.
app.post('/comprar/:id', async (req, res) => {
  const id = req.params.id;
  const client = await pool.connect(); // pool.query('BEGIN') não serve: cada comando pode ir para outra conexão
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT estoque FROM ingressos WHERE id = $1 FOR UPDATE', [id]);
    if (rows[0].estoque <= 0) {
      await client.query('ROLLBACK');
      return res.status(409).send('Esgotado');
    }
    await client.query('UPDATE ingressos SET estoque = estoque - 1 WHERE id = $1', [id]);
    await client.query('INSERT INTO pedidos (ingresso_id) VALUES ($1)', [id]);
    await client.query('COMMIT');
    res.send('Comprado!');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
});

app.listen(3000, () => console.log('http://localhost:3000'));
