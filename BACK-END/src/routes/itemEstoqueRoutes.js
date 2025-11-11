const express = require('express');
const router = express.Router();
const itemEstoqueController = require('../controllers/itemEstoqueController');

router.get('/itens', itemEstoqueController.getAllItens);
router.get('/itens/search', itemEstoqueController.searchItens);
router.post('/itens', itemEstoqueController.createItem);
router.put('/itens/:id', itemEstoqueController.updateItem);
router.delete('/itens/:id', itemEstoqueController.deleteItem);

module.exports = router;