import express from 'express';
import { pool } from './db.js';

const app = express();

// 03-update-atomico: o banco verifica e escreve no mesmo comando.
app.post('/comprar/:id', async (req, res) => {
  const id = req.params.id;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rowCount } = await client.query(
      'UPDATE ingressos SET estoque = estoque - 1 WHERE id = $1 AND estoque > 0', [id]);
    if (rowCount === 0) {
      await client.query('ROLLBACK');
      return res.status(409).send('Esgotado');
    }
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
