module.exports = (sequelize, DataTypes) => {
  const Department = sequelize.define('Department', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    faculty_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'faculties', key: 'id' },
    },
    name: { type: DataTypes.STRING(100), allowNull: false },
    phone_number: { type: DataTypes.STRING(20), allowNull: true, validate: { is: /^\+998[0-9]{9}$/ } },
  }, {
    tableName: 'departments',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['faculty_id', 'name'] },
    ],
  });

  Department.associate = (models) => {
    Department.belongsTo(models.Faculty, { as: 'faculty', foreignKey: 'faculty_id' });
    Department.hasMany(models.Program, { as: 'programs', foreignKey: 'department_id' });
    Department.hasMany(models.Teacher, { as: 'teachers', foreignKey: 'department_id' });
    Department.hasMany(models.Course, { as: 'courses', foreignKey: 'department_id' });
  };

  return Department;
};
