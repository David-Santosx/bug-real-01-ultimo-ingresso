# Bug real #01 — Duas pessoas compraram o último ingresso

Código do vídeo do canal **Falando de código**. Uma rota de compra com estoque 1 recebe 100 requisições
ao mesmo tempo e vende mais do que tem (race condition, padrão check-then-act). Cada branch é uma etapa:

| branch | o que muda |
|---|---|
| `01-bug` | lê, verifica e escreve em três comandos: vende a mais |
| `02-transacao` | coloca tudo numa transação: no `READ COMMITTED` continua vendendo a mais |
| `03-update-atomico` | `UPDATE ... WHERE id = $1 AND estoque > 0` e confere `rowCount` |
| `04-for-update` | `SELECT ... FOR UPDATE` trava a linha; as requisições fazem fila |
| `05-constraint` | o código com bug + `CHECK (estoque >= 0)`: o banco recusa em vez de vender |

## Rodando

```sh
docker compose up -d     # Postgres na porta 5433, já com a tabela e estoque 1
npm install
npm start                # em outro terminal:
npm run reset            # estoque volta para 1 e apaga os pedidos
npm run carga            # 100 requisições, 100 conexões ao mesmo tempo
npm run placar           # vendas e estoque
```

No `05-constraint`, rode `npm run constraint` antes da carga (ele reseta e cria a constraint).

Os números mudam de máquina para máquina. Se o bug não aparecer, simule latência de rede com
`SELECT pg_sleep(0.05)` entre a leitura e o `UPDATE`.
