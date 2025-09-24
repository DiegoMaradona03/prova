const express = require('express');
const routes = express.Router();

const Comentario = require('./controllers/comentarios');
const Equipamento = require('./controllers/equipamentos');
const UsuarioController = require('./controllers/usuarios');  // Adicionando o controller de usuários

routes.get('/', (req, res) => {
  return res.json({ titulo: 'Techman' });
});

// Rotas de equipamentos
routes.get('/api/equipamentos', Equipamento.read);
routes.post('/api/equipamentos', Equipamento.create);
routes.delete('/api/equipamentos/:id', Equipamento.remove);

// Rotas de comentários
routes.get('/api/comentarios/:equipamentoId', Comentario.read);
routes.post('/api/comentarios', Comentario.create);

// Rota para verificar usuários
routes.get('/api/usuarios', UsuarioController.verificarUsuario);  // Adicionando a rota para usuários

module.exports = routes;