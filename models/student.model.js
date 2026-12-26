module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    group_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'groups', key: 'id' },
    },
    first_name: { type: DataTypes.STRING(50), allowNull: false },
    last_name: { type: DataTypes.STRING(50), allowNull: false },
    birth_date: { type: DataTypes.DATEONLY, allowNull: false },
    gender: { type: DataTypes.STRING(10), allowNull: false },
    email: { type: DataTypes.STRING(120), allowNull: true, unique: true },
    phone_number: { type: DataTypes.STRING(20), allowNull: true, validate: { is: /^\+998[0-9]{9}$/ } },
    enrolled_at: { type: DataTypes.DATEONLY, allowNull: false },
    status: { type: DataTypes.STRING(20), allowNull: false },
  }, {
    tableName: 'students',
    timestamps: false,
  });

  Student.associate = (models) => {
    Student.belongsTo(models.Group, { as: 'group', foreignKey: 'group_id' });
    Student.hasMany(models.StudentProfile, { as: 'profiles', foreignKey: 'student_id' });
    Student.hasMany(models.StudentParent, { as: 'student_parents', foreignKey: 'student_id' });
    Student.hasMany(models.Enrollment, { as: 'enrollments', foreignKey: 'student_id' });
    Student.hasMany(models.Attendance, { as: 'attendance', foreignKey: 'student_id' });
    Student.hasMany(models.Submission, { as: 'submissions', foreignKey: 'student_id' });
    Student.hasMany(models.ExamResult, { as: 'exam_results', foreignKey: 'student_id' });
    Student.hasMany(models.StudentScholarship, { as: 'student_scholarships', foreignKey: 'student_id' });
    Student.hasMany(models.TuitionPayment, { as: 'tuition_payments', foreignKey: 'student_id' });
    Student.hasMany(models.BookLoan, { as: 'book_loans', foreignKey: 'student_id' });
  };

  return Student;
};
