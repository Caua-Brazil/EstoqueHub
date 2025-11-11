const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Fornecedor = sequelize.define('Fornecedor', {
    // O ID já está no seu banco (id_fornecedor INT PRIMARY KEY AUTO_INCREMENT)
    id_fornecedor: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    cnpj: {
        type: DataTypes.STRING(18),
        unique: true,
    },
    endereco: {
        type: DataTypes.STRING(255),
    },
    telefone: {
        type: DataTypes.STRING(20),
        unique: true,
    },
    email: {
        type: DataTypes.STRING(100),
        unique: true,
    }
}, {
    tableName: 'Fornecedor', 
    timestamps: false, 
    freezeTableName: true
});

module.exports = Fornecedor;