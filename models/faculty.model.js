module.exports = (sequelize, DataTypes) => {
  const Faculty = sequelize.define('Faculty', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    dean_name: { type: DataTypes.STRING(100), allowNull: true },
    phone_number: { type: DataTypes.STRING(20), allowNull: true, validate: { is: /^\+998[0-9]{9}$/ } },
    founded_year: { type: DataTypes.INTEGER, allowNull: true },
  }, {
    tableName: 'faculties',
    timestamps: false,
  });

  Faculty.associate = (models) => {
    Faculty.hasMany(models.Department, { as: 'departments', foreignKey: 'faculty_id' });
  };

  return Faculty;
};
