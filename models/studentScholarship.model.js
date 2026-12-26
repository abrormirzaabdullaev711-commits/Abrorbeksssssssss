module.exports = (sequelize, DataTypes) => {
  const StudentScholarship = sequelize.define('StudentScholarship', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'students', key: 'id' },
    },
    scholarship_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'scholarships', key: 'id' },
    },
    semester_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'semesters', key: 'id' },
    },
    awarded_at: { type: DataTypes.DATEONLY, allowNull: false },
  }, {
    tableName: 'student_scholarships',
    timestamps: false,
    indexes: [
      { unique: true, fields: ['student_id', 'scholarship_id', 'semester_id'] },
    ],
  });

  StudentScholarship.associate = (models) => {
    StudentScholarship.belongsTo(models.Semester, { as: 'semester', foreignKey: 'semester_id' });
    StudentScholarship.belongsTo(models.Scholarship, { as: 'scholarship', foreignKey: 'scholarship_id' });
    StudentScholarship.belongsTo(models.Student, { as: 'student', foreignKey: 'student_id' });
  };

  return StudentScholarship;
};
