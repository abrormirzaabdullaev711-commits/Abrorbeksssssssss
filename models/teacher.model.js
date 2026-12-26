module.exports = (sequelize, DataTypes) => {
  const Teacher = sequelize.define('Teacher', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    department_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'departments', key: 'id' },
    },
    supervisor_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'teachers', key: 'id' },
    },
    first_name: { type: DataTypes.STRING(50), allowNull: false },
    last_name: { type: DataTypes.STRING(50), allowNull: false },
    academic_degree: { type: DataTypes.STRING(30), allowNull: true },
    email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    phone_number: { type: DataTypes.STRING(20), allowNull: true, validate: { is: /^\+998[0-9]{9}$/ } },
    hire_date: { type: DataTypes.DATEONLY, allowNull: false },
    salary: { type: DataTypes.DECIMAL(12,2), allowNull: false },
  }, {
    tableName: 'teachers',
    timestamps: false,
  });

  Teacher.associate = (models) => {
    Teacher.belongsTo(models.Department, { as: 'department', foreignKey: 'department_id' });
    Teacher.belongsTo(models.Teacher, { as: 'supervisor', foreignKey: 'supervisor_id' });
    Teacher.hasMany(models.Teacher, { as: 'supervised_teachers', foreignKey: 'supervisor_id' });
    Teacher.hasMany(models.Group, { as: 'groups', foreignKey: 'curator_id' });
    Teacher.hasMany(models.CourseOffering, { as: 'course_offerings', foreignKey: 'teacher_id' });
  };

  return Teacher;
};
