const express = require('express');
const router = express.Router();
const { Categoria } = require('../models');

// Insert
router.post('/', async (req, res, next) => {
  try {
    const categoria = await Categoria.create(req.body);
    res.json(categoria);
  } catch (err) {
    next(err);
  }
});

// Select all
router.get('/', async (req, res, next) => {
  try {
    const categorias = await Categoria.findAll();
    res.json(categorias);
  } catch (err) {
    next(err);
  }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ error: 'Categoria não encontrada' });
    await categoria.update(req.body);
    res.json(categoria);
  } catch (err) {
    next(err);
  }
});

module.exports = router;