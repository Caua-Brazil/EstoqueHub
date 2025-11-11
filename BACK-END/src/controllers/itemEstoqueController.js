const ItemEstoque = require('../models/ItemEstoque');
const Fornecedor = require('../models/Fornecedor'); // Precisamos para o 'include'
const { Op } = require('sequelize');

module.exports = {


  async getAllItens(req, res) {
    try {
      const itens = await ItemEstoque.findAll({
        include: { 
          model: Fornecedor,
          attributes: ['nome'] // Só traz o 'nome' do fornecedor
        } 
      });
      res.json(itens);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar itens: ' + error });
    }
  },

  async searchItens(req, res) {
    try {
      const { termo } = req.query;
      const searchTens = `%${termo}%`
      const itens = await ItemEstoque.findAll({
        include: {
          model: Fornecedor,
          attributes: ['nome']
        },
        where: {
          [Op.or]: [
            { nome: { [Op.like]: searchTens} },
            { categoria: {[Op.like]: searchTens } },
            { '$Fornecedor.nome$': {[Op.like]: searchTens}}
          ]
        }
      });
      res.json(itens);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar itens: ' + error });
      console.error(error);
    }
  },

  async createItem(req, res) {
    try {
      const { nome, quantidade, categoria, preco, data_aquisicao, id_fornecedor } = req.body;

      const novoItem = await ItemEstoque.create({
        nome,
        quantidade,
        categoria,
        preco,
        data_aquisicao: data_aquisicao || null, // Permite data nula
        id_fornecedor
      });
  
      res.status(201).json(novoItem);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar item: ' + error });
    }
  },

  async updateItem(req, res) {
    try {
      const { id } = req.params;
      const { nome, quantidade, categoria, preco, data_aquisicao, id_fornecedor } = req.body;

      const item = await ItemEstoque.findByPk(id);
      if (!item) {
        return res.status(404).json({ error: 'Item não encontrado.' });
      }

      await item.update({
        nome,
        quantidade,
        categoria,
        preco,
        data_aquisicao: data_aquisicao || null,
        id_fornecedor
      });

      res.json(item);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao atualizar item: ' + error });
    }
  },


  async deleteItem(req, res) {
    try {
      const { id } = req.params;

      const item = await ItemEstoque.findByPk(id);
      if (!item) {
        return res.status(404).json({ error: 'Item não encontrado.' });
      }

      await item.destroy();
      res.json({ message: 'Item excluído com sucesso.' });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao excluir item: ' + error });
    }
  },
};