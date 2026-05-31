const express = require('express');
const router = express.Router();
const { Produto } = require('../models');

// Insert
router.post('/', async (req, res, next) => {
  try {
    const produto = await Produto.create(req.body);
    res.json(produto);
  } catch (err) {
    next(err);
  }
});

// Select all
router.get('/', async (req, res, next) => {
  try {
    const produtos = await Produto.findAll();
    res.json(produtos);
  } catch (err) {
    next(err);
  }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const produto = await Produto.findByPk(req.params.id);
    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
    await produto.update(req.body);
    res.json(produto);
  } catch (err) {
    next(err);
  }
});

module.exports = router;