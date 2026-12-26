module.exports = (sequelize, DataTypes) => {
  const Program = sequelize.define('Program', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    department_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'departments', key: 'id' },
    },
    name: { type: DataTypes.STRING(120), allowNull: false },
    degree_level: { type: DataTypes.STRING(20), allowNull: false },
    duration_years: { type: DataTypes.INTEGER, allowNull: false },
    yearly_fee: { type: DataTypes.DECIMAL(12,2), allowNull: false },
  }, {
    tableName: 'programs',
    timestamps: false,
  });

  Program.associate = (models) => {
    Program.belongsTo(models.Department, { as: 'department', foreignKey: 'department_id' });
    Program.hasMany(models.Group, { as: 'groups', foreignKey: 'program_id' });
  };

  return Program;
};
