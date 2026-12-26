module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define('Course', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    department_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'departments', key: 'id' },
    },
    code: { type: DataTypes.STRING(15), allowNull: false, unique: true },
    name: { type: DataTypes.STRING(120), allowNull: false },
    credits: { type: DataTypes.INTEGER, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
  }, {
    tableName: 'courses',
    timestamps: false,
  });

  Course.associate = (models) => {
    Course.belongsTo(models.Department, { as: 'department', foreignKey: 'department_id' });
    Course.hasMany(models.CoursePrerequisite, { as: 'prerequisites', foreignKey: 'course_id' });
    Course.hasMany(models.CoursePrerequisite, { as: 'required_by', foreignKey: 'prerequisite_id' });
    Course.hasMany(models.CourseOffering, { as: 'course_offerings', foreignKey: 'course_id' });
  };

  return Course;
};
