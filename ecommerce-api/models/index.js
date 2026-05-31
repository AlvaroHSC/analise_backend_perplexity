const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize('ecommerce', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

const Usuario = sequelize.define('Usuario', {
  id_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(120),
    allowNull: false,
    unique: true
  },
  senha: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  data_cadastro: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW
  }
}, {
  tableName: 'usuarios',
  timestamps: false
});

const Endereco = sequelize.define('Endereco', {
  id_endereco: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  rua: DataTypes.STRING(120),
  numero: DataTypes.STRING(10),
  cidade: DataTypes.STRING(80),
  estado: DataTypes.STRING(50),
  cep: DataTypes.STRING(15)
}, {
  tableName: 'enderecos',
  timestamps: false
});

const Categoria = sequelize.define('Categoria', {
  id_categoria: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false
  }
}, {
  tableName: 'categorias',
  timestamps: false
});

const Produto = sequelize.define('Produto', {
  id_produto: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_categoria: {
    type: DataTypes.INTEGER
  },
  nome: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  descricao: DataTypes.TEXT,
  preco: {
    type: DataTypes.DECIMAL(10,2),
    allowNull: false
  },
  estoque: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'produtos',
  timestamps: false
});

// Definir relacionamentos
Usuario.hasMany(Endereco, { foreignKey: 'id_usuario' });
Endereco.belongsTo(Usuario, { foreignKey: 'id_usuario' });

Categoria.hasMany(Produto, { foreignKey: 'id_categoria' });
Produto.belongsTo(Categoria, { foreignKey: 'id_categoria' });

module.exports = {
  sequelize,
  Usuario,
  Endereco,
  Categoria,
  Produto
};