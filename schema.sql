CREATE TABLE ingressos (id SERIAL PRIMARY KEY, nome TEXT, estoque INT NOT NULL);
CREATE TABLE pedidos (id SERIAL PRIMARY KEY, ingresso_id INT REFERENCES ingressos(id), criado_em TIMESTAMPTZ DEFAULT now());
INSERT INTO ingressos (nome, estoque) VALUES ('Show - último lugar', 1);
