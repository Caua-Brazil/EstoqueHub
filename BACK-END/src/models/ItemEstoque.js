const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Fornecedor = require('./Fornecedor'); // Importamos o Fornecedor

const ItemEstoque = sequelize.define('ItemEstoque', {
    id_item_estoque: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    categoria: {
        type: DataTypes.STRING(50),
    },
    preco: {
        type: DataTypes.DECIMAL(10, 2),
    },
    data_aquisicao: {
        type: DataTypes.DATEONLY, // Usamos DATEONLY para não pegar a hora
    },
    // Chave estrangeira (Relacionamento 1-N)
    id_fornecedor: {
        type: DataTypes.INTEGER,
        references: {
            model: Fornecedor,
            key: 'id_fornecedor',
        }
    }
}, {
    tableName: 'ItemEstoque',
    timestamps: false,
    freezeTableName: true
});

ItemEstoque.belongsTo(Fornecedor, { foreignKey: 'id_fornecedor' });
Fornecedor.hasMany(ItemEstoque, { foreignKey: 'id_fornecedor' });

module.exports = ItemEstoque;