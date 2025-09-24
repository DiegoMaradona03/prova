const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const verificarUsuario = async (req, res) => {
  try {
    // Busca os usuários, incluindo o perfil
    const usuarios = await prisma.usuario.findMany({
      include: { perfil: true }
    });
    return res.json(usuarios);  // Retorna a lista de usuários
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

module.exports = { verificarUsuario };