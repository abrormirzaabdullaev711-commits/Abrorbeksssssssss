module.exports = (sequelize, DataTypes) => {
  const Parent = sequelize.define('Parent', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    first_name: { type: DataTypes.STRING(50), allowNull: false },
    last_name: { type: DataTypes.STRING(50), allowNull: false },
    phone_number: { type: DataTypes.STRING(20), allowNull: false, validate: { is: /^\+998[0-9]{9}$/ } },
    workplace: { type: DataTypes.STRING(120), allowNull: true },
  }, {
    tableName: 'parents',
    timestamps: false,
  });

  Parent.associate = (models) => {
    Parent.hasMany(models.StudentParent, { as: 'student_parents', foreignKey: 'parent_id' });
  };

  return Parent;
};
