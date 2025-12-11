// index.js
import express from 'express';

const app = express();
const PORT = 3000;

// Rota inicial
app.get('/', (req, res) => {
  res.send('Olá! Meu Bot Helpdesk está rodando.');
});

// Inicia o servidor na porta 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
