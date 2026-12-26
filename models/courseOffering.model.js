module.exports = (sequelize, DataTypes) => {
  const CourseOffering = sequelize.define('CourseOffering', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    course_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'courses', key: 'id' },
    },
    semester_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'semesters', key: 'id' },
    },
    teacher_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'teachers', key: 'id' },
    },
    max_students: { type: DataTypes.INTEGER, allowNull: false },
  }, {
    tableName: 'course_offerings',
    timestamps: false,
  });

  CourseOffering.associate = (models) => {
    CourseOffering.belongsTo(models.Semester, { as: 'semester', foreignKey: 'semester_id' });
    CourseOffering.belongsTo(models.Teacher, { as: 'teacher', foreignKey: 'teacher_id' });
    CourseOffering.belongsTo(models.Course, { as: 'course', foreignKey: 'course_id' });
    CourseOffering.hasMany(models.Enrollment, { as: 'enrollments', foreignKey: 'offering_id' });
    CourseOffering.hasMany(models.Schedule, { as: 'schedules', foreignKey: 'offering_id' });
    CourseOffering.hasMany(models.Lesson, { as: 'lessons', foreignKey: 'offering_id' });
    CourseOffering.hasMany(models.Assignment, { as: 'assignments', foreignKey: 'offering_id' });
    CourseOffering.hasMany(models.Exam, { as: 'exams', foreignKey: 'offering_id' });
  };

  return CourseOffering;
};
