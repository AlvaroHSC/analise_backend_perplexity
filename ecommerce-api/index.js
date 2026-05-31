const express = require('express');
const app = express();

const { sequelize } = require('./models');

const usuariosRoutes = require('./routes/usuarios');
const enderecosRoutes = require('./routes/enderecos');
const categoriasRoutes = require('./routes/categorias');
const produtosRoutes = require('./routes/produtos');

app.use(express.json());

// Rotas
app.use('/usuarios', usuariosRoutes);
app.use('/enderecos', enderecosRoutes);
app.use('/categorias', categoriasRoutes);
app.use('/produtos', produtosRoutes);

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Erro Interno' });
});

// Conectar ao banco e subir servidor
sequelize.authenticate()
  .then(() => {
    console.log('Conectado ao banco de dados');
    app.listen(3000, () => {
      console.log('Servidor rodando na porta 3000');
    });
  })
  .catch(err => {
    console.error('Erro ao conectar ao banco:', err);
  });