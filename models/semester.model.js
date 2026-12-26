module.exports = (sequelize, DataTypes) => {
  const Semester = sequelize.define('Semester', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(30), allowNull: false },
    start_date: { type: DataTypes.DATEONLY, allowNull: false },
    end_date: { type: DataTypes.DATEONLY, allowNull: false },
  }, {
    tableName: 'semesters',
    timestamps: false,
  });

  Semester.associate = (models) => {
    Semester.hasMany(models.CourseOffering, { as: 'course_offerings', foreignKey: 'semester_id' });
    Semester.hasMany(models.StudentScholarship, { as: 'student_scholarships', foreignKey: 'semester_id' });
    Semester.hasMany(models.TuitionPayment, { as: 'tuition_payments', foreignKey: 'semester_id' });
  };

  return Semester;
};
