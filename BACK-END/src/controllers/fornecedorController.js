const Fornecedor = require('../models/Fornecedor');
const ItemEstoque = require('../models/ItemEstoque');
const { Op } = require('sequelize'); 

module.exports = {

  // LISTAR todos os fornecedores
  async getAllFornecedores(req, res) {
    try {
      const fornecedores = await Fornecedor.findAll();
      res.json(fornecedores);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar fornecedores: ' + error });
    }
  },

  async searchFornecedores(req, res) {
    try {
      const { termo } = req.query;
      const fornecedores = await Fornecedor.findAll({
        where: {
          [Op.or]: [
            { nome: { [Op.like]: `%${termo}%` } },
            { email: { [Op.like]: `%${termo}%` } },
            { cnpj: { [Op.like]: `%${termo}%`} }
          ]
        }
      });
      res.json(fornecedores);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar fornecedores: ' + error });
    }
  },

  async createFornecedor(req, res) {
    try {
      // Pega os dados do frontend
      const { nome, cnpj, endereco, telefone, email } = req.body;

      const novoFornecedor = await Fornecedor.create({
        nome,
        cnpj,
        endereco,
        telefone,
        email
      });
  
      res.status(201).json(novoFornecedor);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar fornecedor: ' + error });
    }
  },

  async updateFornecedor(req, res) {
    try {
      const { id } = req.params; // Pega o ID da URL
      const { nome, cnpj, endereco, telefone, email } = req.body;

      const fornecedor = await Fornecedor.findByPk(id);
      if (!fornecedor) {
        return res.status(404).json({ error: 'Fornecedor não encontrado.' });
      }

      await fornecedor.update({
        nome,
        cnpj,
        endereco,
        telefone,
        email
      });

      res.json(fornecedor);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao atualizar fornecedor: ' + error });
    }
  },

  async deleteFornecedor(req, res) {
    try {
      const { id } = req.params;

      const fornecedor = await Fornecedor.findByPk(id);
      if (!fornecedor) {
        return res.status(404).json({ error: 'Fornecedor não encontrado.' });
      }

      // REGRA DE NEGÓCIO: Verifica se o fornecedor tem itens
      const itens = await ItemEstoque.count({ where: { id_fornecedor: id } });
      if (itens > 0) {
        return res.status(400).json({ error: 'Não pode excluir. Este fornecedor possui itens associados.' });
      }

      await fornecedor.destroy();
      res.json({ message: 'Fornecedor excluído com sucesso.' });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao excluir fornecedor: ' + error });
    }
  },
};