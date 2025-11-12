'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Messages extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Messages.belongsTo(models.Users, { allowNull: false, foreignKey: 'idUSERS', onDelete: 'CASCADE' });
    }
  }
  Messages.init({
    titles: DataTypes.STRING,
    content: DataTypes.TEXT,
    attachement: DataTypes.STRING,
    likes: DataTypes.INTEGER,
    idUSERS: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Messages',
  });
  return Messages;
};