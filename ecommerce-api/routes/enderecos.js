const express = require('express');
const router = express.Router();
const { Endereco } = require('../models');

// Insert
router.post('/', async (req, res, next) => {
  try {
    const endereco = await Endereco.create(req.body);
    res.json(endereco);
  } catch (err) {
    next(err);
  }
});

// Select all
router.get('/', async (req, res, next) => {
  try {
    const enderecos = await Endereco.findAll();
    res.json(enderecos);
  } catch (err) {
    next(err);
  }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const endereco = await Endereco.findByPk(req.params.id);
    if (!endereco) return res.status(404).json({ error: 'Endereço não encontrado' });
    await endereco.update(req.body);
    res.json(endereco);
  } catch (err) {
    next(err);
  }
});

module.exports = router;