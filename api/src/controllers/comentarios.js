const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const create = async (req, res) => {
  try {
    const comentario = await prisma.comentario.create({
      data: req.body,
    });
    return res.status(201).json(comentario);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

const read = async (req, res) => {
  try {
    const comentarios = await prisma.comentario.findMany({
      where: { equipamentoId: Number(req.params.equipamentoId) },
      include: { perfil: true },
    });
    return res.json(comentarios);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    await prisma.comentario.delete({
      where: { id: Number(req.params.id) },
    });
    return res.status(204).send();
  } catch (error) {
    return res.status(404).json({ error: error.message });
  }
};

module.exports = { create, read, remove };