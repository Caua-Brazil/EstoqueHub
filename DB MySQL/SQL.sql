CREATE DATABASE controle_estoque;
USE controle_estoque;

drop database controle_estoque;

CREATE TABLE Fornecedor (
    id_fornecedor INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    cnpj VARCHAR(18) UNIQUE,
    endereco VARCHAR(255),
    telefone VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE
);

CREATE TABLE ItemEstoque (
    id_item_estoque INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    quantidade INT NOT NULL DEFAULT 0,
    categoria VARCHAR(50),
    id_fornecedor INT,
    preco DECIMAL(10, 2),
    data_aquisicao DATE,
    FOREIGN KEY (id_fornecedor) REFERENCES Fornecedor(id_fornecedor)
    ON DELETE SET NULL
);

select * from ItemEstoque